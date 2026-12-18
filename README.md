# The World System — Abhidharma Cosmology

An interactive 3D model of the Buddhist world system, after Vasubandhu's
*Abhidharmakośa* III and Jamgön Kongtrul's *Myriad Worlds*: Mount Meru, the seven
golden ranges, the four continents, the heavens, formless absorptions, and other
realms of existence.

A visual study aid for practitioners learning and visualizing mandala offerings,
and for anyone studying Buddhist cosmology.

Tap the opening image of Mount Meru or press Enter to enter the model.
The short silent orbit dissolves as soon as the world is ready. A still
appears when reduced motion is enabled or the browser cannot play the video.
The six-mode guide is available under **Help → Meet the six modes**.

Click any part to open its entry; drag to orbit, scroll to zoom. The two
magnifiers in the header make the writing in every window larger or smaller.

## The Life and Death of a Universe

Open **Options → The Life and Death of a Universe**. Move through formation,
duration, destruction and emptiness on a scale of eighty intermediate kalpas.
Choose cycle 8 and follow the flood through to the beginning of cycle 9.
Compare the surviving heavens with those at the start of cycle 1, after wind.

The [guide to the cycle](docs/COSMIC-CYCLE-SOURCES.md) explains the chronology
and its sources. A separate [study of textual proportions](docs/COMPARATIVE-PROPORTIONS.md)
compares those measurements with [the illustrated model](docs/ILLUSTRATED-MEASUREMENTS.md).
The model retains its illustrated proportions.

## Files

| file | what it is |
| --- | --- |
| `index.html` | The page: the model, the searchable index, the maṇḍala mode, and all of the interface. |
| `mandala-offerings.js` | Shared image textures and offering cards for heaps 14–37. |
| `mandala-tour.js` | Looking prompts for the 37 stops of the separate study tour. |
| `sky-clouds.js` | Tibetan cloud silhouettes, layered colour bands and day/night cloud palettes. |
| `world-surfaces.js` | Closed mountain ridges, depth-coloured seas and one shared procedural ripple normal map. |
| `continent-models.js` | Batched sculptures for the four continent treasures and the rose-apple tree. |
| `palace-architecture.js` | Shared palace construction, surface maps and progressive divine realm dimensions. |
| `viewport-gestures.js` | Routes scene gestures to the camera and prevents gestures from magnifying the menu interface. |
| `thousand-worlds.js` | The three orders of a thousand: where the cubes of ten to a side stand around this world, the 999 proxy worlds of the first order, the clouds of a million sprites of the second and third, the canopies of the shared heavens, and their fading in and out. Each million-member cloud shares 24 KB of coordinates; only the current order is retained after a crossfade. |
| `tests/thousand-worlds.mjs` | The layout arithmetic and the drawing built from it, without a browser. |
| `assets/offerings/` | Three locally served artwork sheets, with the generation prompts. |
| `ARTWORK.md` | Image provenance, source references and iconographic adaptations. |
| `tests/mandala-regression.mjs` | DOM and geometry regression checks. |
| `rebirth-board.js` | The 104 squares of the game of rebirth, their Tibetan names, the die-to-destination graph, and the symmetrical figure — two rings, a double helix and a crown — that places the squares the world system has no room for. |
| `nirvana-finale.js` | What the world does when a traveller reaches Nirvana: light climbing both strands to the stupa, the stupa's glow and turning rays, rainbow rings, a rain of flowers, then a quiet glow until the next game; and the relics coming down into the dome. |
| `game-display.js` | What the game draws over its squares — field names, field numbers, highlights, route guides, move links — as five independent switches: where each is drawn (board, world or both), and the one key (`ws-game-display`) in which the layers that are *off* are kept. No DOM. |
| `tests/game-display.mjs`, `tests/browser-game-display.mjs` | That state and its storage, without a browser; and each layer, alone and together, in both arrangements, in Polish, across reloads and modes, with the game itself unchanged by any of it. |
| `tests/sculpture-loading.mjs`, `tests/browser-sculpture-recovery.mjs` | The seated Buddhas' loader (a failed or stalled request, a retry that works, no overlap, no runaway) and the stand-in figures, without a browser; and the same broken in a real browser — delayed, failed, retried, offline, installed. |
| `tests/browser-nirvana-lifecycle.mjs` | The finale at Nirvana lived through in a browser: leaving at the moment of arrival, the board over it, backgrounding, reload, a new game, reduced motion, a phone on its side. |
| `player-moods.js` | The travellers' faces in four moods — weary in the lower realms, neutral in the human world, joyful in the heavens, serene on the path — repainted from the artwork's own pixels. |
| `tests/player-moods.mjs` | The moods by square, the warps of each face, and the finale's timeline, without a browser. |
| `rebirth-game.js` | The rules on their own: dead faces, the two counter traps, victory at 104, and each player's trail. No DOM, no WebGL. |
| `content/squares-1-104-blurbs.md`, `content/squares-1-104-full.md` | The write-ups on the 104 squares, authored as Markdown: the short one a square opens with, and the full one it expands to. |
| `scripts/build-square-notes.cjs` | Turns those two files into `rebirth-notes.js`. |
| `rebirth-notes.js` | Generated. Two write-ups per square, keyed by square number. |
| `rebirth-icons.js` | Where each square's field sits on the atlas sheets, and the billboards that carry it in the world — for every square the world does not already build in three dimensions. |
| `synth.js` | The small synthesiser every effect is built with — tones, filtered noise, struck bodies, steerable beds — and the one shared audio context. |
| `rebirth-sound.js` | The voice every square answers in. |
| `ui-sound.js` | The sound of the interface: a cue read off each control (press, switch, menu, tab, slider, close) and a chime for each of the six modes. |
| `ending-sound.js` | The sound of the three world endings — fire, water and wind — as a pure function of progress, and the engine that plays it. |
| `mode-soundtrack.js`, `game-soundtrack.js`, `mode-scores.js` | The six original looping scores, one per mode, synthesised live with Web Audio: lazy per-mode voices, crossfading on a change of mode, with remembered mute control. |
| `scripts/build-soundtrack.py`, `scripts/build-mode-music.py` | Reference offline renderers for the six algorithmic scores (NumPy + ffmpeg); runtime audio is synthesised live in `mode-scores.js`. |
| `tests/rebirth-regression.mjs` | Board and rules checks, including the routes the Rules of Play claim. |
| `three-d-stage.js` | The `<three-d-stage>` custom element it imports: WebGL renderer, studio lighting with a soft ground shadow, orbit controls, an auto-framed camera, and OBJ + MTL / GLB export. |
| `assets/app-icon/world-system-master.webp` | Gold-and-lapis Meru app-icon artwork; a symbolic emblem. See its source brief in `assets/app-icon/README.md`. |
| `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Opaque home-screen icons, including an inset Android maskable version. |
| `favicon.ico`, `favicon-32.png` | Matching browser-tab icons. |
| `scripts/build-icons.cjs` | Rebuilds all icon sizes from the single master artwork, using Sharp. |
| `scripts/build-square-art.cjs` | Rebuilds the board's four field sheets from the 105 source paintings, using Sharp. |
| `manifest.webmanifest` | Name, colours and icons for installing the page. |
| `sw.js` | The service worker: what an installed copy holds, the version it holds it under, and how a newer one reaches it. |
| `vendor/three@0.184.0/` | three.js, vendored — byte for byte the files unpkg publishes, so the import map's integrity hashes are unchanged. |
| `assets/fonts/` | EB Garamond and IBM Plex Mono in the latin and latin-ext cuts the page sets, with both OFL notices. |
| `scripts/vendor-three.cjs` | Re-fetches the pinned three.js from npm and checks it against the hashes in the import map. |
| `scripts/build-fonts.cjs` | Rebuilds the font sheet and its woff2 files from Google Fonts. |
| `scripts/build-sw.cjs` | Writes the worker's list of files and the version it holds them under. |
| `tests/offline.mjs` | Checks that nothing is asked of another origin, that the pinned hashes still hold, and that the worker's shelf matches the tree. |
| `human-figure.js` | The one human body every figure is built on, proportioned from life (about seven and a half heads tall): a sculpted head with its face, ears and one hairline for every head of hair, a torso turned from anatomical sections, limbs swept through joints placed by the bones' lengths, five-fingered hands and feet, the robe and the lower garment draped on it with its folds, and the poses — seated with any gesture, standing, kneeling, huddled, writhing, fallen, and the pretas' searching and craving. |
| `square-models.js` | The game's destinations as models, one recipe per square, and the models of the hells, the Vajra Hell and the pretas' ground that the world stands beneath Jambudvīpa (`REALM_MODELS`). |
| `wheel-art.js` | The wheel of life, set up: the relief's six photographic layers, wall to fangs, a veil over them, and every part's outline over the layer it stands in. |
| `wheel-parts.js` | Where each of the wheel's 88 parts is: its outline on the corrected photograph, and the layer it stands in. |
| `wheel-relief.js` | Generated. The measured rims, spokes and dividers, the layers' pictures and where they go, and the outlines found by colour. |
| `wheel-view.js` | The wheel on its wall: zoom, pan, a turn that stops well short of edge-on, picking, the veil round a picked part, and framing a part. |
| `wheel-mode.js` | The wheel's mode controller: entry picks, hover tips, enter/leave, part lookup and resize wiring. |
| `wheel-notes.js` | The entries for the wheel's 88 parts and four index-only entries, the wheel's share of the index, and which of the model's own entries it can frame. |
| `scripts/build-wheel-relief.py` | Corrects the photographs, cuts the relief into its layers, and writes `assets/wheel/` and `wheel-relief.js`. |
| `assets/wheel-reference/` | The five photographs of the relief the wheel is made from. Not served. |
| `assets/wheel/` | The relief in its layers, as WebP, about 2 MB. |
| `tests/wheel-of-life.mjs` | The relief's layers, its parts and entries, and its view, without the rest of the page. |
| `lunar-mansions.js` | The 28 lunar mansions of White Beryl: stable ids, the Tibetan order, and every association in its own field, with line, page and provenance. |
| `mansion-layer.js` | The optional layer of 28 camera-facing glyphs on an illustrative ring, its picking and its selection. |
| `mansion-ui.js`, `lunar-panels.js` | The mansion index (usable without WebGL), the remembered layer and selection, and the dock the two lunar pages share. |
| `jyotisha.js`, `jyotisha-panel.js`, `jyotisha-engine.js` | The separate Indian Jyotiṣa calculator (Lahiri ayanamsa): 27 sectors, time to one UTC instant, the form, and the adapter to its engine. |
| `vendor/astronomy-engine@2.1.19/` | The calculator's engine, `astronomy-engine` (MIT), fetched only when a calculation is first asked for. `docs/NAKSHATRA-ENGINE.md` records its method and checks. |
| `assets/mansions/` | The 28 glyphs as 256-pixel WebP, about 150 KB; `src/` holds their SVG sources, which are not served. |
| `scripts/build-mansion-glyphs.cjs` | Draws the glyphs from the catalogue and rasterises them. |
| `tests/lunar-mansions.mjs`, `tests/mansion-layer.mjs`, `tests/jyotisha.mjs`, `tests/jyotisha-engine.mjs` | The catalogue against the audit's own tables, the layer's picking and lifecycle, the calculator's time and sector logic, and its engine against reference charts, an independent lunar theory and the published table (`tests/fixtures/`). |

Serve the directory over HTTP and open it (not `file://` — the page uses ES
modules, and no service worker will register from a file). It is published with
GitHub Pages at <https://donandrutto.github.io/WorldSystem/>, which is still
nothing but the files in this tree. Nothing the page draws with comes from
anywhere else: three.js 0.184.0 sits under `vendor/` and is reached through the
pinned import map in the head, still carrying its integrity hashes, and EB
Garamond and IBM Plex Mono are served from `assets/fonts/`. The offering views
load three local WebP artwork sheets on first use. The sun and moon glows, the
cloud backdrop — clouds after the convention of the thangka painters, with
scalloped silhouettes, broad internal spirals and tapered wind tails — and the
night's stars are all drawn onto canvases at runtime.

