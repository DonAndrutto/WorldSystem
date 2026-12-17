# What the illustrated world actually measures

**Research baseline · 17 December 2026 · [WorldSystem a265ff2](https://github.com/DonAndrutto/WorldSystem/tree/a265ff2cce4173a366c8b05e5d6f4dc8cfd4b96e)**

The drawing preserves several relationships beautifully. The four terraces divide the lower half of Meru evenly. The sun and moon circle at the height of the fourth. Other relationships change dramatically. The city on the summit occupies **73%** of the width of the mountain’s upper face. The catalogue gives it **3.125%**.

The clearest obstacle to a switch is in the terrain itself. **Applying the catalogue dimensions to the existing ridge generator submerges the sixth and seventh ranges.** The experiment below reproduces that result without changing the application.

This audit measures the existing Explorer model. The reference column uses the figures in [the app’s catalogue](../world-catalogue.js) at the baseline revision. For the readings behind those figures, alternatives and unresolved questions, see [Comparative proportions](COMPARATIVE-PROPORTIONS.md). No scale or camera settings were changed.

## How to read the numbers

In [index.html](../index.html), `startWorld` defines `S = 1 / 400000`, `y(n) = n × S` and `yv(n) = n × S × 3.4`. One scene unit represents 400,000 yojanas at base scale. The app calls this unit a metre. No modern distance for a yojana is needed.

**Uniform** means dividing a catalogue length by 400,000 in every direction. **Illustrated** means the length actually used in the model. A multiplier compares those two lengths before perspective or zoom. Water level is zero. Geometry values below exclude labels, glows and invisible touch targets.

| Feature and code reference | Catalogue in yojanas | Uniform in scene units | Illustrated in scene units | Multiplier |
|---|---:|---:|---:|---:|
| Meru above water, `SUMMIT` | 80,000 | 0.200 | 0.680 | 3.4× |
| Water depth to `FLOOR` | 80,000 | 0.200 | 0.200 | 1× |
| Meru side at foot, `2 × BASE_H` | 80,000 | 0.200 | 0.252 | 1.26× |
| Meru side at top, `2 × TOP_H` | 80,000 | 0.200 | 0.164 | 0.82× |
| Sudarśana city square, `2 × CITY` | 2,500 | 0.00625 | 0.120 | 19.2× |
| Vaijayanta nominal plan, `2 × HALL` | 250 | 0.000625 | 0.090 | 144× |
| Uttarakuru side, `SHAPES.square` | 2,000 | 0.005 | 0.200 | 40× |
| Sun diameter, `LUMINARIES` | 51 | 0.0001275 | 0.161 | 1,262.75× |
| Moon diameter, `LUMINARIES` | 50 | 0.000125 | 0.1505 | 1,204× |
| Salt ocean width, `OCEAN_W` | 322,000 | 0.805 | 0.404915 | 0.503× |
| Iron wall width, `RIM_W` | 312½ | 0.00078125 | 0.012 | 15.36× |
| Iron wall above water, `yv(3200)` | 312½ | 0.00078125 | 0.0272 | 34.816× |

The square column helper `sq` takes **half** the side. Its four-sided cylinder uses a radius of half the side times √2. The tower, gateways, eaves and park planting in [summit-detail.js](../summit-detail.js) extend beyond the nominal plans. The opening comparison uses `0.120 / 0.164` and `2,500 / 80,000`. Measuring the mesh bounding box of the whole city would include those projections.

## From Meru to the iron wall

The following sums follow a cardinal axis from the centre to the middle of a side. A square’s corner lies farther out. The app’s circular ridges around a square mountain already make the width of the first sea depend on direction.

| Segment | Catalogue calculation in yojanas | Illustrated calculation in scene units |
|---|---:|---:|
| Axis to first ridge | 40,000 + 80,000 = 120,000 | `rr` starts at 0.300 |
| Seven ridge widths | 40,000 + 20,000 + 10,000 + 5,000 + 2,500 + 1,250 + 625 = 79,375 | 0.100 + 0.050 + 0.025 + 4 × 0.0225 = 0.265 |
| Six intervening seas | 40,000 + 20,000 + 10,000 + 5,000 + 2,500 + 1,250 = 78,750 | 0.100 + 0.050 + 0.025 + 3 × 0.0225 = 0.2425 |
| Outer foot of Nimindhara | 278,125 | `NIMIN` = 0.8075 |
| Axis to inner wall | 278,125 + 322,000 = 600,125 | `RIM` = 0.8075 + 0.404915 = 1.212415 |
| Across the outer wall | 2 × (600,125 + 312½) = 1,200,875 | `2 × GG_R` = 2 × (1.212415 + 0.012) = 2.44883 |

The catalogue also gives the golden ground a diameter of **1,203,450**. That leaves **2,575** across the diameter, or **1,287½** on each side, beyond the computed wall. The drawing makes the ground meet the outer wall exactly. Keep the independently attested dimensions separate while reviewing the difference.

Three details complicate measurement.

- `SEAT` is −0.202, so the core goes 0.002 into the ground. `halfAt(0)` gives a half-width of approximately 0.115923 at sea level. The distance to the first ridge along a face normal is 0.184077. Along a diagonal it falls to 0.136060. Both figures exclude decorative face plates.
- Terrace tops sit at 0.085, 0.170, 0.255 and 0.340. The slab edges use `y(40000 + projection)`. Measuring from the tapering core at those heights gives overhangs of approximately 0.02832, 0.01256, 0.00680 and 0.00604. The textual projections of 16,000, 8,000, 4,000 and 2,000 would give 0.040, 0.020, 0.010 and 0.005 from a constant face. The decorative lips extend further.
- The water meshes overlap the land to hide seams. `seven_inner_seas` starts at 0.095, inside the core. `salt_ocean` starts at `0.997 × NIMIN`. The shore boundaries in `RANGE_SHORES` give the intended radial bands.

## The seven ranges under two sets of inputs

`RANGES` supplies each height, width and following gap. `MINW = 9000` widens the outer **four** ridges and the last **three** freshwater gaps. `MINH = 3400` raises the outer **three** nominal ridge heights. [createGoldenRangeGeometry](../world-surfaces.js) adds irregular crests and subtracts a fixed 0.004 from the terrain height.

| Ridge | Catalogue height and width in yojanas | Illustrated radial band | Illustrated height input | Highest illustrated vertex | Highest vertex in uniform trial |
|---|---:|---:|---:|---:|---:|
| Yugandhara | 40,000 | 0.300–0.400 | 0.3400 | 0.329221 | 0.094006 |
| Īṣādhara | 20,000 | 0.500–0.550 | 0.1700 | 0.155744 | 0.042984 |
| Khadiraka | 10,000 | 0.600–0.625 | 0.0850 | 0.074140 | 0.018982 |
| Sudarśana | 5,000 | 0.650–0.6725 | 0.0425 | 0.035798 | 0.007705 |
| Aśvakarṇa | 2,500 | 0.695–0.7175 | 0.0289 | 0.023684 | 0.001987 |
| Vinataka | 1,250 | 0.740–0.7625 | 0.0289 | 0.023157 | **−0.001063** |
| Nimindhara | 625 | 0.785–0.8075 | 0.0289 | 0.024609 | **−0.002453** |

The illustration gives Nimindhara a slightly higher maximum than either of its two neighbours inward. Under uniform inputs, 0.004 equals 1,600 yojanas, exceeding the entire height of both outer ranges. A future measured view would need to define the reference crest first, then fit the relief beneath it. `collar` adds another 0.0065 on each side for picking. Two such targets overlap a uniform final gap of 0.003125. A separate selection method would preserve access to both mountains and the water between them.

<details>
<summary>Reproduce the vertex experiment</summary>

Run this from the repository root with Node 22.7 or newer. The calculation uses the vendored Three.js module. Both runs retain the same terrain algorithm, peak counts and buried seat. Only the radial widths, gaps and height inputs change. This isolates the effect of the existing generator.

```sh
node --input-type=module <<'JS'
import * as T from './vendor/three@0.184.0/build/three.module.min.js'
import { createGoldenRangeGeometry } from './world-surfaces.js'
for (const illustrated of [true, false]) {
  let inner = 120000 / 400000
  for (let i = 0; i < 7; i++) {
    const n = 40000 / 2 ** i
    const width = (illustrated ? Math.max(n, 9000) : n) / 400000
    const top = (illustrated ? 3.4 * Math.max(n, 3400) : n) / 400000
    const outer = inner + width
    const g = createGoldenRangeGeometry(T, {
      inner, outer, top, seat: -0.202, peaks: 13 + 2 * i
    })
    g.computeBoundingBox()
    console.log(illustrated ? 'drawing' : 'trial', i + 1, inner, outer, top,
      g.boundingBox.max.y.toFixed(6))
    g.dispose()
    inner = outer + (i < 6 ? width : 0)
  }
}
JS
```

The existing [surface tests](../tests/world-surfaces.mjs) check the illustrated parameters, closure, bounds and normals. They provide a useful baseline for this experiment.

</details>

## What a visitor could see

Assume a straight overhead orthographic view with 390 CSS pixels across the outer wall. Multiply a feature’s width by `390 / 1,200,875` for the catalogue or `390 / 2.44883` for the illustrated drawing. These are visibility estimates. The app’s perspective camera and available canvas vary with the device.

| Feature | Uniform width in pixels | Illustrated width in pixels |
|---|---:|---:|
| Meru’s top | 25.98 | 26.12 |
| Sudarśana’s city square | 0.81 | 19.11 |
| Uttarakuru | 0.65 | 31.85 |
| Nimindhara | 0.20 | 3.58 |
| Iron wall | 0.10 | 1.91 |
| Sun | 0.017 | 25.64 |

Meru’s summit would look almost unchanged from above even as the city dwindled to less than a pixel. A magnified plan of the summit and a list of selectable landmarks would let readers see both the whole and its parts. In `focus` the minimum bounding radius is 0.025, nearly 400 times the uniform sun’s radius. A detail view would need its own framing.

The outlines carry further choices. `SHAPES.trapezoid` draws Jambudvīpa with a southern width of 0.086 against a northern chord of 0.200. The southern edge is **43%** of the northern chord, compared with **0.175%** in the catalogue. Setting `CONT` to 1 preserves that widened shape. `SHAPES.semicircle` gives Pūrvavideha a straight diameter of 0.200. The catalogue’s reference to a 350-yojana side needs interpretation before constructing a measured outline. `SHAPES.circle` uses Aparagodānīya’s diameter of 2,500. A Euclidean circle of that diameter has circumference approximately 7,854, whereas the catalogue records 7,500.

The spheres representing the sun and moon have diameter ratio `4.6 / 4.3 ≈ 1.070` against the catalogue’s `51 / 50 = 1.020`. Their orbital radius (`0.88 × RIM`), angular offset (`0.72π`) and the separate ring of lunar glyphs (`1.14 × RIM`) are diagram choices. The height of each luminary’s centre, 0.340, agrees with the fourth terrace and the first ridge’s nominal input.

## Above and below the water

| Structure | Uniform thickness in scene units | Illustrated thickness | Basis |
|---|---:|---:|---|
| Golden ground | 0.800 | 0.090 | `GG_T` |
| Remaining water | 2.000 | 0.08325 | `W_T × W_DEEP` |
| Wind | 4.000 | 0.066 at centre, 0.075652 including ribs | `N_T × N_DEEP` and `revolve` |

The catalogue’s original water depth of 1,120,000 becomes 320,000 of gold and 800,000 of water. Count the original depth only in the formation phase. At the audited revision, `golden_ground` says the thickness is sixteen times Meru’s visible height. The numbers give **four** (320,000 / 80,000). The wind’s extent is left immeasurable, so its drawn radius of 0.700 supplies no textual width.

The underworld is an exploded view. `PRETA_Y` and `HELL_STEP` place the preta and Avīci game floors at −0.42025 and −1.37915, respectively. Their entries give 500 and 40,000 yojanas below Jambudvīpa, corresponding to offsets of 0.00125 and 0.100. Decide which surface of Jambudvīpa sets the reference before assigning coordinates. A section through the continent would keep the lower realms visible. The cold hells are displaced sideways and the Vajra Hell has a separate place in the app.

Above the summit, [divineRealmLayout](../palace-architecture.js) supplies a step of 0.084, an extra gap of 0.046 between groups, and half-widths rising linearly from 0.108 to 0.256. The loop over `CLUSTERS` increases spacing for tall buildings. Computed platform references (`h`) run from 0.9718 at Yāma to 2.934709 at Akaniṣṭha, just 4.32 times the illustrated summit height. The catalogue’s 21 successive doublings above Meru imply `80,000 × 2²¹ = 167,772,160,000` yojanas, or **419,430.4 scene units** at uniform scale. The four formless absorptions have no spatial measure.

<details>
<summary>Check the foundation and heaven measurements in the app</summary>

With the model loaded in Explorer, run the following in the browser console. These bounds include the sculpted undersides. To recover the platform reference `h` for Yāma, add `0.108 × (0.055 + 0.19 × 0.26)` to the lower bound. For Akaniṣṭha add the ledge thickness of 0.005.

```js
const stage = document.querySelector('three-d-stage')
const { THREE } = await stage.ready
const world = stage._object
world.updateMatrixWorld(true)
console.table(['golden_ground', 'water_mandala', 'wind_mandala',
               'heaven_yama', 'heaven_akanishtha'].map(name => {
  const box = new THREE.Box3().setFromObject(world.getObjectByName(name), true)
  return { name, bottom: box.min.y, top: box.max.y, thickness: box.max.y - box.min.y }
}))
```

The reported values were obtained with the same Three.js geometry builders under Node. Browser rendering and device testing are separate checks.

</details>

## Implications for a future switch

1. **Begin with one measured section.** Keep Meru’s above-water height, depth and side equal. Align the fourth terrace, the nominal crest of Yugandhara and the two luminary centres. Check that each of the seven ranges is distinct above the water and each channel can be selected.
2. **Keep straight measurements separate from illustrations.** A plan, side elevation and magnified inset can each carry a scale. The heights of the upper heavens call for a separate labelled logarithmic overview or local views. Include a scale break wherever a view changes units.
3. **Check the shared dependencies before changing any geometry.** `fitDepth`, `underwater` and the opening camera depend on the existing bounds. The game uses `HELL_FLOORS` and `SUMMIT`. The offering layout uses `RIM`. The [thousand-worlds view](../thousand-worlds.js) derives its spacing from the model’s span. The catastrophe scenes use the lower bounds of specific heavens. Preserve the illustrated coordinates for those experiences until each has its own coverage.
