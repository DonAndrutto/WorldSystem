// Effects use the same visual phase clock in playback and scrubbing.
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { createCycleEffects } from '../cycle-effects.js';

for (const boundary of [1.7, 2.05, 2.42]) {
  const group = new THREE.Group();
  const world = new THREE.Group();
  group.add(world);
  const dims = { group, radius: 1.21, floor: -.20, waterBottom: -.375, goldBottom: -.29, windBottom: -.44, boundary };
  const { update, dispose } = createCycleEffects(THREE, dims);
  const root = group.getObjectByName('cosmic_cycle_effects');
  const find = name => root.getObjectByName('cycle_' + name);
  const visible = () => root.children.filter(obj => obj.visible);
  const snapshot = (phase, t) => {
    update(phase, t);
    root.updateMatrixWorld();
    return visible().map(o => ({
      name: o.name, opacity: o.material.opacity,
      diameter: o.material.uniforms?.diameter.value,
      matrix: o.matrixWorld.toArray(),
      positions: o.geometry.attributes.position.array.slice(),
      brightness: o.geometry.attributes.intensity?.array.slice()
    }));
  };
  const frame = (phase, t, ...draws) => {
    const before = snapshot(phase, t);
    assert.deepEqual(before.map(e=>e.name).sort(), draws.map(d => 'cycle_' + d).sort());
    update('emptiness', .8); update('formation', .26); update('duration', .6);
    assert.deepEqual(snapshot(phase, t), before, 'seeking reproduces the same visible scene');
  };
  const heights = name => Array.from(find(name).geometry.attributes.position.array).filter((_,i)=>i%3===1);
  assert.equal(root.children.length, 5);
  let freed = 0;
  for (const o of root.children) {
    assert.equal(o.castShadow, false);
    assert.equal(o.material.depthWrite, false);
    assert.equal(o.raycast(), undefined);
    o.geometry.addEventListener('dispose', () => freed++);
    o.material.addEventListener('dispose', () => freed++);
  }
  frame('formation', 0, 'wind');
  const first = find('wind').rotation.y;
  frame('formation', .14, 'wind');
  assert.notEqual(find('wind').rotation.y, first);
  frame('formation', .20, 'wind', 'cloud', 'rain');
  frame('formation', .27, 'cloud', 'rain');
  assert.ok(heights('rain').every(y => y >= dims.waterBottom && y < find('cloud').position.y));
  frame('formation', .43, 'gold');
  frame('formation', .475, 'gold');
  assert.ok(heights('gold').every(y => y > dims.floor && y < 0));
  frame('formation', .64);
  frame('formation', .795, 'lights');
  const sky = Math.max(...heights('lights'));
  assert.ok(sky > .5 * boundary && sky < boundary);
  const bright = find('lights').material.uniforms.diameter.value;
  frame('formation', .92, 'lights');
  assert.ok(Math.max(...heights('lights')) < .18);
  assert.deepEqual(snapshot('formation',1), snapshot('duration',0));
  frame('duration', .48, 'lights');
  assert.ok(find('lights').material.uniforms.diameter.value < bright);
  assert.deepEqual(snapshot('duration',1), snapshot('destruction',0));
  frame('destruction', .125, 'lights');
  assert.ok(Math.max(...heights('lights')) > .65 * boundary);
  frame('destruction', .18);
  frame('destruction', .95);
  frame('emptiness', .5, 'lights');
  assert.ok(heights('lights').every(y => y >= boundary - 1e-6), 'empty below the spared realm');

  for (const phase of ['formation', 'duration', 'destruction', 'emptiness']) {
    for (let i=0; i<=100; i++) {
      update(phase, i/100);
      assert.ok(visible().length <= 3);
      for (const o of visible()) {
        assert.ok(o.geometry.attributes.position.array.every(Number.isFinite));
        assert.ok(o.material.opacity >= 0 && o.material.opacity <= 1);
        const light = o.geometry.attributes.intensity;
        if (light) assert.ok(light.array.every(x => x >= 0 && x <= 1));
      }
    }
  }
  dispose(); dispose();
  assert.equal(freed, 10, 'exactly one disposal per geometry and material');
  assert.deepEqual(group.children, [world], 'the permanent model stays untouched');
}
console.log('PASS cosmic wind, rain, gold, descending and withdrawing light, continuity, scrubbing and cleanup.');