The daytime sky grades from clear blue overhead to pale cyan at the horizon.
Clouds use mainly ivory and periwinkle, with occasional jade, ochre and rose;
night uses the same placement with muted blue-grey pigments and stars. They are
laid on thinly — a backdrop is a thing the eye passes over on its way to the
world in front of it, and drawn at any weight of their own these ones asked to
be looked at.
Clouds continue below the horizon for elevated mandala views. Both sky textures
are painted once and cached, with no additional image downloads or animated work.

Day and night texture previews are in `assets/sky/`. To rebuild and check them,
run `node scripts/preview-sky.cjs` with `@napi-rs/canvas` and `sharp` installed as
development dependencies. These are flat texture previews, not WebGL screenshots.

## Adding it to the home screen

In Safari on iPhone or iPad: **Share → Add to Home Screen**. The shortcut takes
the icon and the name *World System*, and opens without Safari's chrome — the page
already carries a phone layout, with the controls docked along the bottom edge.
Chrome and Edge read the same details from `manifest.webmanifest` and offer to
install it the same way.

One thing here is drawn for one orientation, and it is the board. Thirteen rows
of eight, a card and a head make a board upright and a letterbox on its side, so
the manifest asks the installed app to open portrait, full screen asks the
browser for a portrait lock while the board is the thing on screen, and a phone
turned on its side over the board is asked for the phone back — with the world's
own arrangement of the game offered on the same notice, since that one wants a
wide screen. Everything else keeps the landscape it is good in: the model fills
a phone held sideways far better than it fills one held upright, and the explorer
and the maṇḍala are served there rather than covered over.

On a phone the controls are three thumb-wide shares of a strip along the bottom
edge, and a menu opened from that strip is a sheet the width of it. Panels — the
index, an entry, the offering, the tour — are sheets along the same edge, and
the game's rail is three short rows in every arrangement: the die and the throw,
then what is shown and the two things the game keeps folded, then whatever the
turn has to say. The throw itself is gold wherever it stands.

### Reading without WebGL

If the renderer or 3D library cannot start, the app opens its searchable index.
The same catalogue and entry panels serve both views, including the full game
stories, the offering verse, all 28 lunar mansions and the calculator. Switching
language or enlarging the type works here too. **Retry 3D** reloads the app.
The reader leaves saved games untouched.

### With no network

It works offline. Everything the page draws with is in this repository, the
library among it, and the service worker in `sw.js` puts the whole of it by on
the first visit: the page, its modules, three.js, the two typefaces, the three
offering sheets, the board's four painted fields and the wheel of life in its
layers. The offline cache holds about 10 MiB of assets. Run `node tests/offline.mjs` for the current count and size. From the second visit on, the network is never asked for any
of them — only ever whether there is a newer world.

So: open it once with a connection, add it to the home screen, turn the network
off and reload. The model still starts, with its letters, its paintings and its
board. Adding it rather than bookmarking it matters on iOS: Safari clears what a
site has written to storage after seven days without a visit, and exempts a page
that has been added to the home screen.

**One version at a time.** `VERSION` in `sw.js` is a digest of the worker's own
logic together with the contents of every file it holds, written by
`node scripts/build-sw.cjs`. The cache is named after it, so each version is a
separate shelf: an installed copy keeps reading the shelf it started on until a
complete new one exists beside it, and a half-finished download can never be
mistaken for a world. Activation then deletes every older shelf. Because the
digest is taken from the contents, running the script again over an unchanged
tree leaves no diff.

**A newer world waits to be asked.** A worker that has finished installing does
not step in front of a page that is already running: that page is holding
modules and textures from the old version in memory and would end up half in
each. It waits, and the page says *A newer drawing is ready* and offers it.
Taking the offer reloads into the new version at once; declining costs nothing,
since the next cold start opens it anyway, which for a home-screen app is
usually the same evening. The browser looks for a new worker on every
navigation, and the page asks again itself when it is brought back after an hour
away — an installed copy can stay open for days without ever navigating.

**The game's sculpted Buddhas arrive after the page.** Squares 77, 93, 100 and
101 carry a seated Buddha sculpted from two data files (1.2 MB,
`sculpture-robe-data.js`, `sculpture-anatomy-data.js`) that are fetched once the
page is up, not before it can start. If they are slow, a restrained note says so
in the game's world; until they come a plainer figure stands in each square — the
square, its name and its entry are the same — and the sculpture replaces it when
they do. If the request fails the note says so and offers **Retry**. A retry asks
for the same files under a new `?retry=n` address, because a browser keeps the
failure of a module fetch as it keeps a success: asking again at the same address
would fail again however well the network had recovered. (The service worker
matches its shelf with the query ignored, so an installed copy answers a retry
offline.) A request that stalls is given up on after 25 s but is still taken if it
arrives; nothing is requested twice at once; and nothing retries on its own except
once when the browser says the network is back, or the page is handed back after
a request was cut off in the background. The full-resolution study meshes
(`sculpture-*-detail.js`, 3.4 MB) are in neither the page nor the shelf.

