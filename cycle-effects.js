// Five small, non-pickable drawings on the temporary world. Each is a pure
// function of phase and visual progress, including when the slider moves back.
const turn = Math.PI * 2;
const fract = x => x - Math.floor(x);
const smooth = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const mix = (a, b, k) => a + (b - a) * k;

export function createCycleEffects(THREE, { group, radius, floor, boundary, waterBottom, goldBottom, windBottom }) {
  const root = new THREE.Group();
  root.name = 'cosmic_cycle_effects';
  group.add(root);
  const beneath = waterBottom - windBottom;
  const cloudY = Math.min(boundary * .52, radius * .84);
  const cloudRadius = radius * .68;
  const noPicking = () => {};
  function draw(name, object) {
    object.name = 'cycle_' + name;
    object.raycast = noPicking;
    object.frustumCulled = false;
    object.visible = false;
    object.renderOrder = 6;
    root.add(object);
    return object;
  }
  const translucent = { transparent: true, depthWrite: false, toneMapped: false };
  const buffer = (geo, name, n, size) => {
    const attr = new THREE.BufferAttribute(new Float32Array(n * size), size);
    geo.setAttribute(name, attr);
    return attr;
  };

  // Mint and gilt strokes, drawn as tapered strips. Gather them into the
  // fluted wind disc, leaving their loose ends just above the forming rim.
  const filaments = new THREE.BufferGeometry();
  const strands = 24, steps = 80;
  const stroke = buffer(filaments, 'position', strands * (steps + 1) * 2, 3);
  const pigment = buffer(filaments, 'color', stroke.count, 3);
  const triangles = [];
  for (let i = 0; i < strands; i++) {
    const lane = i % 3, spoke = Math.floor(i / 3);
    const ink = new THREE.Color([0x267b7b, 0xc4ffef, 0xffd986][lane]);
    for (let k = 0; k <= steps; k++) {
      const u = k / steps;
      const a = turn * (spoke / 8 + u * .86) + .033 * lane;
      const r = radius * (.045 + .68 * u + lane * .011);
      const width = radius * Math.sin(u * Math.PI) * [.009, .004, .0026][lane];
      const y = waterBottom + beneath * (.35 + .28 * Math.sin(a * 2 + spoke)) + .08 * u * u;
      const j = (i * (steps + 1) + k) * 2;
      for (let side = 0; side <= 1; side++) {
        const d = r + (2 * side - 1) * width;
        stroke.setXYZ(j + side, d * Math.cos(a), y, d * Math.sin(a));
        pigment.setXYZ(j + side, ink.r, ink.g, ink.b);
      }
      if (k) triangles.push(j - 2, j - 1, j, j, j - 1, j + 1);
    }
  }
  filaments.setIndex(triangles);
  const wind = draw('wind', new THREE.Mesh(filaments, new THREE.MeshBasicMaterial({
    ...translucent, side: THREE.DoubleSide, forceSinglePass: true, vertexColors: true
  })));

  // A shallow cloud bank. The scallops follow the contours of the ledges
  // above Meru. A darker underside sets off the descending threads of rain.
  const bank = new THREE.SphereGeometry(1, 96, 16);
  const edge = bank.attributes.position;
  const tint = buffer(bank, 'color', edge.count, 3);
  const shade = new THREE.Color(0x324f75), crown = new THREE.Color(0xdee9f4);
  const colour = new THREE.Color();
  for (let i = 0; i < edge.count; i++) {
    const x = edge.getX(i), y = edge.getY(i), z = edge.getZ(i);
    const a = Math.atan2(z, x);
    const lobes = (Math.sin(8 * a) + .45 * Math.sin(13 * a + 1)) * (1 - y*y);
    const r = cloudRadius * (1 + .09 * lobes);
    edge.setXYZ(i, x * r, radius * (.1 * y + .025 * lobes), z * r);
    colour.copy(shade).lerp(crown, smooth(-.1, .94, y + .1 * lobes));
    tint.setXYZ(i, colour.r, colour.g, colour.b);
  }
  const cloud = draw('cloud', new THREE.Mesh(bank, new THREE.MeshBasicMaterial({
    ...translucent, vertexColors: true
  })));
  cloud.position.y = cloudY;
  const drops = new THREE.BufferGeometry();
  const falling = buffer(drops, 'position', 160 * 2, 3).setUsage(THREE.DynamicDrawUsage);
  const thread = buffer(drops, 'color', falling.count, 3);
  for (let i = 0; i < thread.count; i += 2) {
    thread.setXYZ(i, .06, .25, .52);
    thread.setXYZ(i + 1, .77, .96, 1);
  }
  const rain = draw('rain', new THREE.LineSegments(drops, new THREE.LineBasicMaterial({
    ...translucent, vertexColors: true
  })));

  // A mineral-coloured rim around each luminous heart keeps the lights
  // legible against both the painted daytime clouds and the night sky.
  function motes(name, count) {
    const geometry = new THREE.BufferGeometry();
    buffer(geometry, 'position', count, 3).setUsage(THREE.DynamicDrawUsage);
    buffer(geometry, 'intensity', count, 1).setUsage(THREE.DynamicDrawUsage);
    const material = new THREE.ShaderMaterial({
      ...translucent,
      uniforms: { pixelRatio: { value: 1 }, diameter: { value: 1 } },
      vertexShader: `attribute float intensity;
        uniform float diameter, pixelRatio;
        varying float light;
        void main() {
          light = intensity;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
          gl_PointSize = max(1., diameter * pixelRatio * (.58 + .42 * intensity));
        }`,
      fragmentShader: `varying float light;
        void main() {
          vec2 p = gl_PointCoord * 2. - 1.;
          float r = length(p);
          float core = 1. - smoothstep(.10, .30, r);
          float halo = 1. - smoothstep(.18, 1., r);
          vec3 ink = mix(vec3(1., .75, .23), vec3(.94, .45, .055), halo);
          gl_FragColor = vec4(mix(ink, vec3(1., .99, .86), core),
                              light * (.48 * halo + .52 * core));
        }`
    });
    const points = draw(name, new THREE.Points(geometry, material));
    points.onBeforeRender = renderer => { material.uniforms.pixelRatio.value = renderer.getPixelRatio(); };
    return points;
  }
  const gold = motes('gold', 230);
  const lights = motes('lights', 48);

  function foundations(t) {
    const coil = smooth(0, .18, t);
    wind.visible = t < .235;
    wind.rotation.y = -6.6 * t - 2.45 * coil;
    wind.position.y = (1 - coil) * beneath * .65;
    const spread = 1.08 - .25 * coil;
    wind.scale.set(spread, 1, spread);
    wind.material.opacity = .94 * (1 - smooth(.13, .235, t));

    const wet = smooth(.164, .208, t) * (1 - smooth(.333, .378, t));
    cloud.visible = rain.visible = wet > 0;
    cloud.rotation.y = t * 2;
    cloud.material.opacity = .88 * wet;
    rain.material.opacity = .77 * wet;
    if (rain.visible) {
      const surface = mix(waterBottom, goldBottom, smooth(.18, .36, t));
      for (let i = 0; i < falling.count / 2; i++) {
        const u = fract(i * .41421 + t * (21 + (i % 5)));
        const a = i * 2.39996 + .22 * u;
        const r = cloudRadius * .92 * Math.sqrt((i + .5) * 2 / falling.count);
        const y = mix(cloudY - .075 * radius, surface, u);
        const x = r * Math.cos(a), z = r * Math.sin(a);
        falling.setXYZ(2*i, x, y, z);
        falling.setXYZ(2*i + 1, x - .01 * z, Math.max(surface, y - radius * .072), z + .01 * x);
      }
      falling.needsUpdate = true;
    }
    gold.visible = t > .35 && t < .52;
    if (!gold.visible) return;
    const { position, intensity } = gold.geometry.attributes;
    const rise = smooth(.36, .46, t);
    const glint = smooth(.35, .39, t) * (1 - smooth(.46, .52, t));
    gold.material.uniforms.diameter.value = 6;
    for (let i = 0; i < position.count; i++) {
      const r = radius * (.72 + .26 * rise) * Math.sqrt((i + .5) / position.count);
      const a = i * 2.39996 - (1 - rise) * r * 2;
      const y = mix(goldBottom, floor, rise) + .009 + Math.sin(Math.PI * rise) * .065 * fract(i * .618);
      position.setXYZ(i, r * Math.cos(a), y, r * Math.sin(a));
      intensity.setX(i, glint * (.74 + .26 * Math.cos(i + t * 95)));
    }
    position.needsUpdate = intensity.needsUpdate = true;
  }

  function inhabitants(phase, t, limitY) {
    const { position, intensity } = lights.geometry.attributes;
    const empty = phase === 'emptiness', forming = phase === 'formation';
    const leaving = phase === 'destruction';
    const descent = forming ? smooth(.72, .92, t) : 1;
    const departure = leaving ? smooth(0, .18, t) : 0;
    const glow = forming ? smooth(.72, .78, t) * (1 - smooth(.87, .96, t)) : 0;
    const breath = phase === 'duration' ? t : leaving ? 1 : 0;
    const visible = forming ? smooth(.72, .766, t) : leaving ? 1 - smooth(.13, .18, t) : 1;
    lights.visible = visible > 0;
    if (!lights.visible) return;
    lights.material.uniforms.diameter.value = empty ? 7 : 9 + 9 * glow;
    for (let i = 0; i < position.count; i++) {
      const seed = fract(i * .61803);
      const a = i * 2.39996;
      if (empty) {
        // Leave the lower space clear. Only the surviving level glimmers.
        const r = radius * (.18 + seed * .14);
        position.setXYZ(i, r * Math.cos(a + t), boundary + radius * .06 * seed, r * Math.sin(a + t));
        intensity.setX(i, .22 * (.55 + .45 * Math.sin(a + turn * t * 2)));
        continue;
      }
      const u = smooth(.22 * seed, .78 + .22 * seed, descent) * (1 - smooth(.22 * (1 - seed), 1, departure));
      const pulse = .5 + .5 * Math.sin(a + breath * turn * 3);
      const quarter = (i % 4) * turn / 4 + (seed - .5) * .46 + .035 * pulse;
      const arc = quarter + (1 - u) * (2.4 + seed * 1.6);
      const r = radius * mix(.22 + .08 * seed, .75 + .13 * seed, u);
      const y = mix(limitY - .06, .05 + .09 * seed + .024 * pulse, u);
      position.setXYZ(i, r * Math.sin(arc), y, r * Math.cos(arc));
      intensity.setX(i, visible * (.52 + .25 * pulse + glow * .23));
    }
    position.needsUpdate = intensity.needsUpdate = true;
  }

  function update(phase, t, limitY = boundary) {
    for (const child of root.children) child.visible = false;
    if (phase === 'formation') foundations(t);
    if (phase === 'duration' || phase === 'emptiness' ||
        (phase === 'formation' && t > .72) || (phase === 'destruction' && t < .18)) {
      inhabitants(phase, t, limitY);
    }
  }
  function dispose() {
    root.removeFromParent();
    for (const child of root.children) {
      child.geometry.dispose();
      child.material.dispose();
    }
    root.clear();
  }
  return { update, dispose };
}