**What is not put by.** The 105 source paintings under `assets/Game of Liberation
English titles/`, the app-icon master and the flat sky previews are what the
build scripts eat; no visitor fetches them, and 28 MB has no business on a
phone. Anything else of this origin that a later version adds is served from
last time while a fresh copy is fetched behind the page.

## The drawing

The drawing starts from **1 m : 400,000 yojanas** and makes several deliberate
adaptations for legibility. The outer salt ocean is drawn at about half its width,
the twelve landmasses at forty times their size, and core heights above the water
at 3.4× radial scale. Smaller ranges and seas are widened, Meru is tapered, and
the foundation and hells are compressed or moved so they can be seen.

The seven ranges have irregular crests, branching folds and warm gold facets.
Their detail stays within each range's existing radial band, leaving the seas
separate. Water grades from pale turquoise near the ranges to deeper teal or
lapis, with crossing swells and a shared 128-pixel ripple normal map. This
surface detail is static; it catches the existing moving light without adding
a continuous water animation.

The world casts no shadow on the space around it. It hangs on its own wind with
nothing under it, so the shadow-catching floor the 3D stage supplies is kept
down: Meru shadows the continents and the ranges shadow the seas, and nothing
falls outside the disc. The seas write depth, so the hells and the board's own
markers hanging beneath the golden ground stay beneath it rather than showing
through the water.

Each heaven above Meru's summit is drawn the way the painted cosmologies draw
it: a palace with a gilt roof, standing on a bank of cloud up to Anabhraka —
*sprin med*, "the cloudless" — and on an open ledge from there to Akaniṣṭha.
Four of them are not: Tuṣita, Nirmāṇa-rati, Paranirmita-Vaśavartin and the
first heaven of form carry the field the board of liberation paints for them
instead, since the board draws each of those as a thing of its own rather than
as one more palace. Vaijayanta on the summit follows the same board's field for
the Heaven of the Thirty-three.
Each level is wider than the one below, as the texts have it, though the
widening is illustrative rather than measured. Their spacing is schematic,
inspired by the doubling of textual heights, with gaps between the groups. The
sun and moon are enlarged
spheres, each with a mottled painted face inside a gold rim and a corona of
fine rays, after the offering cards this project already serves; the lighting
follows their direction around Meru from a higher angle for visibility. Offering marks use separate rings around
the world. *The scale of this drawing* describes these and other principal
adaptations. The dimensions in the entries describe the sources; they cannot
all be measured from the displayed model.

Each continent takes its colour and shape from the face of Meru it stands opposite —
crystal white east, lapis blue south, ruby red west, emerald green north — and is
flanked by two subcontinents of the same shape and half the size. Jambudvīpa's
outline follows the field the board of liberation paints for it — a bowed
northern edge and two long concave flanks — rather than a ruled quadrilateral.

A camera that drops below the water line is under it: the scene takes a sea fog
and the view a blue cast, and both come off again the moment it surfaces.

Nothing in the scene moves on its own, so nothing is drawn unless something has
changed, and a phone left holding the page renders no frames at all. Three
things that do not look like changes are treated as ones: the canvas being
resized without the window being resized — a phone's toolbar sliding away, a
layout switching under it — which clears the drawing buffer and would otherwise
leave the model gone until something else happened to ask for a frame; the board
being given the whole screen, where the model is behind an opaque page and is
not drawn at all until it is wanted again; and the browser taking the WebGL
context away under memory pressure, which is met by stopping, saying so, and
rebuilding the moment it is handed back rather than issuing frames into
nothing.

## What is in it

The index runs from the ground up:

- **Notes on the drawing** — the scale, the yojana, kalpas, how a world ends, a thousand worlds
- **Mount Meru** — the four faces, the four terraces and their kings, the summit, Sudarśana, the Vaijayanta palace, the four parks, the asuras
- **The seven golden ranges** — Yugandhara down to Nimindhara
- **The waters** — the seven inner seas, the outer ocean, the Cakravāḍa wall
- **The foundation** — the golden ground, the water maṇḍala, the wind maṇḍala
- **The four continents** and **the eight subcontinents** — with the rose-apple tree, Lake Anavatapta and the Vajrāsana
- **Sun and moon**
- **The six desire heavens**, **the seventeen heavens of form** in their four dhyānas and five pure abodes, and **the four formless absorptions**
- **The eight hot hells**, **the Vajra Hell** beneath Avīci, **the eight cold hells**, and **the other destinies** — each hell and the pretas' ground peopled with what happens there (see below)
- **The maṇḍala of thirty-seven**

## The game of rebirth

The first visit to Game opens a nine-step guided practice game in Board view.
Chosen legal throws demonstrate lower and higher realms, preparation, a dead
face, and the first tantric bhūmi. Dismiss it at any time or choose **Game →
Replay guided game**. Practice preserves the real saved game; finishing a first
practice opens traveler selection. The dismissal is remembered on this device.
Quick and Instant play keep one throw button fixed above the bottom navigation,
so the same screen position advances each turn even when result cards change.
Fourteen male/female characters from seven backgrounds, destination previews, direct token movement,
board assembly transitions, pace controls and automatic local resume are
described in [GAME-UI.md](GAME-UI.md). The Game menu also offers larger,
scrollable squares and the move log.

The third mode is a whole board of 104 squares, and the world it is a section
through. It is the game attributed to Sakya Paṇḍita, from the 1977 English
edition: the die names the square you go to rather than a number of steps, a
face with no listed move is dead and costs the turn, and squares 1 and 48 are
counter traps that hold a player until one 1, two 2s and so on through six 6s
have been thrown. Victory is declared on arrival at 104. The throw that
follows, which passes the relics into the stūpa, is a rite and settles nothing.

Every square is drawn as the field it carries on the printed board — a coloured
ring, a cartouche, a continent's own outline, a mountain, a temple, a ribbon —
and every square is named in Tibetan as well as English. The field is the cell's
own ground on the board, the picture in its entry, and the face of the card
that announces a throw. In the world arrangement each square stands instead as
a small three-dimensional model at its marker, built from its field and its
description (`square-models.js`); see [GAME-UI.md](GAME-UI.md). Every
cell carries its name over that field, in whichever language the board is being
read in — where the row is too short for the whole name, the beginning of it.
**Names**, among the settings under Options (`t`), is a selector of two with the
language in force held down; the entry in the drawer always gives both. See
[ARTWORK.md](ARTWORK.md) for how the paintings are served.

### Reading the board and the world

**Options → Game display** has five switches, each independent of the others and
of the language settings. They change what is drawn and nothing else: not a
throw, a move, a victory, the selection or the saved game.

| switch | board | world | what it is |
| --- | :-: | :-: | --- |
| **Field names** | ● | ● | the name in a cell, and in the label beside the selected field |
| **Field numbers** | ● | ● | the number in a cell, and in the same label |
| **Highlights** | ● | ● | the selected field's frame and those of the fields a throw from it reaches; in the world, the selected field standing forward, and the gold and the ring of a visit |
| **Route guides** | | ● | the threads along the two strands of the ascent and the rings — the figure, not the game |
| **Move links** | | ● | lines from the selected field to where each throw from it leads — these change with the selection |

All five are on, as they always were, until turned off; the choice is kept on
this device under `ws-game-display` as the list of switches that are *off*, so a
switch added later is on for everyone and the saved game (`ws-game-session-v1`)
is not touched. **Names** (Eng/Polski or བོད) and the interface language decide
*which* name and *which* language; Field names decides only whether it is
shown, and a name that is not shown is hidden from the eye alone — a cell keeps
its accessible name, the board its keyboard and its focus ring. Players, the
colour each stands in, whose turn it is and where each token is, are not layers
and are always shown. The traveller's history is not an overlay: it is the trail
of chips and the move log in the rail, which stay. At the Nirvana finale a light
still climbs the strands whether or not the guides are drawn.

Two arrangements of the same game, switched from the rail or handed over with
`b` or `w`, and each of them is the whole screen:

- **Board** — the game as a plain diagram of positions, with no model behind it:
  the same board read in two dimensions instead of three.
- **World** — the model alone, with only the throw kept, framed to hold the
  whole ascent from the hells below the ground to Nirvana above the realization spire.

They share one selection: the lit square, the open entry and the tinted marker
in the model are the same square, so the switch is a change of reading and never
of place. A third arrangement used to stand between them, the board set beside
the world; it asked for a screen wide enough to read a hundred and four named
squares and a turning model at once, gave each of them the half the other did
not want, and on a phone gave them a third each with the rail taking the rest.
The throw is reachable from either of the two that are left, and the arrival
card's **Show in world** still hands the screen over on its own.

Wherever somebody is standing, the square takes their colour: on a board of a
hundred and four fields the size of a thumbnail, a counter in the corner of a
cell is not something a player can find their token by.

Each player keeps a karmic trail: the whole arc travelled, a chip for every
throw, which is the one thing a position cannot record. A fall to a hell and
the climb out of it are the same square twice, and only the trail tells them
apart. Reading another player's trail never hands them the die.

Read as a section, the board is already a cosmology, and that is what makes it
sit on this model at all. Its row is height above or below the golden ground;
its two columns of paths separate the tantric route from the route of the
sūtras. Twenty-one squares name something this drawing already builds — the
hot and cold hells, the Vajra Hell, the pretas, the four continents, the six
heavens of sense desire, the Formless Realm — and their markers align directly
with the existing geometry, while Akaniṣṭha (square 84) shares the highest
Form-realm heaven's horizontal axis but rises above the tenth stages as a Buddha
field, keeping the samsaric heaven in place. Where the world builds the thing
itself, the game adds no second model of it: the continents (Aparagodānīya with
its cow), the heavens, the formless spheres, and the hells and the pretas'
ground are the world's own models, the same in Explorer and in Game.

The other eighty-two have no coordinate here, and could not have one (making,
with the twenty-one anchored squares and Akaniṣṭha's elevated marker, all 104
squares of the board). They are paths, stages of training, wisdom-holder
attainments, sacred lands and Buddha fields, and the sources are explicit that
Buddha fields lie outside the Meru world system. **These are the destinations
that exist only in game mode.**

They stand in one symmetrical figure about the world's axis. The beings beneath
the ground — the temporary hells, Yama, the animals, the nāgas, the asuras — lie
on a level ring of eight outside the iron mountains, and the human squares on a
ring of four just above the golden ground. From there the two great routes climb
as one double helix: the tantric route on one strand and the sutra route on the
other, the board's sacred lands, Buddha fields and worldly powers shared out
between them by the side of the board they are printed on, so that the strands
are of one length. The two are point for point opposite each other across the
axis, every pair level, each square a twelfth of a turn on from the last, and
the helix draws in evenly as it rises; a fine thread in each route's colour
runs along each strand, and a gold circle through each ring. The preparation
climbs beside the heavens; height follows attainment, including the sūtra
stages whose square numbers run backwards, and everything from the paths of
vision up clears the measured top of all samsaric heavens and formless
emblems, so taller world geometry cannot overtake the upper path. Above both
strands the acts of a Buddha make one closed crown about the axis, and square
104, Nirvana, stands over it on the axis itself. These are symbolic positions,
not physical altitudes of spiritual attainment. Nothing in the Meru system has
that shape — it is the board's shape, not the world's, which is why it is drawn
as a path through the world rather than as part of it. Every
square stands on a plinth, and every square has an index entry giving its place
on the board and all six of its die results.

Select a square and the squares its faces reach are lit on the board and drawn
as thin lines in the world, with the square named where it stands.

The move graph was reconstructed from three independent witnesses in the 1977
edition — the printed chart, the individual square entries and the reverse
index — and cross-checked cell by cell; all 624 square/face combinations
resolve. Where the witnesses disagree the entry says so rather than settling it
silently: square 85 reads a one to 71, as the other Buddha fields each give one
sūtra exit and one tantric, and the reading that sends it to 73 is recorded
beside it.

What each square carries is a revised English edition by Andrzej R.
Rybszleger: a short write-up the square opens with, and a fuller one that
unfolds from it in the drawer. Both are authored as Markdown in `content/squares-1-104-blurbs.md` and
`content/squares-1-104-full.md`, headed `## <n>. <name>` per square, and
`node scripts/build-square-notes.cjs` builds them into `rebirth-notes.js`. That
is the file the page imports and the only one to regenerate; edit the Markdown
rather than the module. The build reduces Markdown to the small amount of HTML
the drawer renders — bold, italic, lists, `>` quoted verse, and a
`[No. 48](#field-48)` cross-reference, which becomes a link that opens square
48 — and the square names and the Tibetan beside them are never read from it:
they live in `rebirth-board.js` and stay as they are.

### Throwing

The die runs for a couple of seconds before it resolves, ticking and slowing,
and shows nothing of the result until it stops; then the square arrived at is
named in the middle of the board, large enough to read from across a room, and
the card clears itself. Sound and music start enabled under Options, and stay
where it was left rather than where the browser happens to restore it.
`prefers-reduced-motion` gets the same game without the wait.

### Beginning again

The **New game** control sits beside the throw and is reachable at any moment,
but it never acts on its own: it opens a dialog that says what will be lost,
and that is also where the players are named. The names carry through the
players bar, the log, the status line and the card that announces each throw.
Cancelling changes nothing.

### The card that announces a throw

When the die stops, a card says where the token has arrived: the field the
square is drawn as, its number in large figures, its name in English and in
Tibetan, and what has happened to the turn. **Read the full entry** opens that
square's entry in the drawer with the whole passage already unfolded, so the
card is one click from everything the project has to say about the square, and
**Continue** throws for whoever is next, so a game is played from the card and
the rail is only where its first throw comes from. The card used to clear
itself on a timer; a card you are meant to act from cannot, so it stands until
it is answered — by the throw, by the entry, by its own close, by Escape, or by
a click anywhere outside it. Victory and the stupa throw that follows carry a
painting of their own: Amitābha, the stupa and the Guru.

### One window at a time

Nothing here sits on top of anything else. Whatever is up takes the next click
outside it as a dismissal and nothing more, so the click that clears the screen
never also opens something behind it; the click after it does. The card answers
to a click anywhere. The drawer answers to a tap on the board or in the world,
which is where a field is opened from, so one field is never swapped for
another under the reader. The index is left out of it: the dock shows one panel
at a time already, so it never stands over anything — and neither do the menus,
which keep working on the first click.

### What the board sounds like

On unless it has been hushed, under the board's options, and built from
oscillators and filtered noise at the moment it sounds — these effects need
no audio downloads and work offline. The die clatters as it runs down and settles with the table under it.
Where a throw ends has a voice, taken from the company the square keeps on the
board: a drone under the hells, a thin reed for the pretas, a hollow knock for
the animals, an open fifth for the human world, small bells for the heavens of
sense desire and a wider, slower one for the realm of form, a held partial that
only swells for the formless, a gong for the sūtra route and a ḍamaru for the
mantra route, one horn-call shared by Bön, barbarism and Hinduism, a distant
roar shared by Mahākāla and the one square that reaches him, an open chord for
the sacred lands and buddha fields, a measured triple stroke for the acts of a
buddha's body, and for Nirvāṇa alone everything falling away. Under each of them
a short rise or fall, read off the row the token left and the row it reached.
The mapping lives in `rebirth-sound.js` and is covered by the test suite; the
synthesis needs a real audio clock.

### Sound

Everything that can be heard is original and made on the spot — no recordings,
no downloaded music — so it works offline and weighs almost nothing. Two
switches under **Options** rule it, both on until you turn them off and
remembered between visits.

**Music** gives each mode a score of its own. The scores are seamless loops,
rendered by script from oscillators and noise, and a mode's score is fetched
only when the mode is first entered. Changing mode lets one fade out as the
next fades in; the page being hidden pauses it at once. If the browser needs an
interaction before it will play audio, the next tap or key starts it.

| Mode | Score | Length | What it is |
|---|---|---|---|
| Explorer | *Far Horizons* | 96 s | F lydian: a harp wandering up and down six slow chords, with breaths of air crossing the field. |
| Mandala | *Thirty-Seven Offerings* | 96 s | A low drone, and exactly thirty-seven singing-bowl strokes dealt round the palace's four doors in a five-note scale that turns; a long horn from far off. |
| Game | *Still Waters* | 128 s | Overlapping warm D-major chords, a sparse soft flute and bowl tones. |
| Wheel | *The Turning* | 108 s | A six-beat cycle at eighty a minute, turning through six roots, four cycles each: soft frame drum on the one, a plucked drone, a low reed. |
| Billion worlds | *Thousandfold* | 112 s | A lydian stack that never resolves, under stars that thicken from one world to a thousand, a million, a billion and thin out again. |
| Astrology | *Twenty-Eight Mansions* | 112 s | Twenty-eight glass notes, one every four seconds, rising and falling like the moon's path over A dorian, with a bell at each quarter. |

**Sound** covers every effect. The interface answers presses: a short tick for a
button, a rising or falling pair for a menu opening or closing, a pair for a
switch going on or off, a small bright note for a tab or a held button, and a tick
that follows a slider. Each of the six
modes has a chime of its own when you enter it (a pluck, a bowl, a knock, a
drum, a shimmer, a glass note). Presses the page makes on your behalf — a tour,
the introduction — are silent, and so are disabled controls. The game keeps its
dice, the voice each square answers in, and the rise or fall of the throw.

**World endings** each sound as themselves while they play, and are silent when
paused or scrubbed. Fire is a thin drought hiss, a swell as each of the seven
suns appears, and a crackle that thickens to a roar as Meru burns. Water is
rain gathering, a flood that climbs and surges, and bubbles as the lower worlds
dissolve. Wind is a gale that climbs through the registers with whistling and
debris rattling past. A drone sinks as the world is lost, and when it is gone,
one bowl stroke and silence. The score drops to under a third of its volume
for the duration.

The scores are in the offline app shell, with cached byte-range responses for
playback, seeking and looping. They are reproducible with
`python scripts/build-soundtrack.py` (Game) and `python scripts/build-mode-music.py`
(the rest), NumPy and ffmpeg installed.

### Where the players are

Every player stands in the world as well as on the board: a marker in their own
colour, on a stem that lifts it clear of whatever it is standing on, in a ring
on the square beneath and a column of the same colour standing over it. Whoever
holds the die carries a second, wider ring. Two players on one square are fanned
apart rather than hidden inside one another. Over the model each one is also
named where they stand — their colour, their name and the square they are on —
because four cones of four colours somewhere on a model this busy are not an
answer to *where am I*.

### Nirvana

Nirvana is not the last square of the round but the one outside it. It is drawn
outside the model to match: on the axis, clear above the formless absorptions
and above everything else the world system builds, as open rings rather than
anything to stand on. Its cell on the board is set apart in gold. The camera
includes it in the game overview. Focus here brings an individual destination
up close.

### How the fields are served

`rebirth-icons.js` lays the hundred and four paintings out from the square
numbers alone: four across, twenty-eight to a sheet, four WebP sheets of about
1.4 MB in total, fetched only when game mode is first opened and each retried on
its own if it fails. The convention is the one the offering artwork already
uses. `node scripts/build-square-art.cjs` rebuilds the sheets from the source
paintings in `assets/Game of Liberation English titles/`; `SQUARES_PER_SHEET`
has to agree with it. Record provenance in [ARTWORK.md](ARTWORK.md) as for
everything else this project serves.

## Controls

Three of them stand on the model, and no more: the index, the view you are in,
and the settings that belong to no view. The last two open downward into menus,
so at rest the whole of the page's chrome is one short bar in the corner. The
title has gone into the head of the index, which was always the way into the
prose; the four-continent legend has gone with it, since every word of it is in
the entries the legend sat beside.

| | |
| --- | --- |
| **Index** `i` | The drawer of explanatory entries, with a filter, headed by the title and the way into *About this model*. Closed until it is asked for, at every width, so the world and not a panel is the first thing on the screen; once asked for, whether it stands open is kept between visits. |
| **View** `e` `m` `g` `l` `b` | Explorer, Maṇḍala, Game, Wheel, Billion worlds and Astrology. Explorer is the model and its index; Maṇḍala is the thirty-seven heaps, in the order the offering names them; Game is the board of rebirth, and the world it is a section through; Wheel is the wheel of life, a relief on a wall; Billion worlds zooms out to the great trichiliocosm; Astrology opens the 28 lunar mansions of White Beryl and the Indian Jyotiṣa calculator. |
| **Board or world** `b` `w` | In game mode, which of the two has the screen: the board alone, or the world alone. Kept between visits, and only while the game is on the screen — the arrangement is the game's dress and comes off with it. A preference remembered from the Both that used to stand between them opens on the board. The board takes the whole page as a printed board rather than a panel: a painted sky of the model's own clouds, the wordmark over it, the throw, the players, the square in hand and the karmic trail on one card, the hundred and four named fields under that, and the three controls docked along the foot. It has a night palette of its own, gold on ink. |
| **Names** `t` | Which language the squares are named in, in passing, wherever they are named — Tibetan, or whatever the interface is in. Under Options, as a selector of two with the one in force held down; the side that is not Tibetan says Eng while the interface is English and PL while it is Polish, because that is what the names are then. The entry always gives both. |
| **Game display** | Under Options, five switches for what the game draws over its squares, each its own — see *Reading the board and the world* below. |
| **Options** | Motion and its pace, night, sound, the language of the names, the game's display, full screen and reset view, under one control. |
| **Motion** `r` | Sets the sun and moon on their circuit around Meru and lets the view turn slowly with them. They go east, then south — clockwise, seen from above with north at the top, the way the sun is seen to go from Jambudvīpa. The sun is what lights the world, so Meru's shadow walks round the continents with it. The moon does not stand opposite it — directly behind Meru it would sit in the mountain's own shadow and never be lit at all — so it runs a little under a half-turn away. On when the model is first opened, unless the system asks for less movement; whether it stays on is kept between visits. |
| **Speed** | Three paces for that one movement: slow, medium and fast — a circuit in 160, 80 or 40 seconds, the last of them the pace the model used to hold. Slow to begin with, so the world turns gently enough to be read against, and kept between visits. Changing the pace does not stop the circuit or send the sun back to the east. |
| **Night** `n` | Paper or dark. At night the moon takes over the lighting, and the clouds stand against a faint field of stars. |
| **Sound** | Every effect — presses, the voice each square answers in, the endings of worlds — under Options with the rest of the settings that belong to no view. On unless it has been hushed. |
| **Music** | The score of whichever mode is open, one for each of the six. On unless it has been muted. |
| **Full screen** `f` | Hidden where the platform has none to give: iOS Safari, and any window already running as an installed app. |
| **Reset view** `Esc` | Disabled when there is nothing to undo. |
| **Text size** | Two magnifiers in the header, one with a minus and one with a plus, set the size of the writing in every panel and window — the entries, the index, the tours, the game's cards, menu and setup, help and the welcome — in six steps from 85% to 175%. Each window's contents are zoomed rather than the window, so the text rewraps inside the frame it already has. Kept between visits. |
| **Zoom and turn** `+` `−` `←` `→` `↑` `↓` | In the three views drawn in 3D, the keys take the eye nearer and farther and walk it round and over what it looks at; up and down still step through an open entry. |

Every 3D view has a nearest and a farthest the eye can be taken, by wheel,
pinch or key: a couple of centimetres from what is looked at, and a little way
back from the view's own overview — the opening view in Explorer, the whole plate
in the maṇḍala, the whole ascent in the game. A view the page frames itself is
always inside them. Panning is held to the world and a little past its rim, so a
drag can no longer leave the model off the screen.

An entry is read in the order a reader wants it: what it is called, then the
thing itself — the painting, or the field the square is drawn as — then what is
said about it, and last the table of measurements, or of where the square stands
and what each face of the die does with it. **Zoom in**, in the foot of an entry,
puts the camera on the thing named; where the board has been given the whole
screen there is no camera on screen to put anywhere, and the control is not
shown.

The title at the head of the index opens **About this model** (`a`) — what this
is, how to read it, what the colours mean, and who made it. That, and every other word of
prose, lives in the sheet with the entries rather than standing on the model.

The one thing that does stand on it is a small compass rose, bottom right, which
turns with the view so that north can be found without turning the world to look
for it. In the maṇḍala view, seen from straight above with north at the top, the
four directions are lettered at the edge of the plate instead, with the Tibetan the
offering names them by.

## The 28 Lunar Mansions

An optional layer, off until **Options → 28 Lunar Mansions → Show**: twenty-eight
glyphs on a ring outside the circuit of the sun and moon, one for each lunar
mansion (rgyu skar) of Desi Sangye Gyatso's *White Beryl*, read with Mipham's
separately attributed notes. The ring is illustrative. Its equal places fall, in
the catalogue's own order, into White Beryl's elemental directions — six to each
cardinal direction, one to each intermediate one — and give no astronomical
position. A glyph, a row of the **Index** beside it, the main index and the
entry all select the same mansion; it is highlighted, framed from outside the
ring, and **Return to previous view** puts the camera back. The layer and the
selection are remembered on the device, and the index works without WebGL.

Each entry keeps the textual form, the readable star count, the four-element
and five-element assignments, the elemental direction, White Beryl's planetary
ruler and the deity the passage names as separate facts. The entries for
snar ma, skag, nag pa and khrums smad include their [Tibetan opening lines](docs/WHITE-BERYL-LUNAR-MANSIONS.md#four-recovered-openings)
with English or Polish translations. **Reading notes** gives the source for each entry.

The astrology time picker uses separate 24-hour hour, minute and second selectors,
starting at `00:00:00`. Selecting hour `13` is sufficient for `13:00:00`;
**Use now** updates all three selectors. The offline city list includes 32 Belgian
places, searchable by the alternate names included in their labels, all with
`Europe/Brussels`. Coordinate attribution is recorded in the source city list.

**Options → Jyotiṣa calculator** is a separate system: the Indian nakṣatra with
the Lahiri ayanamsa. Its form checks the date, time, place and zone and resolves
them to one UTC instant — a time that does not exist in a zone, or that happens
twice, is said to be so. It then gives the Moon's nakṣatra, pada, Vimshottari
lord and sidereal longitude, when the nakṣatra began and ends, and the tithi,
yoga, karaṇa and vāra of that day's local sunrise, all calculated in the browser
by astronomy-engine (MIT) and working offline once installed. The ayanamsa
is Lahiri, from its published definition; `docs/NAKSHATRA-ENGINE.md` records
the method, the reference charts and the residuals.

## The wheel of life

The fourth view is not a view of the model. It is the bhavacakra — the wheel of
existence — as the painted clay relief of the author's photographs, on its blue
wall: the three poisons at the hub, the white and black paths of karma around
them, the six realms in the body of the wheel, the twelve links in their panels
on the rim, and Yama gripping the whole of it with his fangs, hands and feet. In
the upper corners, outside his reach, a buddha points the way out and a rainbow
road climbs from beside the rim to the realm beyond.

What is on the screen is the relief itself, not a drawing after it. The five
photographs in `assets/wheel-reference/` — the whole wall, and close views of
the upper wheel under Yama's head, the human realm, the pretas and the cold
hells, and the hub — are corrected and cut up by
`scripts/build-wheel-relief.py`:

- **The camera's angle is taken out.** The photograph was taken from below, so
  the wheel's four gold rims come out as ellipses that do not share a centre.
  Each is found and fitted, and a radial warp puts all four back on one centre
  as circles, leaving the wall and Yama outside the rim as they are.
- **The close-ups are laid over it.** Each is registered onto the whole with
  SIFT features and a homography (between 500 and 2,300 matching points apiece),
  warped through the same correction, and laid in at three pixels to a unit
  where it has more to give, feathered at its edges.
- **The wheel is measured.** The six spokes and twelve dividers are found on the
  corrected image, so the realms and the panels of the rim are where the relief
  has them: the hells take nearly a third of the wheel.
- **The relief is cut into the layers it is built in** — the paintings on the
  wall beyond Yama's reach, his body behind the wheel, the wheel, its gold, and
  in front of it his head, hands and feet — each at its own depth. The wall
  under them is made from the blue just beside the relief, filled in under it
  and carried on past the photograph's edges into the fall of its light, one
  colour for each height, which the page runs on as a gradient: the wall is
  the blue beside the wheel wherever it is seen. Behind the wheel, where the
  photograph shows nothing, is Yama's body in his own maroon.

Run twice, the script writes the same files. It needs Python with
`opencv-python-headless` and `numpy`.

Every part opens an entry: 88 of them on the wall — each realm and what stands
in it, the six sages, the eight hot hells and the eight cold as the rows the
relief sets them in, the court of the dead, all twelve links, and each of Yama's
attributes. Each part is an outline over the relief, traced on the corrected
photograph or found by its colour: unseen until the pointer is on it, and when
it is picked, lit in gold with the rest of the wall dimmed round it. The index
has a group for the wheel in the order it is read, from the hub outward, with
four entries that stand there alone: the twelve links as a chain, the six sages
together, the ephemeral hells, which the relief gives no scene of their own, and
the verse the Vinaya has written beneath the wheel. The entries describe what
this relief shows, and say so where it departs from the usual iconography — its
tenth link is not the pregnant woman most wheels paint. Where the model or the
board already has an entry on the same thing — a hot hell, the pretas, a square
of the game — the wheel's entry names it rather than repeating it, and an entry
of the model opened while the wheel is up frames that part of the wheel.

It is a thing on a wall, and it moves like one. Scroll or pinch to come closer;
close in, a drag slides the wall under the hand. Seen whole, a drag turns the
wall — a right button or Shift turns it at any distance — up to 22° across and
14° up or down, and no further: far enough to see the wheel stand off the wall
and Yama's head, hands and feet stand off the wheel, never far enough to see
behind it. On a touch screen one finger always turns the wall, however close
it is, and two fingers pinch it closer and slide it, so a look from the side
is never taken for a slide off it. With Motion on, the wall sways a little
about wherever it was left rather than snapping back to face on. Each layer
throws a shadow on the one behind it. Reset view (`Esc`)
straightens and frames it; `+`, `-` and the arrow keys zoom and pan; every part
is a stop for Tab and opens with Enter.

The layers are SVG, each holding its pictures and its parts' outlines, and
zooming rewrites their viewBoxes, so the outlines stay sharp; the pictures are
as sharp as the photographs, which is three pixels to a unit where a close-up
covers the relief and one and a half elsewhere, and the view stops at seven
times the whole. During a gesture the change is carried by a CSS transform and
written into the viewBoxes a moment after it stops. Each layer draws only the
screen and a margin round it, not the whole relief at the size it is seen: close
in, that would be a layer tens of thousands of pixels across, which a phone drops
or runs out of memory holding. A gesture or a flight that carries the view near
the margin's edge has it drawn again on the way. Nothing is fetched or built
until the view is first asked for, and the model behind it is neither shown nor
drawn while it is up. See [ARTWORK.md](ARTWORK.md#the-wheel-of-life).

## Maṇḍala mode

The second control opens a complete view of all thirty-seven offerings, with
Tibetan, a phonetic reading and English. Play or step through the verse to reveal
each offering in order. Reset returns to the complete reference view.

Meru, the four continents and eight subcontinents retain the existing 3D
geometry. The remaining twenty-four offerings use detailed painted cutouts:
the four treasures, seven royal emblems, treasure vase, eight goddesses,
sun, moon, parasol and victory banner. They face the camera as you orbit,
becoming flat when viewed directly from above. The illustrations float clear
of the plate and continents, with transparent backgrounds and no frames.
Returning to the world view restores the original treasure and luminary meshes.
The painted cutouts are drawn over the terrain so oceans and mountains cannot
hide them when the camera is low. Their relative positions still belong to the
mandala diagram; this overlay is a legibility adaptation.

Motion and Mandala are independent switches. Enable both to turn the complete
offering arrangement, including its images and labels. Motion uses a play
triangle when stopped and pause bars while running. Dragging pauses the turn
temporarily; releasing resumes it while Motion remains enabled.

The **Numbers** switch in either offering menu hides or shows the heap labels.
Numbers start visible and keep their setting while switching between offering
views. A heap that stands clear of its neighbours on screen also carries its
name; in a cluster the number holds the place alone, and hovering or selecting
a heap always names it. Which heaps have that room is measured from where the
marks actually land, so zooming in opens the names out ring by ring. The
offering selector and tour progress remain available with numbers off.

**Tour the 37 heaps** opens a separate study route with optional playback. Each stop shows the
current heap and hides surrounding geometry so it
cannot obscure the subject. It has a short looking prompt, its name and access to the full source
entry. Use Previous/Next, the left/right arrow keys or the 37-item selector.
The final stop offers Finish tour; End tour returns to the whole mandala.
An entry also has Tour from here. The full scene returns when leaving the tour.
Painted images use a larger view fitted to their rectangular bounds, with
space reserved below for the heap number. Meru and the continents retain
their wider framing. The cutouts remain paintings as the camera turns.

The index, entry, recitation and tour occupy one shared dock. Only one is shown
at a time, with return controls restoring the appropriate view. On phones the
dock sits above the main controls. Close-ups account for the space occupied by
the dock. Reduced-motion preferences disable animated camera flights.
Wheel and pinch gestures over the scene, including its number markers, control
the camera. Pinch gestures over reading panels retain native browser zoom.
Single-finger and wheel scrolling inside the menus remain available.

Each mode offers **Start a guided tour** in the Options menu and Help: 104 Explorer
entries, all 37 Mandala heaps, a Game introduction plus all 104 squares, and
all 92 Wheel entries. Play advances every 1.5, 3, 5 or 8 seconds. The last slide
receives the full interval. Previous/Next, the jump selector, Restart and End
tour also work without playback; Space toggles playback and arrow keys step.
Tours begin with slow motion (unless reduced motion is requested), pause when
the reader interacts with the scene or opens Help/Index, and restore the earlier
motion settings on exit. Game tours preserve the saved game, selection and layout.
Phone landscape uses a side reading panel; camera framing reserves its space.

**A billion worlds** is reached from the View menu, from
the `b` key, or from **Zoom out** on the entry *A thousand worlds* and on the
four entries under it. It has four stops. The first is this world alone; each
of the next three zooms out by a factor of a thousand: to the small chiliocosm,
the middling one, and the great trichiliocosm that is the field of one buddha.
The texts give the count and say nothing of the arrangement, so the drawing
sets each thousand in a cube of ten to a side — the one world is one of the
thousand and not the middle one, since ten to a side has no middle — and then
a cube of a thousand of those, and once more. The first order draws 999 proxy
worlds, each a disc inside its rim with a Meru, a spire for the heavens that
are its own, a sun and a moon; the second and third draw each of their
thousand members as a cloud of a thousand sprites, one per world or per small
chiliocosm. The heavens of form that stand over more than one world are drawn
as translucent canopies: one over each thousand, one over each million, one
over the whole. The clouds behind the world give way to darkness with the first
zoom out and come back with the last zoom in. Nothing of this is built until
the first zoom out; `Zoom in`, `Zoom out` and `Back to one world` are the
panel's three steps, and Reset view from anywhere in it is the one world.

The shared header provides Donate, English/Polish selection and contextual Help.
Donate uses the same Dharma translation PayPal destination as Yontendzo and
Ngondro. A loading introduction previews all six modes on a first visit and can
be replayed from Help. The smaller heap numbers remain switchable during recitation.

The artwork is contemporary and AI-assisted, informed by traditional descriptions
and Himalayan painting. Its costume, palette and individual poses remain
interpretive. It is not a lineage-certified iconographic set. See
[artwork notes and sources](ARTWORK.md), including the abbreviated wheel spokes
and the distinction between the eight goddesses and larger offering groups.

Numbering and placement follow the [thirty-seven-point diagram](https://dudjomtersarngondro.com/wp-content/uploads/2017/12/37-pt-mandala-lsr.png)
compiled by Lama Sonam Rinpoche for the 2017 Ngöndro retreat at Pema Ösel Ling,
with its [published key](https://dudjomtersarngondro.com/download/texts/free-text-downloads/37-point-diagram-and-key).
The diagram is seen from above: north at the top, east at the right, south at the
bottom and west at the left. It does not specify the practitioner's position.
For a physical offering, orient the plate according to your practice instructions.

| Heaps | Placement in this diagram |
| --- | --- |
| 18–25, emblems and treasure vase | East, south, west, north, south-east, south-west, north-west, north-east |
| 26–33, offering goddesses | South-east, south-west, north-west, north-east, east, south, west, north |
| 34–37, sun, moon, parasol and banner | East, west, south, north |

Heaps 18–37 occupy rings outside the iron wall, spaced to keep the cards
and numbers clear. These rings show offering positions. In this mode the sun
and moon use dedicated painted discs; returning to the world view restores their
cosmological forms and positions.

The thirty-seven-point offering text is attributed to Chögyal Pakpa Lodrö Gyaltsen.
The English translation is by Rigpa Translations, published by [Lotsawa House](https://www.lotsawahouse.org/tibetan-masters/chogyal-pakpa-lodro-gyaltsen/thirty-seven-point-mandala-offering),
[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).
The form used and the method of counting follow the instructions of the
practitioner's tradition.

## Sources

Vasubandhu, *Abhidharmakośa* & *bhāṣya* III.45–102 (La Vallée Poussin / Pruden);
Chim Jampaiyang, *Ornament of Abhidharma*; Jamgön Kongtrul, *Myriad Worlds*
(*Treasury of Knowledge* I); Mipham, *Gateway to Knowledge* II.

The board, its names and its move graph come from Michael Tatz and Judy Kent,
*Rebirth: The Tibetan Game of Liberation* (1977), reconstructed from the printed
chart, the square entries and the reverse index and cross-checked cell by cell.
The commentary of the 1977 edition is not reproduced; the square write-ups here
are a revised English edition prepared for this model by Andrzej R. Rybszleger
(authored in `content/squares-1-104-blurbs.md` and `content/squares-1-104-full.md`).
That note is given once in the app, at the end of *About this model*, rather than
under each of the hundred and four squares.

Visual references and image provenance are recorded in [ARTWORK.md](ARTWORK.md).

The model is by **Andrzej R. Rybszleger**, built from the sources above.

## Development checks

### Guided game locations

The arrival card and square entry both offer **Show in world**. This opens a
temporary World view, folds the entry into a location caption, and brings the
destination up close: its model fills about half the free canvas, lit from
within and ringed with gold on its floor, with the traveller standing beside it.
**Focus here** restores that composition after manual exploration; **Return to
world** (or Escape) closes the visit and goes back to the world arrangement and
the traveller it follows — the board has its own switch in the rail — without
changing the turn; **Full story** opens the square's entry with its whole
passage. The temporary visit does not overwrite the saved layout preference.

`game-camera.js` contains the perspective fitting and exterior camera path.
The close-up angle (`closeUpDirection`) is the place's own, never the previous
orbit's: from the open side of it, away from Meru's axis, about 17° above, so
the model stands against the mountain; on the axis, from the south-east; below
the plate, nearly level between the hells; a ring or a sea, from above. The
explorer's **Zoom in** uses the same angle and the same fit. The world plate,
seas and ranges remain intact; focusing never clips or replaces their materials. Guided views stay still even when
world motion is enabled, and dragging cancels a flight. Reduced motion applies
the final camera position immediately.

The regression suite projects all 104 destinations at desktop, phone, and
landscape dimensions and checks each model is whole in the frame and large in
it. It also checks deterministic focus, interruption,
pop-up entry points, return navigation and material restoration. Actual browser
layout and GPU rendering still require the visual checks described below.

The browser reads three.js through the pinned import map, now from `vendor/`.
The test harness needs Node 22 or newer and the pinned development dependencies:

```sh
npm ci
# Run every Node suite, including the offline release consistency check:
npm test
# Or run an individual suite:
node tests/mandala-regression.mjs
node tests/rebirth-regression.mjs
node tests/player-moods.mjs
node tests/viewport-gestures.mjs
node tests/world-surfaces.mjs
node tests/summit-detail.mjs
node tests/palace-architecture.mjs
node tests/game-soundtrack.mjs
node tests/mode-soundtrack.mjs
node tests/ui-sound.mjs
node tests/ending-sound.mjs
node tests/synth.mjs
node tests/audio-ranges.mjs
node tests/continent-models.mjs
node tests/game-session.mjs
node tests/localization.mjs
node tests/offline.mjs
node tests/wheel-of-life.mjs
node tests/presentation-player.mjs
node tests/thousand-worlds.mjs
node tests/lunar-mansions.mjs
node tests/mansion-layer.mjs
node tests/jyotisha.mjs
node tests/jyotisha-engine.mjs
```

The maṇḍala suite runs the complete app script with real Three.js geometry and
camera math, checking the 37 reveals, tour sequence, exclusive panel states,
texture UVs, loading/retry behavior, keyboard controls and restoration of the
world view.
Canvas/GPU rendering, texture delivery and browser layout have test substitutes.
A passing result does not establish actual WebGL appearance or device usability.
The presentation checks visit all 338 stops at desktop, phone and landscape
dimensions and verify restored motion preferences and unchanged game state.

Run the release checks against the staged app in Chromium. Additional
visual suites cover tours, layout, reduced motion and physical controls.

```sh
npm ci
npx playwright install chromium
# Each of these starts its own local server.
npm run test:upgrade
npm run test:browser
# For individual visual suites, start a separate local server.
python3 -m http.server 4174
# In another terminal (Google Chrome installed):
WORLDSYSTEM_URL=http://127.0.0.1:4174 node tests/browser-ui.mjs
WORLDSYSTEM_URL=http://127.0.0.1:4174 node tests/browser-architecture-audio.mjs
WORLDSYSTEM_URL=http://127.0.0.1:4174 node tests/browser-sound-effects.mjs
WORLDSYSTEM_URL=http://127.0.0.1:4174 node tests/browser-main-fixes.mjs
WORLDSYSTEM_URL=http://127.0.0.1:4174 node tests/browser-worlds-memory.mjs
```

These checks emulate viewport sizes; physical iOS/Android and screen-reader
testing remain separate. The source review and further recommendations are in
[the application review](docs/APPLICATION-REVIEW.md).

The summit detail uses the existing pigments and selectable entries for four
roofed gates, corner pavilions, lattice windows, roof ribs, stairs, parapets
and planted gardens. These are illustrative additions to the drawing. Repeated
ornament is merged into 20 meshes (31,264 triangles), sharing the palette and
surface maps used by the other palaces.
The summit, guardian halls and heaven palaces share columns with shaped shafts,
stone bases and capitals, timber corbels and lintels, recessed doors and low
balustrades. Heaven palaces also have stepped masonry terraces, four stairways,
roof ribs and eave fascia; the two special halls have framed window relief.
Repeated detail is merged by material, with shared procedural stone, wood and
hammered-metal surface maps. Divine levels are spaced about 14% further apart;
their widths increase throughout the ascent, including the change from cloud
banks to open ledges. Width and vertical spacing are controlled independently.
The summit checks cover finite geometry, bounded cost and open gate arches.

The continent sculptures continue that detail with branching roots, layered
leaf sprays and rose-apple fruit; suspended jewels on the wish tree; a draped
cinnabar cloth, gilt borders, beaded collar and cloven hooves on the cow;
gilded mountain ledges and crystal outcrops; and nodding grain with articulated
stalks and leaves. These are illustrative ornaments in the existing palette.
The rose-apple landmark is enlarged for visibility and remains distinct from
the wish-fulfilling tree. All five sculptures together use 32 material batches
and 70,414 triangles, without new textures or animation. The original treasure
placements, entry names, and painted mandala offerings are preserved.
The continent checks cover bounds, deterministic geometry, normalized normals,
front/reverse/overhead picking, outward cloth faces and a geometry budget.

The surface checks cover closed geometry seams, range separation, height and
wave limits, and the shared ripple texture. They do not render the GPU scene.

The offline checks need neither dependency and run on Node alone. They read
files and start no browser: that every subresource the page names is this repository's own, that the vendored three.js still hashes to
what the import map pins, that every `@font-face` keeps a unicode-range and
points at a file that is here, that `sw.js` is what `scripts/build-sw.cjs` would
write from the tree as it stands, and that the manifest's icons are both present
and cached. They say nothing about whether an install actually survives a
network being cut — only about what it would have to hand.

The board checks run on the data and the rules alone, with no DOM: the 104
squares, all 624 square/face combinations, the two counter traps, victory, the
routes the Rules of Play claim, each player's trail, and that reading a player
never hands them the die. Game mode itself — the mode switch, the 104 cells in
the board's own order, an entry on every square, the world framed clear of the
board, the twenty-two anchored squares standing on what the model draws for
them, the shared selection, and a game played through the board — is checked in
the maṇḍala suite, which builds the real scene.

## Rebuilding what is served

Everything the installed app holds is committed, so a GitHub Pages deploy is
still the files in this tree and nothing else. Seven scripts maintain those
generated assets (most run on Node alone, with `sharp` or Python needed only
when rebuilding raster artwork or the wheel relief):

| run | after |
| --- | --- |
| `node scripts/vendor-three.cjs` | moving to another three.js — change the version and the hashes in the import map in `index.html` first, and the script refuses to vendor anything that does not match them |
| `node scripts/build-fonts.cjs` | changing which cuts of EB Garamond or IBM Plex Mono the page sets |
| `node scripts/build-locale.cjs <dir>` | folding a translator's worksheets into `locales/pl.js` and `locales/pl-texts.js` — it checks the markup, the square numbers and the names against the sources, and reports what it left out |
| `python3 scripts/build-wheel-relief.py` | changing the wheel's reference photographs, or how they are corrected and cut — then `build-sw.cjs` |
| `node scripts/vendor-astronomy-engine.cjs` | moving the calculator to another release of `astronomy-engine` — change the version and hash in the import map first; it refuses anything that does not match, or that is no longer MIT |
| `node scripts/build-mansion-glyphs.cjs` | changing a mansion glyph or the catalogue it is drawn from (needs `sharp`) — then `build-sw.cjs` |
| `node scripts/build-sw.cjs` | **anything the page serves itself**: the page, a module, a painted sheet, an icon, the fonts, the library |

The last one is the one that is easy to forget. `node tests/offline.mjs` fails
if `sw.js` is behind the tree, which is the whole reason it exists.

`Application checks` runs the Node suites, the Chromium offline-upgrade test
and selected browser suites on pull requests and pushes to `main` or `codex/**`.
It checks the committed worker. Before committing a runtime change, run
`npm run build:offline`, then `npm test`.
The lockfile pins development dependencies; the deployed app still uses local
vendored libraries and needs no npm install to run.

The upgrade test uses the actual worker and update-button code in a minimal
non-WebGL page. It checks failed installation, waiting for acceptance, new
assets after reload, retained saves/preferences, pending-die recovery and
offline access to Polish, artwork and lazy sculpture assets. It does not
establish full-app rendering, Safari or physical iPhone behaviour.

The main workflow publishes the tested files only after all checks pass.
To enforce this gate, select **GitHub Actions** as the Pages source and
disable branch publishing. See [deployment and verification](docs/DEPLOYMENT.md)
for the one-time setup and [the prioritized repair plan](docs/RELIABILITY-PLAN.md)
for the broader device testing plan.

To rebuild the icon assets, install Sharp as an additional development dependency
(`npm install --no-save --package-lock=false three@0.184.0 jsdom@26 sharp`) and run
`node scripts/build-icons.cjs`. The artwork itself loads only as app metadata,
not as a scene texture.

## Discovery and realm detail

The Search control stays labelled on phones and focuses the search field when
opened. Search folds Latin diacritics while preserving Tibetan vowel signs;
all 28 White Beryl nakshatras show Sanskrit beside Tibetan and accept common
romanized spellings. The mansion catalogue has its own filter. The audited
28-entry Tibetan order and the separate 27-sector Indian calculation are unchanged.

Billion worlds uses depth shading and golden outlines of the smaller systems
at their actual relative scale. Its million-point layers share 24 KB of position
attributes; inactive levels are disposed after transitions. No full-screen
postprocessing or continuously simulated particles are used. The hells use
bounded instanced flame/ice details, and each hell, the Vajra Hell and the
pretas' ground carries a model of what happens in it (`REALM_MODELS` in
`square-models.js`), its crowd drawn at the figure's plainest level of detail —
about 281k triangles for all eighteen, built one at a time while the browser
is idle after the page is up, and at once on entering the game or opening a
hell's entry; the four formless outlines are larger and
transparent. The Monastic character background adds a monk and a nun without
changing existing saved character IDs. Artwork prompt: `MONASTIC-ART-PROMPT.md`.

`node tests/discovery-realms.mjs` checks all 28 names, the catalogue filter,
atlas cells and geometry limits. `tests/browser-discovery-realms.mjs` checks
search, About links, character selection and rendered realms at desktop and
phone sizes. Browser scripts take `WORLDSYSTEM_URL` and `WORLDSYSTEM_PLAYWRIGHT`.
