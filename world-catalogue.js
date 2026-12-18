import { WORLD_ORDERS } from './presentation-tours.js';
import { OFFERING_ART } from './mandala-offerings.js';
import { SQUARES as RB_SQUARES, SPECIAL as RB_SPECIAL, START as RB_START, FACES as DIE_FACES, BY_N as RB_BY_N, VARIANTS as RB_VARIANTS, realmOf as rbRealmOf, tibetanOf as rbTibetan } from './rebirth-board.js';
import { SQUARE_NOTES, SQUARE_FULL } from './rebirth-notes.js';
import { squareThrowFacts } from './game-session.js';
import { WHEEL_ENTRIES, WHEEL_TREE } from './wheel-notes.js';
import { MANSIONS, evidenceLine } from './lunar-mansions.js';
import { associations as mansionRows, readingNotes as mansionNotes } from './mansion-ui.js';

/* ════════════════════════════════════════════════════════════════════════
   THE INDEX — one entry per element: names, figures, lifespan, context.
   Figures follow Abhidharmakośa III unless marked otherwise.
   ════════════════════════════════════════════════════════════════════════ */
const AK = 'Abhidharmakośa III.45–74, with the bhāṣya';
const AKL = 'Abhidharmakośa III.75–85 (heights and lifespans)';
const MW = 'Kongtrul, Myriad Worlds; Chim Jampaiyang, Ornament of Abhidharma';

const E = {};
const def = (id, o) => { E[id] = { id, ...o }; };

/* — notes ————————————————————————————————————————————————————— */
def('about', {
  t: 'About this model', meta: 'What this is, and how to read it', k: 'start here',
  f: [['After', 'Abhidharmakośa III; Myriad Worlds'],
      ['Base scale', '1 metre : 400,000 yojanas; schematic adaptations'],
      ['Index', 'Explanatory entries with search']],
  b: ['Mount Meru, the seven golden ranges, the four continents, the heavens, formless absorptions, and other realms of existence, after Vasubandhu\'s <i>Abhidharmakośa</i> III and Jamgön Kongtrul\'s <i>Myriad Worlds</i>.',
      'A visual study aid for practitioners learning and visualizing mandala offerings, and for anyone studying Buddhist cosmology.',
      'Every part of the model is a click away from its entry: its name in Sanskrit and Tibetan, its measure, and what the texts say stands there. The index lists all of them, and takes a filter. <b>Mandala view</b> lays the world out heap by heap in the order the thirty-seven-point offering names it. <b>Motion</b> sets the sun and moon on their circuit and lets the view turn. The light follows the sun around Meru, or the moon in night mode, from a higher angle chosen for visibility. The small compass rose turns with the view; in the mandala view the four directions are lettered in English and Tibetan at the edge of the plate.',
      'The <b>Wheel</b> view is the wheel of life, the bhavacakra, as a painted relief: the three poisons at the hub, the paths of karma, the six realms, the twelve links on the rim, and Yama holding the whole of it. Every part of it is an entry. It can be brought close and turned a little on its wall, but not around.',
      "Six modes share one model: Explorer visits worlds and realms; Mandala follows the 37 offerings; Game follows paths of rebirth; Wheel studies the cycle of life; Billion worlds moves through the thousandfold systems; Astrology opens the lunar-mansion layer and the Jyotiṣa calculator.",
      "Choose Start a guided tour from About this model, Options or Help. Each mode has a tour; Astrology tours the 28 Tibetan catalogue entries. After the first complete download, the model, tours and calculator work offline. An update notice offers a reload when a new version is ready.",
      "<b>Astrology.</b> Open Astrology in the mode menu (J), or the calculator in Options. The White Beryl layer, index and tour contain 28 Tibetan lunar mansions, with one Abhijit entry. The Indian Jyotiṣa calculator uses 27 equal sidereal sectors and Lahiri ayanamsa. These are separate systems: Show in world passes only a catalogue ID. The sprites and their ring are illustrative, not astronomical positions.",
      "For a birth or another moment, enter the Gregorian date, local clock time, place coordinates and time zone or explicit UTC offset. Repeated local times require an earlier/later choice; nonexistent local times are refused. Inputs are processed in this browser and are not stored or sent anywhere.",
      "The calculator uses astronomy-engine 2.1.19 (MIT). Lahiri follows the published definition of 23°15′00.658″ on 21 March 1956, carried forward by precession; Spica is not the primary definition. Frozen Swiss Ephemeris output fixtures are used only for regression tests. See <a href=\"docs/NAKSHATRA-ENGINE.md\" target=\"_blank\" rel=\"noopener\">the engine method and verification</a>.",
      "The White Beryl interpretation presents chapter 33 readings for all 28 mansions, with electional summaries, natal descriptions, traditional ritual context and Tibetan source passages. Weekday combinations use the four-element rules and selected named lists, with different traditions kept separate. The Indian calculation supplies a catalogue cross-reference, not a Tibetan calendar date. Source uncertainties are identified; these historical readings are study material. Interface labels and guidance follow the selected language; reading texts remain in English.",
      'Each continent takes its colour and shape from the face of Meru it stands opposite, and is flanked by two subcontinents of the same shape and half the size.',
      'The model uses schematic changes of scale, shape, placement, and lighting to make its features readable. <b>The scale of this drawing</b> describes the principal adaptations.',
      'The model is the work of <b>Andrzej R. Rybszleger</b>, built from the sources named below.',
      '<a href="mailto:translation@arybszleger.com">translation@arybszleger.com</a> · <a href="https://arybszleger.com" target="_blank" rel="noopener noreferrer">arybszleger.com</a> — more interactive apps and texts available.'],
  rel: ['about_scale', 'meru_core', 'about_mandala', 'wl_wheel'],
  src: 'Vasubandhu, <i>Abhidharmakośa</i> &amp; <i>bhāṣya</i> III.45–102 (La Vallée Poussin / Pruden); Chim Jampaiyang, <i>Ornament of Abhidharma</i>; Jamgön Kongtrul, <i>Myriad Worlds</i>; Mipham, <i>Gateway to Knowledge</i> II. '
     + 'Board, names and move graph: Tatz and Kent, <i>Rebirth: The Tibetan Game of Liberation</i> (1977), reconstructed from the printed chart, the square entries and the reverse index and cross-checked cell by cell. The write-ups on the 104 squares are a revised English edition of the square texts. '
     + 'The model, and the write-ups with it, are by <b>Andrzej R. Rybszleger</b>.'
});
def('about_scale', {
  t: 'The scale of this drawing', meta: 'Scale, shape, placement and lighting', k: '1m : 400,000',
  f: [['Base scale', '1 metre : 400,000 yojanas'],
      ['Core heights', '×3.4 against radial distance above the water'],
      ['Heavens', 'schematic spacing with gaps between groups']],
  b: ['The drawing starts from one metre to 400,000 yojanas and makes several deliberate adaptations for legibility. The dimensions in the entries describe the sources; they cannot all be measured from the displayed model. The principal adaptations are:',
      '<b>Meru and the surrounding world.</b> Core heights above the water are multiplied by 3.4. Meru is tapered, with a wider base; the Kośa describes a constant square section. The ranges are drawn as circular ridges. The outer salt ocean is about half its stated width, and the twelve landmasses are enlarged fortyfold. Smaller ranges and their intervening seas are widened to at least 9,000 yojanas; range heights have a minimum of 3,400 before vertical exaggeration. The iron wall and small details are also enlarged for visibility.',
      '<b>Below the ground.</b> The foundation layers are compressed and narrowed. The hot hells and the preta realm are displayed below the disc so they can be seen; the cold hells are offset to one side. These display positions are schematic.',
      '<b>Above the summit.</b> Most of the heavens are drawn the way the painted cosmologies draw them — a palace with a gilt roof, standing on a bank of cloud up to Anabhraka, "the cloudless", and on an open ledge from there to Akaniṣṭha. Four are not: Tuṣita, Nirmāṇa-rati, Paranirmita-Vaśavartin and the first heaven of form carry the field the board of liberation paints for them instead, since the board draws each of those as a thing of its own rather than as one more palace. Vaijayanta, on the summit below them, follows the same board\'s field for the Heaven of the Thirty-three. Each level is wider than the one below, following the texts, but the widening is illustrative rather than measured. Regular steps between heavens suggest the doubling of textual heights, with extra gaps between groups; this roughly logarithmic arrangement does not share the scale of Meru. The formless absorptions are represented by open meshes as a study aid; they have no physical location or dimensions.',
      '<b>Sun, moon and light.</b> The textual discs are represented by strongly enlarged spheres, each with a mottled painted face inside a gold rim and a corona of fine rays, after the offering cards this project already serves. The light follows the sun around Meru, or the moon in night mode, from a higher angle chosen to keep the world visible. The changing shadows are illustrative.',
      '<b>The offering diagram.</b> Numbered marks for heaps 18–37 occupy rings outside the iron wall. These are offering positions; the sun and moon also appear within the cosmological model. The diagram\'s spacing and the small treasure emblems are chosen for readability.'],
  src: 'The model'
});
def('about_yojana', {
  t: 'The yojana', tib: 'dpag tshad', meta: 'The unit of the receptacle world',
  f: [['Chain', '8 barley grains = 1 finger-width'], ['', '24 fingers = 1 cubit · 4 cubits = 1 bow'],
      ['', '500 bows = 1 krośa · 8 krośa = 1 yojana'], ['Modern estimate', 'roughly 7–8 km, unfixed']],
  b: ['Vasubandhu builds the yojana from the atom upward: seven atoms make a fine mote, seven of those a metal-mote, and so on through water-mote, hare-hair, sheep-hair, cow-hair, dust in a sunbeam, louse-egg, louse, barley grain, to the finger-width. The chain is what makes the cosmology commensurable — the same measure runs from a mote of dust to the eighty thousand yojanas of Meru.',
      'The Kośa\'s yojana is eight krośa, twice the four-krośa yojana of the Indian civil tradition. No conversion to modern units is given, and translators differ; the figures in this model are best read as proportions.'],
  src: 'Abhidharmakośa III.85–88'
});
def('about_time', {
  t: 'Kalpas', tib: 'bskal pa', meta: 'The measures of time in this model',
  f: [['Intermediate kalpa', 'antarakalpa · one eightieth of a great kalpa'],
      ['Great kalpa', '80 intermediate kalpas'],
      ['Its four phases', 'formation, duration, destruction and emptiness · 20 each']],
  b: ['It takes one intermediate kalpa for a world to form and nineteen for its inhabitants to arrive. At the other end of its life the order reverses. The inhabitants leave over nineteen intermediate kalpas and the world itself disappears in one.',
      'Between these two phases the world endures for twenty intermediate kalpas. In Jambudvīpa the length of a human life marks their passage. In the first interval it falls from an immeasurable span to ten years. In each of the next eighteen it rises to 80,000 years and falls to ten. In the last it only rises, reaching 80,000 years. All twenty intervals are equally long.',
      'After the world disappears, twenty more intermediate kalpas pass before the first winds of a new world stir. This interval of emptiness completes the great kalpa.',
      'The lifespan of a god in the form realm is given in kalpas. From Parīttābha upwards the unit is a great kalpa. In the heavens of the first dhyāna it means half as much. Thus Mahābrahmā lives for 1½ kalpas, or 60 intermediate kalpas.'],
  rel: ['about_destruction', 'continent_jambudvipa', 'heaven_mahabrahma', 'heaven_parittabha'],
  src: 'Abhidharmakośa III.78, 81, 89–93 and commentary'
});

/* — Meru ——————————————————————————————————————————————————————— */
def('meru_core', {
  t: 'Mount Meru', tib: 'ri rab lhun po', en: 'the king of mountains', k: '80,000 up',
  meta: 'The axis of the world',
  f: [['Section', 'square, 80,000 yojanas a side'],
      ['Above water', '80,000 yojanas'], ['Below water', '80,000 yojanas'],
      ['Substance', 'four precious faces on a golden mass'],
      ['Ringed by', 'seven golden ranges, seven fresh seas'],
      ['Circled by', 'sun and moon, at the height of the fourth terrace'],
      ['Held by', 'yakṣas on the terraces; gods above'],
      ['Distance to the rim', '600,125 yojanas from its centre']],
  b: ['Meru stands at the centre of the golden ground, sunk 80,000 yojanas into the water and rising 80,000 above it — so that half the mountain is submerged and its summit is as far above the sea as its foot is below. The Kośa gives it as square in section and constant in width, 80,000 a side from base to top; it is drawn tapered here so that it reads as a mountain.',
      'Everything else in the system is placed by reference to it. The seven ranges enclose it like curtains, the four continents float in the salt sea beyond them, the sun and moon circle its flank, and the whole vertical series of heavens is measured in doublings of the height of its summit.',
      'The mountain is inhabited from the water line up: three of its four terraces are yakṣa country, the fourth is the first heaven, the summit is the second, and in the Tibetan accounts the submerged base belongs to the asuras. It is the only feature of the world system that touches every kind of being at once.'],
  rel: ['meru_face_south', 'meru_terrace_4', 'meru_summit_platform', 'range_yugandhara', 'asuras'],
  src: AK
});
def('meru_face_south', {
  t: 'The southern face', tib: 'bai ḍūrya', en: 'lapis lazuli · blue', k: 'blue',
  meta: 'Facing Jambudvīpa',
  f: [['Substance', 'lapis lazuli (vaiḍūrya)'], ['Continent opposite', 'Jambudvīpa, trapezoidal, blue']],
  b: ['Each of Meru\'s four sides is a different precious substance, and each gives its colour to the continent, the water and the sky on that side of the world. The blue of our sky is the lapis of the southern face reflected — the standard explanation, in the Kośa\'s commentaries, for why the daytime sky over Jambudvīpa is blue.',
      'Accounts of the four substances differ. Kongtrul and the Tibetan iconographic tradition give crystal east, lapis south, ruby west, emerald north, as drawn here; other readings of the Kośa give silver east and gold north.'],
  src: MW
});
def('meru_face_east', {
  t: 'The eastern face', tib: 'shel', en: 'crystal · white', k: 'white',
  meta: 'Facing Pūrvavideha',
  f: [['Substance', 'crystal'], ['Continent opposite', 'Pūrvavideha, semicircular, white']],
  b: 'Pūrvavideha lies opposite this face and takes its whiteness from it, as do the sea and the sky on that side. Some readings of the Kośa make the eastern face silver rather than crystal.',
  src: MW
});
def('meru_face_west', {
  t: 'The western face', tib: 'padma rā ga', en: 'ruby · red', k: 'red',
  meta: 'Facing Aparagodānīya',
  f: [['Substance', 'ruby'], ['Continent opposite', 'Aparagodānīya, round, red']],
  b: 'The red face. Aparagodānīya lies opposite and is red, and the ruby light is said to redden its waters.',
  src: MW
});
def('meru_face_north', {
  t: 'The northern face', tib: 'mar gad', en: 'emerald · green', k: 'green',
  meta: 'Facing Uttarakuru',
  f: [['Substance', 'emerald'], ['Continent opposite', 'Uttarakuru, square, green']],
  b: 'The green face, opposite square Uttarakuru. In some accounts of the Kośa this face is gold, which would make the northern continent and its sky yellow.',
  src: MW
});
def('meru_terrace_1', {
  t: 'The first terrace', en: 'the Karoṭapāṇi yakṣas', k: '10,000 up',
  meta: 'Lowest of the four terraces',
  f: [['Height', '10,000 yojanas above the water'], ['Projects', '16,000 yojanas from the flank'],
      ['Held by', 'Karoṭapāṇi yakṣas — "bowl-in-hand"']],
  b: 'Four terraces ring Meru at intervals of 10,000 yojanas, each projecting half as far as the one below: 16,000, then 8,000, 4,000 and 2,000. The lowest and widest is held by the Karoṭapāṇi yakṣas, attendants of Vaiśravaṇa, who take their name from the vessels they carry.',
  src: AK
});
def('meru_terrace_2', {
  t: 'The second terrace', en: 'the Mālādhāra yakṣas', k: '20,000 up',
  meta: 'Second of the four terraces',
  f: [['Height', '20,000 yojanas above the water'], ['Projects', '8,000 yojanas from the flank'],
      ['Held by', 'Mālādhāra yakṣas — "garland-bearing"']],
  b: 'The garland-bearing yakṣas hold the second terrace. The three lower terraces are all yakṣa country, retinue of the Great King of the north; only the fourth is a heaven in its own right.',
  src: AK
});
def('meru_terrace_3', {
  t: 'The third terrace', en: 'the Sadāmada yakṣas', k: '30,000 up',
  meta: 'Third of the four terraces',
  f: [['Height', '30,000 yojanas above the water'], ['Projects', '4,000 yojanas from the flank'],
      ['Held by', 'Sadāmada yakṣas — "ever-drunk"']],
  b: 'The ever-intoxicated yakṣas hold the third terrace, immediately below the heaven of the Four Great Kings.',
  src: AK
});
def('meru_terrace_4', {
  t: 'Cāturmahārājika', tib: 'rgyal chen bzhi\'i ris', en: 'the heaven of the Four Great Kings',
  k: '9 million yrs', meta: 'First desire heaven · Meru\'s fourth terrace',
  f: [['Height', '40,000 yojanas above the water'], ['Projects', '2,000 yojanas from the flank'],
      ['Day and night', '50 human years to one day'],
      ['Lifespan', '500 of its own years — 9,000,000 human years'],
      ['Body', 'a quarter krośa in height'],
      ['Union', 'as human beings do'],
      ['Birth', 'apparitional — a god appears as a child of five years'],
      ['Cause of birth', 'generosity and moral discipline'],
      ['Also counted here', 'the sun, the moon, and the stars, as dwellings of these gods'],
      ['Held by', 'the Four Great Kings, their yakṣas, gandharvas, nāgas and kumbhāṇḍas']],
  b: ['The lowest of the six desire heavens, and the only one that stands on the mountain rather than above it. Its gods are the most numerous of all gods, and the sun and moon are counted among their dwellings.',
      'From here upward the reckoning of time changes at each level: fifty human years pass in a day here, and the gods live five hundred of their own years — nine million of ours. Each heaven above doubles both the length of the day and the number of years.'],
  src: AKL
});
def('king_virudhaka', {
  t: 'Virūḍhaka', tib: '\'phags skyes po', en: 'the grown one', k: 'south',
  meta: 'Great King of the south · lord of the kumbhāṇḍas',
  f: [['Direction', 'south, over Jambudvīpa'], ['Retinue', 'kumbhāṇḍas'], ['Colour', 'lapis blue']],
  b: 'One of the four kings who hold Meru\'s fourth terrace, each guarding his own quarter and the continent that lies that way. Virūḍhaka guards the south and commands the kumbhāṇḍas; in the iconography he is blue and holds a sword.',
  src: MW
});
def('king_dhritarashtra', {
  t: 'Dhṛtarāṣṭra', tib: 'yul \'khor srung', en: 'he who upholds the realm', k: 'east',
  meta: 'Great King of the east · lord of the gandharvas',
  f: [['Direction', 'east, over Pūrvavideha'], ['Retinue', 'gandharvas'], ['Colour', 'crystal white']],
  b: 'Guardian of the east, lord of the gandharva musicians, shown white and playing a lute.',
  src: MW
});
def('king_virupaksha', {
  t: 'Virūpākṣa', tib: 'mig mi bzang', en: 'he of unlovely eyes', k: 'west',
  meta: 'Great King of the west · lord of the nāgas',
  f: [['Direction', 'west, over Aparagodānīya'], ['Retinue', 'nāgas'], ['Colour', 'ruby red']],
  b: 'Guardian of the west and lord of the nāgas, shown red and holding a stūpa or a serpent.',
  src: MW
});
def('king_vaishravana', {
  t: 'Vaiśravaṇa', tib: 'rnam thos sras', en: 'he who is well heard of', k: 'north',
  meta: 'Great King of the north · lord of the yakṣas',
  f: [['Direction', 'north, over Uttarakuru'], ['Retinue', 'yakṣas — including all three lower terraces'],
      ['Colour', 'emerald green']],
  b: 'Guardian of the north, lord of the yakṣas who hold the three terraces below, and keeper of wealth; he is the most often invoked of the four.',
  src: MW
});
def('meru_summit_platform', {
  t: 'Trāyastriṃśa', tib: 'sum cu rtsa gsum', en: 'the Thirty-Three', k: '36 million yrs',
  meta: 'Second desire heaven · the summit',
  f: [['Height', '80,000 yojanas above the water'], ['Extent', '80,000 yojanas square — the whole summit'],
      ['Day and night', '100 human years to one day'],
      ['Lifespan', '1,000 of its own years — 36,000,000 human years'],
      ['Body', 'half a krośa in height'],
      ['Corner peaks', 'four, held by yakṣa guardians'],
      ['At the centre', 'the city Sudarśana, 2,500 yojanas square'],
      ['Parks', 'Caitraratha, Pāruṣyaka, Miśra and Nandana — one to each side'],
      ['Union', 'as human beings do'],
      ['Reached by', 'rebirth, or by ascending the mountain'],
      ['Ruler', 'Śakra (Indra), with thirty-two companion gods']],
  b: ['Meru\'s flat top is a heaven. Śakra presides here with thirty-two others — the thirty-three of the name — and the gods of this level are the ones who appear most often in the sūtras, since they can be reached from the human world by ascending the mountain rather than by rebirth alone.',
      'At the four corners of the summit stand peaks held by yakṣa guardians; at the centre lies the city Sudarśana. Four parks lie outside the walls — Caitraratha, Pāruṣyaka, Miśra and Nandana — and in one of them stands the Pārijāta tree, whose scent carries for a hundred yojanas.'],
  rel: ['sudarshana_city', 'vaijayanta', 'nandana', 'gods_ways', 'asuras'],
  src: AKL
});
def('sudarshana_city', {
  t: 'Sudarśana', tib: 'lta na sdug', en: 'lovely to look upon', k: '2,500 square',
  meta: 'The city on the summit',
  f: [['Extent', '2,500 yojanas square'], ['Walls', 'gold, 1½ yojanas high in Kongtrul’s account, 2½ in Chim Jampaiyang’s'],
      ['Ground', 'of a hundred and one colours, soft to the foot'],
      ['Hall', 'Sudharmā, where the gods take counsel']],
  b: ['The city at the centre of Meru\'s summit, with a thousand gates and a golden wall. Its ground yields under the foot like cotton and rises again. The assembly hall Sudharmā stands outside it, where Śakra and the thirty-two gods deliberate and where, the commentaries say, the dharma is heard among the gods.',
      'Drawn far above true scale: 2,500 yojanas is a thirty-second part of the summit\'s width. The wall is drawn with its four gates and the four parks are drawn outside it, one to each side, as the Kośa places them.'],
  src: 'Abhidharmakośa III.65–67 · Kongtrul, Myriad Worlds, p. 32 · Chim Jampaiyang, Ornament of Abhidharma I, p. 471'
});
def('vaijayanta', {
  t: 'Vaijayanta', tib: 'rnam par rgyal ba', en: 'the victorious', k: '250 square',
  meta: 'Śakra\'s palace',
  f: [['Extent', '250 yojanas square'], ['Position', 'the centre of Sudarśana']],
  b: 'Śakra\'s own palace, at the middle of the city at the middle of the summit at the middle of the world — the exact centre of the horizontal cosmos. The texts give its splendour rather than its plan, so the building here follows the field the board of liberation paints for the Heaven of the Thirty-three instead: three storeys, an open colonnade under a celadon roof, two cinnabar ones above it, and a gilt finial. The plan is illustrative, not textual.',
  src: AK + '; the field for square 28 on the board of liberation'
});
def('asuras', {
  t: 'The asuras', tib: 'lha ma yin', en: 'not-gods', k: 'Meru\'s base',
  meta: 'Below the water, at the foot of the mountain',
  f: [['Place', 'the depths of the sea about Meru\'s submerged base'],
      ['Lifespan', 'reckoned with the desire gods'], ['Character', 'wealth and power without ease']],
  b: ['The Kośa does not count the asuras as a sixth destiny — it places them among the gods, or the animals, or the pretas, depending on the passage. The Tibetan tradition, following Tsongkhapa among others, gives them a realm of their own at Meru\'s submerged base, from which they make war upward on Trāyastriṃśa and are beaten back.',
      'They are not drawn here: the sources give them no dimensions.'],
  src: MW
});

/* — ranges ————————————————————————————————————————————————————— */
const RANGE_DATA = [
  ['yugandhara', 'Yugandhara', 'gnya\' shing \'dzin', 'yoke-holder', 'First', 40000, 40000, 80000, 40000,
   'The innermost and highest range, its crest 40,000 yojanas above the water — level with Meru\'s fourth terrace, and therefore with the path of the sun and moon.'],
  ['isadhara', 'Īṣādhara', 'gshol mda\' \'dzin', 'plough-shaft holder', 'Second', 20000, 20000, 40000, 20000,
   'Named for the shape of its peaks, likened to the shaft of a plough.'],
  ['khadiraka', 'Khadiraka', 'seng ldeng can', 'acacia-forested', 'Third', 10000, 10000, 20000, 10000,
   'Named for the khadira, the acacia said to grow on it.'],
  ['sudarshana', 'Sudarśana', 'lta na sdug', 'pleasing to behold', 'Fourth', 5000, 5000, 10000, 5000,
   'The name it shares with Śakra\'s city on the summit.'],
  ['ashvakarna', 'Aśvakarṇa', 'rta rna', 'horse\'s ear', 'Fifth', 2500, 2500, 5000, 2500,
   'Its peaks are shaped like a horse\'s ears.'],
  ['vinataka', 'Vinataka', 'rnam \'dud', 'bent down', 'Sixth', 1250, 1250, 2500, 1250,
   'Bowed, or bent in respect.'],
  ['nimindhara', 'Nimindhara', 'mu khyud \'dzin', 'holder of the wheel-rim', 'Seventh', 625, 625, 1250, 0,
   'The outermost range, and the shore of the salt ocean: beyond its foot the fresh water ends and the great sea begins, holding the continents.']
];
RANGE_DATA.forEach(([id, t, tib, en, ord, hh, w, sea, seaOut, b]) => {
  def(`range_${id}`, {
    t, tib, en, k: `${hh.toLocaleString()} high`,
    meta: `${ord} of the seven golden ranges`,
    f: [['Height', `${hh.toLocaleString()} yojanas above the water`],
        ['Width', `${w.toLocaleString()} yojanas — height and width are equal`],
        ['Depth', '80,000 yojanas below the water, like Meru'],
        ['Sea within', `${sea.toLocaleString()} yojanas wide`],
        ['Sea without', seaOut ? `${seaOut.toLocaleString()} yojanas wide` : 'the salt ocean, 322,000 wide'],
        ['Substance', 'gold']],
    b: [b, 'Seven ranges of gold enclose Meru in concentric squares — drawn here as circles, as the Tibetan tradition draws them — each half the height and half the width of the one within, and each separated from it by a sea twice as wide as itself (equal to the width of Meru or the range within). All seven stand 80,000 yojanas deep in the water, as Meru does. The outer four are drawn wider and higher than the figures allow, so that all seven can be seen and picked.'],
    src: AK
  });
});

/* — waters and rim ———————————————————————————————————————————— */
def('seven_inner_seas', {
  t: 'The seven inner seas', tib: 'rol pa\'i mtsho bdun', en: 'the fresh waters', k: 'fresh water',
  meta: 'Between the ranges',
  f: [['Widths', '80,000 · 40,000 · 20,000 · 10,000 · 5,000 · 2,500 · 1,250 yojanas'],
      ['Depth', '80,000 yojanas throughout'],
      ['Eight qualities', 'cool, sweet, light, soft, clear, odourless, kind to the throat, kind to the stomach']],
  b: ['Fresh water fills the seven gaps between Meru and the ranges, each sea twice as wide as the range outside it and each half the width of the one within. The innermost, between Meru and Yugandhara, is the widest at 80,000 yojanas.',
      'All the waters of the system are held in place by the wind and stand 80,000 yojanas deep on the golden floor. The nāgas live in them.'],
  src: AK
});
def('salt_ocean', {
  t: 'The outer ocean', tib: 'rgya mtsho', en: 'the eighth sea · salt water', k: '322,000 wide',
  meta: 'From Nimindhara to the rim',
  f: [['Width', '322,000 yojanas — drawn at half'], ['Depth', '80,000 yojanas'],
      ['Holds', 'the four continents and eight subcontinents'],
      ['Inhabitants', 'fish, nāgas, sea creatures — the animal realm in its greatest numbers']],
  b: ['Beyond the last golden range the fresh water ends and the great salt sea begins, running 322,000 yojanas out to the iron rim. The four continents and their eight subcontinents float in it, one group to each quarter, each opposite the face of Meru whose colour it takes.',
      'The Kośa notes that the animals are most numerous in the sea; the land animals are a remainder.'],
  src: AK
});
def('cakravada_iron_ring', {
  t: 'Cakravāḍa', tib: 'khor yug', en: 'the encircling rim', k: '312½ high',
  meta: 'The iron wall that closes the world',
  f: [['Height', '312½ yojanas above the water'], ['Width', '312½ yojanas'],
      ['Substance', 'iron'], ['Radius from Meru', '600,125 yojanas']],
  b: ['A ring of iron stands at the outer edge of the salt ocean and closes the world system. Its height and width are half those of Nimindhara — exactly, as everything in the series halves. It is drawn taller than the figures allow so that it stays visible at this scale.',
      'Beyond it there is darkness, and then another world system: a thousand of these make a small chiliocosm, a thousand of those a middling one, and a thousand again the trichiliocosm of a buddha\'s reach — a billion world systems, each with its Meru.'],
  src: AK
});

/* — foundation ———————————————————————————————————————————————— */
def('golden_ground', {
  t: 'The golden ground', tib: 'gser gyi sa gzhi', en: 'the earth element', k: '320,000 thick',
  meta: 'The floor of the world',
  f: [['Thickness', '320,000 yojanas'], ['Diameter', '1,203,450 yojanas'],
      ['Substance', 'gold, formed as the surface of the water hardened']],
  b: ['Meru, the ranges, the seas and the continents all stand on a disc of gold 320,000 yojanas thick. It was not made separately: as the world formed, wind churned the water and its upper part set into gold, as cream sets on hot milk. The hells lie inside it, beneath our continent.',
      'The model flattens this disc. In the text its thickness is four times the height of Meru above the water.'],
  src: AK
});
def('water_mandala', {
  t: 'The water maṇḍala', tib: 'chu\'i dkyil \'khor', en: 'the water element', k: '800,000 deep',
  meta: 'Beneath the gold',
  f: [['Depth', '800,000 yojanas — of an original 1,120,000'],
      ['Diameter', '1,203,450 yojanas']],
  b: 'Below the golden ground lies the water that has not turned to gold: of the original 1,120,000 yojanas of depth, the upper 320,000 hardened, leaving 800,000. Drawn compressed and narrowed so that the hells stay in view.',
  src: AK
});
def('wind_mandala', {
  t: 'The wind maṇḍala', tib: 'rlung gi dkyil \'khor', en: 'the wind element', k: '1,600,000 thick',
  meta: 'The lowest support',
  f: [['Thickness', '1,600,000 yojanas'], ['Extent', 'immeasurable'],
      ['Strength', 'a diamond struck against it would shatter']],
  b: ['The world system rests on wind, and the wind rests on nothing but the collective karma of beings. It is the first thing to form when a world arises and the last to go when one is destroyed; the Kośa says a diamond thrown against it would break.',
      'Its circumference is beyond counting — the figure given is only its depth.'],
  src: AK
});

/* — continents ————————————————————————————————————————————————— */
def('continent_jambudvipa', {
  t: 'Jambudvīpa', tib: '\'dzam bu\'i gling', en: 'the rose-apple continent', k: 'ours',
  meta: 'South · trapezoidal · lapis blue',
  f: [['Shape', 'trapezoid — 2,000 yojanas on three sides, 3½ on the southern edge'],
      ['Human lifespan', 'variable, from an immeasurable span down to ten years'],
      ['Human height', 'three and a half to four cubits'],
      ['Treasure', 'the wish-granting tree'],
      ['At its centre', 'the Vajrāsana, the diamond seat'],
      ['Waters', 'Lake Anavatapta and the four great rivers, beyond the northern mountains'],
      ['Modes of birth', 'from the womb chiefly; also egg, moisture, and apparition'],
      ['Distinction', 'the only continent where a buddha appears']],
  b: ['Our continent, narrow at the south like the shoulder of an ox-cart. Its people are shortest-lived and least at ease of the four, and that is held to be its advantage: only here does a buddha take birth, only here is the dharma taught, and only here is the Vajrāsana, the diamond seat, on which every buddha of this world attains awakening.',
      'North of the inhabited land lie nine black mountains, then Himavat, then Gandhamādana, and between them Lake Anavatapta — "unheated" — fifty yojanas square, from which the Gaṅgā, Sindhu, Vakṣu and Sītā flow out to the four directions.',
      'The southern edge is widened here so that the figure reads; truly it is very nearly a point. The outline follows the field the board of liberation paints for Jambudvīpa — a bowed northern edge and two long concave flanks — rather than a ruled quadrilateral, and the two subcontinents take the same outline at half the size.'],
  rel: ['vajrasana', 'anavatapta', 'jambu', 'humans', 'meru_face_south'],
  src: `${AK}; lifespans AK III.78`
});
def('continent_purvavideha', {
  t: 'Pūrvavideha', tib: 'lus \'phags po', en: 'the continent of tall bodies', k: '250 years',
  meta: 'East · semicircular · crystal white',
  f: [['Shape', 'half-moon, straight edge facing Meru — 2,000 yojanas across, the straight side 350'],
      ['Human lifespan', '250 years'], ['Human height', 'twice that of Jambudvīpa'],
      ['Treasure', 'the mountain of jewels']],
  b: 'The eastern continent, shaped like a half-moon with its flat side toward the mountain, and white like the crystal face it faces. Its people live two hundred and fifty years and are taller than ours in proportion. A buddha does not appear here, though the dharma may be carried across.',
  src: `${AK}; lifespans AK III.78`
});
def('continent_aparagodaniya', {
  t: 'Aparagodānīya', tib: 'ba lang spyod', en: 'the continent of cattle-wealth', k: '500 years',
  meta: 'West · round · ruby red',
  f: [['Shape', 'round — 2,500 yojanas across, 7,500 in circumference'],
      ['Human lifespan', '500 years'], ['Treasure', 'the wish-fulfilling cow']],
  b: 'The western continent, round as the sun and red as the ruby face opposite it. Cattle serve there as wealth and currency — hence the name — and its people live five hundred years.',
  src: `${AK}; lifespans AK III.78`
});
def('continent_uttarakuru', {
  t: 'Uttarakuru', tib: 'sgra mi snyan', en: 'unpleasant sound', k: '1,000 years',
  meta: 'North · square · emerald green',
  f: [['Shape', 'square — 2,000 yojanas a side'],
      ['Human lifespan', '1,000 years, fixed and unshortened'],
      ['Treasure', 'the harvest that grows unsown']],
  b: ['The northern continent, square and green. Its thousand-year life is the longest of any human birth, and its people neither plough nor labour. Its Tibetan name — unpleasant sound — comes from the voice heard there seven days before death, announcing the day: the one grief in an otherwise easy life.',
      'The Kośa counts that ease against it. Life is too pleasant on Uttarakuru for its people to turn to the dharma, and no buddha appears there.'],
  src: `${AK}; lifespans AK III.78`
});
def('jambu', {
  t: 'The rose-apple tree', tib: '\'dzam bu\'i shing', en: 'jambu · the tree that names Jambudvīpa', k: 'south',
  meta: 'On the bank of Lake Anavatapta',
  f: [['Place', 'north of the inhabited land, by Lake Anavatapta'],
      ['Fruit', 'the size of a jar, sweet; falls with a sound heard far off']],
  b: 'The jambu tree from which Jambudvīpa takes its name, described beside Lake Anavatapta in the geography of the southern continent. The wish-fulfilling tree offered as heap 15 has its own entry in the mandala section.',
  rel: ['continent_jambudvipa', 'anavatapta', 'treasure_tree'],
  src: MW
});

/* — subcontinents ——————————————————————————————————————————————— */
const SUBS = [
  ['camara', 'Cāmara', 'rnga yab', 'South', 'Held by rākṣasas rather than by human beings. In the Nyingma tradition the Copper-Coloured Mountain, Padmasambhava\'s pure realm, stands on this subcontinent.'],
  ['aparacamara', 'Aparacāmara', 'rnga yab gzhan', 'South', 'The second of the two lands flanking Jambudvīpa; also rākṣasa country.'],
  ['deha', 'Deha', 'lus', 'East', ''],
  ['videha', 'Videha', 'lus \'phags', 'East', ''],
  ['shatha', 'Śāṭhā', 'g.yo ldan', 'West', ''],
  ['uttaramantrina', 'Uttaramantriṇa', 'lam mchog \'gro', 'West', ''],
  ['kurava', 'Kurava', 'sgra mi snyan', 'North', ''],
  ['kaurava', 'Kaurava', 'sgra mi snyan gyi zla', 'North', '']
];
SUBS.forEach(([id, t, tib, dir, b]) => {
  def(`subcontinent_${id}`, {
    t, tib, k: dir.toLowerCase(), meta: `${dir} · subcontinent`,
    f: [['Shape', 'the same as the continent it flanks'], ['Size', 'half the continent\'s'],
        ['Inhabitants', id.includes('camara') ? 'rākṣasas' : 'human beings']],
    b: [b, 'Two subcontinents flank each of the four continents, of the same shape and half the size, so that the salt ocean holds twelve landmasses in all. Only Cāmara and its companion are given non-human inhabitants.'].filter(Boolean),
    src: MW
  });
});

/* — sun and moon ———————————————————————————————————————————————— */
def('sun', {
  t: 'The sun', tib: 'nyi ma', en: 'sūrya', k: '51 across',
  meta: 'Circling at the height of Yugandhara',
  f: [['Diameter', '51 yojanas'], ['Height', '40,000 yojanas above the water'],
      ['Substance', 'fire-crystal'], ['Dwelling of', 'Cāturmahārājika gods'],
      ['Circuit', 'once around Meru in a day'],
      ['Night', 'when Meru stands between the sun and a continent'],
      ['Seasons', 'from its track shifting north and south through the year'],
      ['Moved by', 'wind']],
  rel: ['moon', 'range_yugandhara', 'meru_terrace_4'],
  b: ['A disc of fire-crystal, one yojana wider than the moon, carried around Meru by wind at the height of the first golden range. It is a dwelling of desire-realm gods, not a body of fire only.',
      'Night falls on a continent when Meru stands between it and the sun; the seasons follow the sun\'s track shifting north and south, and the length of shadow at noon is how the Kośa reckons the year.'],
  src: 'Abhidharmakośa III.60–64'
});
def('moon', {
  t: 'The moon', tib: 'zla ba', en: 'candra', k: '50 across',
  meta: 'Circling opposite the sun',
  f: [['Diameter', '50 yojanas'], ['Height', '40,000 yojanas above the water'],
      ['Substance', 'water-crystal'], ['Dwelling of', 'Cāturmahārājika gods'],
      ['Waxing and waning', 'the shadow of its own high part, cast by the sun beside it'],
      ['One yojana', 'narrower than the sun']],
  rel: ['sun', 'meru_terrace_4'],
  b: 'A disc of water-crystal at the same height as the sun. The Kośa explains its waxing and waning as shadow: the sun standing near it throws the shadow of its own high part across its face, and the dark of the moon is that shadow, not an eclipse.',
  src: 'Abhidharmakośa III.60–64'
});

/* — desire heavens above the mountain ——————————————————————————— */
const DESIRE = [
  ['yama', 'Yāma', '\'thab bral', 'free of strife', 160000, 200, 2000, 144, '¾ krośa',
   'The first heaven to stand free in space, clear of Meru\'s summit. Its gods are beyond the reach of the asuras\' war on Trāyastriṃśa — hence the name.'],
  ['tushita', 'Tuṣita', 'dga\' ldan', 'the joyful', 320000, 400, 4000, 576, '1 krośa',
   'Where a bodhisattva waits before his final birth. Śākyamuni came from here, and Maitreya is held to be here now.'],
  ['nirmanarati', 'Nirmāṇarati', '\'phrul dga\'', 'delighting in emanation', 640000, 800, 8000, 2304, '1¼ krośa',
   'Its gods take their pleasure in forms they emanate themselves.'],
  ['paranirmitavashavartin', 'Paranirmitavaśavartin', 'gzhan \'phrul dbang byed',
   'wielding power over others\' emanations', 1280000, 1600, 16000, 9216, '1½ krośa',
   'The highest of the six desire heavens, and Māra\'s seat: the god who came to the Buddha at Bodh Gayā rules here.']
];
const UNION = {
  yama: 'by embrace', tushita: 'by taking one another\'s hands',
  nirmanarati: 'by smiling upon one another', paranirmitavashavartin: 'by a single look'
};
DESIRE.forEach(([id, t, tib, en, height, day, yrs, millions, body, b]) => {
  const human = millions >= 1000
    ? `${(millions / 1000).toLocaleString()} billion human years`
    : `${millions} million human years`;
  def(`heaven_${id}`, {
    t, tib, en, k: human.replace(' human years', ''),
    meta: 'Desire realm · above the summit',
    f: [['Height', `${height.toLocaleString()} yojanas above the water`],
        ['Day and night', `${day.toLocaleString()} human years to one day`],
        ['Lifespan', `${yrs.toLocaleString()} of its own years — ${human}`],
        ['Body', body],
        ['Union', UNION[id]],
        ['Birth', 'apparitional, as a child of five to ten years'],
        ['Cause of birth', 'generosity, discipline, and a mind turned upward'],
        ['Extent', 'as wide as the heaven below is high']],
    rel: ['gods_ways', 'about_time'],
    b: [b, 'Each of the four upper desire heavens stands twice as high above the water as the one below it, and doubles both the length of its day and the number of its years. All are still desire realms: their gods have form, sense pleasure and sexual desire, which the heavens of form above them do not.'],
    src: AKL
  });
});

/* — form heavens ————————————————————————————————————————————————— */
const FORM = [
  ['brahmaparishadya', 'Brahmapāriṣadya', 'tshangs ris', 'Brahmā\'s retinue', '1st', '½ yojana', '½ kalpa',
   'The first of the seventeen heavens of form. From here upward birth comes of meditative absorption rather than desire, and the gods have no sex and take no food.'],
  ['brahmapurohita', 'Brahmapurohita', 'tshangs pa mdun na \'don', 'Brahmā\'s ministers', '1st', '1 yojana', '1 kalpa',
   'Born as companions to Mahābrahmā after he has been alone; because they arise from his wish for company, he takes himself for their maker and they agree.'],
  ['mahabrahma', 'Mahābrahmā', 'tshangs pa chen po', 'great Brahmā', '1st', '1½ yojanas', '1½ kalpas',
   'The first god to appear when a world re-forms, and the last to leave. Seeing no one above him and everyone below arriving after, he concludes that he made the world — the Kośa\'s standing example of a plausible error.'],
  ['parittabha', 'Parīttābha', '\'od chung', 'limited light', '2nd', '2 yojanas', '2 great kalpas',
   'The second dhyāna heavens are distinguished by radiance; this is the least of the three. From this level upward the kalpas counted are great kalpas.'],
  ['apramanabha', 'Apramāṇābha', 'tshad med \'od', 'measureless light', '2nd', '4 yojanas', '4 great kalpas', ''],
  ['abhasvara', 'Ābhāsvara', '\'od gsal', 'streaming radiance', '2nd', '8 yojanas', '8 great kalpas',
   'The highest heaven of the second dhyāna: when a world system burns, everything below the second dhyāna is consumed, while the second dhyāna remains untouched.'],
  ['parittashubha', 'Parīttaśubha', 'dge chung', 'limited virtue', '3rd', '16 yojanas', '16 great kalpas',
   'The third dhyāna heavens are distinguished by virtue, or by the bliss of their absorption.'],
  ['apramanashubha', 'Apramāṇaśubha', 'tshad med dge', 'measureless virtue', '3rd', '32 yojanas', '32 great kalpas', ''],
  ['shubhakritsna', 'Śubhakṛtsna', 'dge rgyas', 'perfect virtue', '3rd', '64 yojanas', '64 great kalpas',
   'The highest heaven of the third dhyāna: when a world system dissolves in water, everything below the third dhyāna is undone, while the third dhyāna remains untouched.'],
  ['anabhraka', 'Anabhraka', 'sprin med', 'cloudless', '4th', '125 yojanas', '125 great kalpas',
   'The fourth dhyāna holds eight levels, more than any other group. Below it the heavens are said to rest on cloud; from here up, on nothing.'],
  ['punyaprasava', 'Puṇyaprasava', 'bsod nams skyes', 'born of merit', '4th', '250 yojanas', '250 great kalpas', ''],
  ['brihatphala', 'Bṛhatphala', '\'bras bu che', 'vast fruit', '4th', '500 yojanas', '500 great kalpas',
   'In the fourth dhyāna, above the reach of cosmic wind: none of the fourth-dhyāna heavens is undone when a world system ends.'],
  ['avriha', 'Avṛha', 'mi che ba', 'not falling away', '4th · pure', '1,000 yojanas', '1,000 great kalpas',
   'First of the five pure abodes, the Śuddhāvāsa, held only by those who will not be born in a lower realm again.'],
  ['atapa', 'Atapa', 'mi gdung ba', 'without torment', '4th · pure', '2,000 yojanas', '2,000 great kalpas', ''],
  ['sudrisha', 'Sudṛśa', 'gya nom snang', 'clear-sighted', '4th · pure', '4,000 yojanas', '4,000 great kalpas', ''],
  ['sudarshana', 'Sudarśana', 'shin tu mthong', 'well-seeing', '4th · pure', '8,000 yojanas', '8,000 great kalpas', ''],
  ['akanishtha', 'Akaniṣṭha', '\'og min', 'none higher', '4th · pure', '16,000 yojanas', '16,000 great kalpas',
   'The summit of form. Nothing above it has shape, extent or place. In the tantras it is named as the abode of Vajradhara, and the seat from which a buddha\'s form body appears.']
];
FORM.forEach(([id, t, tib, en, dh, body, life, b]) => {
  def(`heaven_${id}`, {
    t, tib, en, k: life.replace(' great kalpas', ' gk').replace(' kalpas', ' k').replace(' kalpa', ' k'),
    meta: `Form realm · ${dh} dhyāna`,
    f: [['Lifespan', life], ['Body height', body],
        ['Height above water', 'twice the heaven below'], ['Extent', 'twice the heaven below'],
        ['Birth', 'from the dhyāna of this level, attained in a former life'],
        ['Absent here', 'sex, hunger, sleep, and day or night'],
        ['Sustained by', 'the joy of absorption; the body shines of itself']],
    rel: ['about_time', 'about_destruction'],
    b: [b, 'In the form realm there is no day or night, and lifespan is counted in kalpas — as many kalpas as the body is yojanas tall. Each level stands twice as high above the water as the one beneath it, so that the seventeen reach some 167 billion yojanas.'].filter(Boolean),
    src: AKL
  });
});

/* — formless ————————————————————————————————————————————————————— */
const FORMLESS_DATA = [
  ['akashanantyayatana', 'Ākāśānantyāyatana', 'nam mkha\' mtha\' yas', 'the sphere of infinite space', '20,000',
   'Reached by an absorption in which form is left behind and space alone is attended to.'],
  ['vijnananantyayatana', 'Vijñānānantyāyatana', 'rnam shes mtha\' yas', 'the sphere of infinite consciousness', '40,000',
   'Space is let go and consciousness alone is attended to.'],
  ['akimchanyayatana', 'Ākiṃcanyāyatana', 'ci yang med', 'the sphere of nothing whatever', '60,000',
   'Even consciousness is let go.'],
  ['bhavagra', 'Naivasaṃjñānāsaṃjñāyatana', 'srid rtse', 'neither perception nor non-perception', '80,000',
   'The peak of existence — bhavāgra — and the longest life in saṃsāra. It is still saṃsāra: the absorption ends, and rebirth follows.']
];
FORMLESS_DATA.forEach(([id, t, tib, en, kalpas, b]) => {
  def(`formless_${id}`, {
    t, tib, en, k: `${kalpas} gk`, meta: 'Formless realm · no place',
    f: [['Lifespan', `${kalpas} great kalpas`], ['Extent', 'none — no form, no location'],
        ['Birth', 'by the corresponding absorption'],
        ['Aggregates present', 'four — feeling, perception, formation, consciousness; no form'],
        ['Never destroyed', 'no fire, water or wind reaches here']],
    rel: ['about_time', 'about_destruction'],
    b: [b, 'The four formless absorptions have no place and no dimension; the Kośa says plainly that the formless realm is not a location. Faint, transparent outlines suggest these absorptions only to keep the series complete; they do not depict physical places.'],
    src: AKL
  });
});

/* — hells ————————————————————————————————————————————————————————— */
const HOT = [
  ['sanjiva', 'Sañjīva', 'yang sos', 'reviving', 'Cāturmahārājika', 9, 500, '1.62 trillion',
   'Beings here cut one another down with weapons that appear in their hands, die, and revive to begin again.'],
  ['kalasutra', 'Kālasūtra', 'thig nag', 'black line', 'Trāyastriṃśa', 36, 1000, '12.96 trillion',
   'Bodies are marked out with black lines and cut along them.'],
  ['samghata', 'Saṃghāta', 'bsdus \'joms', 'crushing', 'Yāma', 144, 2000, '103.7 trillion',
   'Iron mountains in the shape of the heads of animals close together.'],
  ['raurava', 'Raurava', 'ngu \'bod', 'howling', 'Tuṣita', 576, 4000, '829.4 trillion',
   'Named for the cries of those inside, who find no shelter that is not itself burning.'],
  ['maharaurava', 'Mahāraurava', 'ngu \'bod chen po', 'great howling', 'Nirmāṇarati', 2304, 8000, '6.64 quadrillion', ''],
  ['tapana', 'Tapana', 'tsha ba', 'heat', 'Paranirmitavaśavartin', 9216, 16000, '53.1 quadrillion',
   'Impalement on iron stakes; the last hell whose length is reckoned by the gods\' years.'],
  ['pratapana', 'Pratāpana', 'rab tu tsha ba', 'intense heat', null, null, null, 'half an intermediate kalpa', ''],
  ['avichi', 'Avīci', 'mnar med', 'without interval', null, null, null, 'one intermediate kalpa',
   'The deepest hell: 20,000 yojanas across and as high, its floor 40,000 yojanas below Jambudvīpa. The name means the suffering has no gap in it — no pause, and no place in the body untouched.']
];
HOT.forEach(([id, t, tib, en, heaven, millions, yrs, total, b], i) => {
  const f = [['Position', i === 7 ? 'floor 40,000 yojanas below Jambudvīpa'
                                  : `${i + 1}${['st', 'nd', 'rd'][i] || 'th'} of the eight, counting down`]];
  if (heaven) {
    f.push(['Day and night', `the whole life of a ${heaven} god — ${millions >= 1000 ? (millions / 1000) + ' billion' : millions + ' million'} human years`]);
    f.push(['Lifespan', `${yrs.toLocaleString()} of its own years — some ${total} human years`]);
  } else {
    f.push(['Lifespan', total]);
  }
  f.push(['Surrounded by', 'four neighbouring hells at each of its four gates']);
  f.push(['Cause of birth', 'the ten non-virtues, and hatred above all']);
  f.push(['Guards', 'the servants of Yama, and the weapons that arise of themselves']);
  def(`hell_${id}`, {
    t, tib, en, k: heaven ? total.split(' ')[0] + ' ' + total.split(' ')[1][0] + 'yr' : (i === 7 ? '1 antarakalpa' : '½ antarakalpa'),
    meta: `Hot hell · ${8 - i} from the bottom`,
    f,
    b: [b, 'Eight hot hells are stacked inside the golden ground beneath Jambudvīpa, each deeper, hotter and longer-lasting than the one above. For the first six the Kośa fixes the length of life by the desire heavens: one day and night in the hell equals the whole lifespan of the corresponding god, and the being lives as many of those years as the god lived of his own.'].filter(Boolean),
    src: 'Abhidharmakośa III.58–59, 82–83'
  });
});
/* The Vajra Hell is not among the Kośa's eight; the tantras name it as the
   destination of whoever breaks the vajra commitments, below Avīci, and the
   board of rebirth makes it its first square. */
def('hell_vajra', {
  t: 'The Vajra Hell', tib: 'rdo rje dmyal ba', en: 'the hell of the broken commitment', k: 'beneath Avīci',
  meta: 'Beneath Avīci · the lowest of all',
  f: [['Position', 'below Avīci, the lowest of all the hells'],
      ['Cause of birth', 'breaking the commitments (samaya) of the Vajrayāna, above all towards the vajra master'],
      ['Not in', 'the Abhidharmakośa, whose hells end with Avīci']],
  rel: ['hell_avichi', 'rebirth_sq_1'],
  b: ['The tantras warn that whoever breaks the vajra commitments — above all, with the master who gave the empowerment — falls lower than Avīci, into a hell named for the vajra itself. The Abhidharmakośa knows nothing of it: its hells end with Avīci. It belongs to the Vajrayāna, and the board of rebirth makes it the first of its squares, the floor beneath every other destination.',
      'It is drawn here beneath Avīci, as the board orders it. The vajra that stands for the indestructible nature of mind stands here as the walls of the prison: the commitment, once broken, is what holds the one who broke it.'],
  src: 'Vajrayāna commitment literature; the board of rebirth, square 1'
});
def('naraka_shaft', {
  t: 'The neighbouring hells', tib: 'nye \'khor ba', en: 'utsada · the four gates', k: 'four gates',
  meta: 'At the gates of every hot hell',
  f: [['Kukūla', 'the pit of embers, knee-deep'],
      ['Kuṇapa', 'the swamp of corpses, with iron-beaked worms'],
      ['Kṣuramārga', 'the razor road, the sword-leaf forest, the iron-thorn tree'],
      ['Vaitaraṇī', 'the river of boiling water and ash']],
  b: ['Each of the eight hot hells has four gates, and at each gate a further place of suffering. Beings who escape the hell proper pass through these in turn: the ember pit, the corpse swamp, the road of blades and the boiling river.',
      'The shaft drawn here stands for the descent. The hells are inside the golden ground below our continent; they are hung beneath the disc only so that they can be seen.'],
  src: 'Abhidharmakośa III.59'
});
const COLD_DATA = [
  ['arbuda', 'Arbuda', 'chu bur can', 'blistering', 'The cold raises blisters over the whole body.'],
  ['nirarbuda', 'Nirarbuda', 'chu bur rdol', 'bursting blisters', ''],
  ['atata', 'Aṭaṭa', 'so tham tham pa', 'chattering', 'Named for the sound the teeth make.'],
  ['hahava', 'Hahava', 'a chu zer ba', 'the cry hahava', ''],
  ['huhuva', 'Huhuva', 'kyi hud zer ba', 'the groan huhuva', ''],
  ['utpala', 'Utpala', 'utpala ltar gas pa', 'split like a blue lotus', 'The skin splits into petals; the flowers name the colour of the flesh beneath.'],
  ['padma', 'Padma', 'padma ltar gas pa', 'split like a lotus', ''],
  ['mahapadma', 'Mahāpadma', 'padma chen po ltar gas pa', 'split like a great lotus',
   'The deepest of the cold hells; the flesh is said to split to the bone.']
];
COLD_DATA.forEach(([id, t, tib, en, b], i) => {
  def(`cold_${id}`, {
    t, tib, en, k: i === 0 ? 'a sesame count' : `20× the last`,
    meta: `Cold hell · ${i + 1} of eight`,
    f: [['Position', 'beside the hot hells, in the golden ground'],
        ['Cause of birth', 'the ten non-virtues'],
        ['Suffering', 'cold alone, without fire or weapon'],
        ['Lifespan', i === 0
          ? 'the time to empty a barrel of eighty Magadhan bushels of sesame, one seed removed each hundred years'
          : `twenty times the hell above it — ${i} such multiples beyond Arbuda`]],
    b: [b, 'The eight cold hells lie alongside the hot ones. The Kośa lists them without dimensions; the reckoning of their lifespans by the sesame count comes from the Lokaprajñapti and is repeated by Kongtrul. They are drawn to one side here, and at no fixed depth.'].filter(Boolean),
    src: `Abhidharmakośa III.59; ${MW}`
  });
});
def('preta_realm', {
  t: 'The pretas', tib: 'yi dwags', en: 'the hungry ghosts', k: '15,000 years',
  meta: '500 yojanas below Jambudvīpa',
  f: [['Place', '500 yojanas below our continent — the city of Yama'],
      ['Day and night', 'one human month to one day'],
      ['Lifespan', '500 of their own years — 15,000 human years'],
      ['Suffering', 'hunger and thirst; food and drink turn to fire or filth'],
      ['Cause of birth', 'miserliness and greed'],
      ['Kinds', 'obstructed outwardly, obstructed inwardly, or obstructed in both — the commentarial division'],
      ['Extent', 'not given; the city of Yama is placed at the centre']],
  rel: ['hell_sanjiva', 'animals', 'humans'],
  b: ['Below the surface of Jambudvīpa and above the hells lies the preta realm, whose capital is Yama\'s city. Some pretas live scattered among human beings, unseen; those are said to suffer least.',
      'Their bodies are enormous and their throats narrow; what they swallow burns. The Kośa gives their life as five hundred years reckoned in months — fifteen thousand of ours.'],
  src: AKL
});
def('animals', {
  t: 'The animals', tib: 'dud \'gro', en: 'tiryagyoni · those who go crosswise', k: 'unfixed',
  meta: 'The seas above all, then the land and air',
  f: [['Place', 'the great ocean chiefly; then the continents and the sky'],
      ['Lifespan', 'unfixed — the longest given as one intermediate kalpa'],
      ['Numbers', 'the greatest of any destiny']],
  b: 'The Kośa places the animal realm first of all in the ocean, and only then on land and in the air. Their span is not fixed as the gods\' and hell-beings\' are; the great nāgas are said to reach an intermediate kalpa, and the smallest creatures a day.',
  src: AKL
});
def('humans', {
  t: 'Human birth', tib: 'mi', en: 'the four continents', k: 'four kinds',
  meta: 'Lifespans by continent',
  f: [['Jambudvīpa', 'unfixed — countless years to ten'],
      ['Pūrvavideha', '250 years'], ['Aparagodānīya', '500 years'],
      ['Uttarakuru', '1,000 years'],
      ['Modes of birth', 'womb-born chiefly; also egg-born, moisture-born, and apparitional']],
  b: ['Only in Jambudvīpa does the human lifespan change. At the beginning of a kalpa it is beyond counting; it falls by stages to ten years, and rises again — and a buddha appears only while it is falling, and only between a hundred thousand years and a hundred.',
      'The Kośa notes that the human realm of the other three continents is more comfortable and longer-lived, and for that reason less useful: the dharma is heard where life is short.'],
  src: 'Abhidharmakośa III.75–78'
});

def('about_destruction', {
  t: 'The Life and Death of a Universe', en: 'How a world ends and another begins', meta: 'The four phases of a great kalpa', k: '1 great kalpa',
  f: [['Formation · 1–20', 'the world takes shape, then beings take birth in it'],
      ['Duration · 21–40', 'human lifespans rise and fall in Jambudvīpa'],
      ['Destruction · 41–60', 'the realms empty, then fire, water or wind destroys them'],
      ['Emptiness · 61–80', 'space remains where the world stood']],
  b: ['A faint wind stirs in space, set in motion by the collective karma of beings. The celestial dwellings appear, from Brahmā’s palace down to the heaven of Yāma. Below them the winds gather into a disc strong enough to hold the rain. As the wind churns the water, gold forms on its surface like cream on milk. On this ground rise Meru, the seven mountain ranges and the continents.',
      'The palaces stand empty at first. After a world has burned, a being who dies in Ābhāsvara takes birth in Brahmā’s palace. Others follow, filling the realms from the highest vacant heaven downwards.',
      'The first humans fly through the air, live on joy and shine by their own light. Then one of them smells the essence of the earth and tastes it. It is as sweet as honey. The others taste it too. Their bodies grow heavy and their light fades. In the darkness the sun and moon appear.',
      'The first birth in the hells marks the end of formation. For twenty intermediate kalpas the world endures. On our continent a human life, once too long to measure, dwindles to ten years. Eighteen times it lengthens to 80,000 years and falls back to ten. One last rise brings it to 80,000 again.',
      'Destruction begins when births in the hells cease. The hells empty first. Animals, pretas, humans and finally the gods of the affected heavens take birth elsewhere.',
      'In a cycle that ends in fire, seven suns appear in succession. By the time the second sun rises, there is no one left here to see it. The rivers dry up, then Lake Anavatapta, then the ocean. Meru goes up in smoke and flames. Fire consumes everything below the second dhyāna. In other cycles water floods everything below the third dhyāna, or wind scatters everything below the fourth. The fourth dhyāna and the formless absorptions are beyond the reach of all three.',
      'The Kośa groups 64 great kalpas into eight sets of eight. In each set seven worlds burn. Water destroys the eighth world in the first seven sets, wind in the last. That makes 56 destructions by fire, seven by water and one by wind. Each time, twenty intermediate kalpas pass with empty space where the world stood. Then the winds stir again.'],
  rel: ['about_time', 'wind_mandala', 'water_mandala', 'golden_ground', 'heaven_abhasvara', 'heaven_shubhakritsna', 'heaven_anabhraka'],
  src: 'Abhidharmakośa III.45–50, 90–93, 97–102 and commentary · Seven Suns, AN 7.66'
});
def('about_thousandfold', {
  t: 'A thousand worlds', meta: 'What lies beyond the iron rim', k: '10⁹ systems',
  f: [['One system', 'a Meru, four continents, the heavens and the hells — all drawn here'],
      ['1,000 of them', 'a small chiliocosm'],
      ['1,000 of those', 'a middling chiliocosm'],
      ['1,000 again', 'the great trichiliocosm — a thousand million systems'],
      ['Its reach', 'the field of a single buddha'],
      ['Between them', 'darkness, and the wind that carries them']],
  b: ['This drawing is one world system of a thousand million. They are arranged in three powers of a thousand, and the largest of those — the trichiliocosm — is the field within which one buddha teaches. Each system in it has its own Meru, its own four continents, its own sun and moon, and its own eight hells.',
      'The formless realm is not counted in the multiplication, having no place; and the highest heavens of form are shared rather than repeated, which is why the pure abodes are not destroyed when a single system burns.',
      '<b>Zoom out</b> to see the three orders drawn: a thousand of this world in a cube ten to a side, then a thousand of those, then a thousand again. The cube is the drawing\'s own device for making a thousand countable; the texts give the number and say nothing of the shape.'],
  rel: ['worlds_one', 'worlds_small', 'worlds_middling', 'worlds_great', 'cakravada_iron_ring', 'about_destruction'],
  src: 'Abhidharmakośa III.73–74'
});
/* — the three orders of a thousand, one stop each when the view zooms out — */
def('worlds_one', {
  t: 'One world system', tib: 'gling bzhi pa\'i \'jig rten gyi khams', en: 'a four-continent world', k: '1',
  meta: 'The unit the texts count in',
  f: [['Meru', 'one, with its four faces and its four terraces'],
      ['Continents', 'four, with their eight companions'],
      ['Sun and moon', 'one of each, circling at the height of Yugandhara'],
      ['Heavens of its own', 'the six of desire, and the Brahmā world of the first dhyāna'],
      ['Hells', 'the eight hot hells beneath Jambudvīpa, and the eight cold ones'],
      ['Beyond the rim', 'darkness, and then the next']],
  b: ['This is the whole of what the drawing draws, and the unit the texts count in: a single four-continent world with its Meru, its sun and moon, its six desire heavens and the Brahmā world above them. The Kośa lists exactly these when it says what is multiplied by a thousand. The higher heavens of form stand over more than one such world; the drawing keeps them in view above this one for reference.',
      'Past the iron rim there is darkness, and then another world of the same design, resting on its own wind. Zoom out to see a thousand of them.'],
  rel: ['about_thousandfold', 'worlds_small', 'cakravada_iron_ring', 'wind_mandala'],
  src: 'Abhidharmakośa III.73'
});
def('worlds_small', {
  t: 'A small chiliocosm', tib: 'stong spyi phud kyi \'jig rten gyi khams', en: 'sāhasra-cūḍika-lokadhātu · the first thousand', k: '10³',
  meta: '1,000 world systems — ten to a side',
  f: [['Count', 'a thousand four-continent worlds'],
      ['Each with', 'its own Meru, sun and moon, desire heavens and Brahmā world'],
      ['Over all of them', 'one second dhyāna — the heavens of Ābhāsvara'],
      ['In this drawing', 'a cube of ten by ten by ten: the drawing\'s own arrangement'],
      ['Also called', 'the thousandfold world; the first-order thousand']],
  b: ['A thousand four-continent worlds, with a thousand Merus and a thousand suns and moons, make the first order of a thousand. The Kośa calls it the small chiliocosm — the <i>cūḍika</i>, "topknot" thousand, a name the Tibetan keeps as <i>stong spyi phud</i>. Each world in it has its own Brahmā heaven, and over all thousand together stands a single second dhyāna. The texts give the count and not the arrangement; this drawing sets them ten to a side, so that a thousand can be seen for what it is, with darkness and the wind between them.',
      'The world you were looking at is one of the thousand, and not the middle one: ten to a side has no middle, and no world system is the centre.'],
  rel: ['worlds_one', 'worlds_middling', 'heaven_abhasvara', 'about_thousandfold'],
  src: 'Abhidharmakośa III.73–74; Kongtrul, Myriad Worlds'
});
def('worlds_middling', {
  t: 'A middling chiliocosm', tib: 'stong gnyis pa bar ma\'i \'jig rten gyi khams', en: 'dvisāhasra-madhyama-lokadhātu · the second thousand', k: '10⁶',
  meta: '1,000,000 world systems — a thousand small chiliocosms',
  f: [['Count', 'a thousand small chiliocosms: a million worlds'],
      ['Over all of them', 'one third dhyāna — the heavens of Śubhakṛtsna'],
      ['In this drawing', 'a cube of a thousand cubes'],
      ['Also called', 'the second-order thousand; the middle thousand']],
  b: ['A thousand of the small chiliocosms make the second order: a thousand thousand four-continent worlds. The Tibetan name says the arithmetic — <i>stong gnyis pa bar ma</i>, the second thousand, the middling one. Over the whole million stands a single third dhyāna, as the second stood over each thousand.',
      'At this remove a world system is a speck and a small chiliocosm a small cube of specks. The drawing gives each of the thousand cubes its own second-dhyāna canopy, and one canopy over all of them.'],
  rel: ['worlds_small', 'worlds_great', 'heaven_shubhakritsna', 'about_thousandfold'],
  src: 'Abhidharmakośa III.74; Kongtrul, Myriad Worlds'
});
def('worlds_great', {
  t: 'The great trichiliocosm', tib: 'stong gsum gyi stong chen po\'i \'jig rten gyi khams', en: 'trisāhasra-mahāsāhasra-lokadhātu · the third thousand', k: '10⁹',
  meta: '1,000,000,000 world systems — the field of one buddha',
  f: [['Count', 'a thousand middling chiliocosms: a thousand million worlds'],
      ['Over all of them', 'one fourth dhyāna, with the five pure abodes'],
      ['Its reach', 'the field within which one buddha teaches'],
      ['Not counted', 'the formless realm, which has no place'],
      ['Made and unmade', 'together, as one, in one great kalpa']],
  b: ['A thousand middling chiliocosms make the third order: the great thousand of three thousands, a thousand million four-continent worlds. This is the trichiliocosm, the field of a single buddha, and the Kośa adds that it is made together and destroyed together. Over the whole of it stands one fourth dhyāna, and with it the pure abodes — which is why they are not touched when any world beneath them burns.',
      'The formless realm is not counted in the multiplication, having no place. The drawing stops here, at ten to a side three times over; the sūtras go on to count worlds beyond number, in every direction, each with its buddha.'],
  rel: ['worlds_middling', 'about_thousandfold', 'about_destruction', 'heaven_akanishtha'],
  src: 'Abhidharmakośa III.74; Kongtrul, Myriad Worlds'
});
def('gods_ways', {
  t: 'The life of a god', meta: 'Birth, union, and the five signs', k: 'the desire gods',
  f: [['Birth', 'apparitional — a god appears on the lap of another, a child of five years in the lowest heaven and ten in the highest'],
      ['Growth', 'immediate; there is no infancy'],
      ['Union', 'as human beings do in the two lowest heavens; above, by embrace, by taking hands, by a smile, by a look'],
      ['Bodies', 'a quarter krośa in the lowest heaven, adding a quarter krośa at each level up to one and a half'],
      ['Clothing', 'appears with the body and is never soiled — until the end'],
      ['The five signs of death', 'the flower garlands wither; the clothes take dust; sweat comes from the armpits; the body loses its lustre; the seat gives no more pleasure']],
  b: ['The Kośa is precise about the gods and unsentimental. They are born fully formed, they need no rearing, their pleasures are graded downward from the human act of union to a single glance, and their lives are long past reckoning — and every one of them ends.',
      'The five signs are the commonest image of that ending in Tibetan commentary: a god sees his garlands fade and knows, with the clairvoyance of his state, exactly where he will be born next. The suffering of the gods is said to be this knowledge, and to be worse than the pains of the hells, which are at least brief by comparison.'],
  rel: ['meru_terrace_4', 'meru_summit_platform', 'heaven_tushita', 'about_time'],
  src: 'Abhidharmakośa III.69–70; Kongtrul, Myriad Worlds'
});
def('anavatapta', {
  t: 'Lake Anavatapta', tib: 'ma dros pa', en: 'the unheated lake', k: '50 square',
  meta: 'Beyond the northern mountains of Jambudvīpa',
  f: [['Extent', 'fifty yojanas square'],
      ['Place', 'between Himavat and Gandhamādana, past nine black mountains'],
      ['Rivers', 'Gaṅgā east, Sindhu south, Vakṣu west, Sītā north'],
      ['Their mouths', 'a lion, an elephant, a horse and an ox — the assignments differ between accounts'],
      ['Its nāga', 'Anavatapta, held to be a bodhisattva in nāga form'],
      ['On its bank', 'the rose-apple tree that names the continent']],
  b: ['The lake at the head of the world\'s rivers, north of the inhabited part of Jambudvīpa and north of the snows (Himavat). Its name means that its water is never heated: the sun cannot trouble it, and the nāga who lives in it is beyond the reach of the garuḍas that torment other nāgas.',
      'Four rivers leave it, one to each direction, each circling the lake once before turning outward. The Kośa uses it as the standard of unfailing water, and Kongtrul places the geography of the known world — India, Tibet and the rest — south of it.'],
  rel: ['continent_jambudvipa', 'jambu', 'vajrasana'],
  src: 'Abhidharmakośa III.57; Kongtrul, Myriad Worlds'
});
def('nandana', {
  t: 'The four parks', en: 'Caitraratha · Pāruṣyaka · Miśra · Nandana', k: 'on the summit',
  meta: 'Outside the walls of Sudarśana',
  f: [['One to each side', 'of the city, on Meru\'s summit'],
      ['Each', 'a hundred yojanas square, with a pond at its centre'],
      ['Pārijāta tree', 'north-east of the city; its scent carries a hundred yojanas'],
      ['Sudharmā hall', 'south-west, where Śakra and the thirty-two take counsel'],
      ['Between them', 'gardens where gods of different heavens meet']],
  b: ['Four pleasure gardens stand outside the city, one on each side, and they are where the gods of the summit spend their time rather than indoors. The Kośa names them and gives their measure, but not much else; the tree and the assembly hall are the two features it insists on, one for pleasure and one for counsel.',
      'They are drawn here as four lawns with a pond and a few trees apiece, at nothing like true scale: a hundred-yojana park on an eighty-thousand-yojana summit would be a mark too small to see. Their placing — one outside each side of the wall — is the Kośa\'s own.'],
  rel: ['meru_summit_platform', 'sudarshana_city', 'vaijayanta'],
  src: 'Abhidharmakośa III.68'
});
def('vajrasana', {
  t: 'The Vajrāsana', tib: 'rdo rje gdan', en: 'the diamond seat', k: 'the centre',
  meta: 'At the middle of Jambudvīpa',
  f: [['Place', 'Bodh Gayā, held to be the centre of the southern continent'],
      ['Reaches', 'down through the earth to the golden ground'],
      ['Substance', 'of the nature of vajra — unbreakable'],
      ['Why here', 'no other ground can bear the moment of full awakening'],
      ['Who sits here', 'every buddha of this world system, a thousand in this kalpa']],
  b: ['The commentaries hold that the earth of Jambudvīpa could not support the instant in which a buddha awakens, and that at the exact centre of the continent one spot goes down to the golden ground itself and is of the nature of vajra. Every buddha of this system takes that seat, and the same place serves each in turn.',
      'It is the one point in the whole cosmology fixed by the human record rather than by measure: the tradition identifies it with the ground under the Mahābodhi tree at Bodh Gayā.'],
  rel: ['continent_jambudvipa', 'humans', 'anavatapta'],
  src: 'Kongtrul, Myriad Worlds; the Abhidharma commentaries'
});


/* ════════════════════════════════════════════════════════════════════════
   THE THIRTY-SEVEN-POINT MANDALA
   The text attributed to Chögyal Pakpa Lodrö Gyaltsen: the world system
   given away piece by piece, in a fixed order, from Meru outward.
   ════════════════════════════════════════════════════════════════════════ */
const OFFERING_CREDIT = 'The thirty-seven-point offering text is attributed to Chögyal Pakpa Lodrö Gyaltsen. ' +
  'English translation by Rigpa Translations, published by <a href="https://www.lotsawahouse.org/tibetan-masters/chogyal-pakpa-lodro-gyaltsen/thirty-seven-point-mandala-offering" target="_blank" rel="noopener noreferrer">Lotsawa House</a>, ' +
  '<a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank" rel="noopener noreferrer">CC BY-NC 4.0</a>.';
const MO = OFFERING_CREDIT + ' Background: Patrul Rinpoche, Words of My Perfect Teacher V; Kongtrul, Myriad Worlds.';
const MANDALA_DIAGRAM = 'Placement: <a href="https://dudjomtersarngondro.com/wp-content/uploads/2017/12/37-pt-mandala-lsr.png" target="_blank" rel="noopener noreferrer">Lama Sonam Rinpoche, diagram of the mandala with thirty-seven features</a>, 2017 Ngöndro retreat, Pema Ösel Ling; ' +
  '<a href="https://dudjomtersarngondro.com/download/texts/free-text-downloads/37-point-diagram-and-key" target="_blank" rel="noopener noreferrer">diagram and key</a>.';

def('about_mandala', {
  t: 'The mandala of thirty-seven', tib: 'maṇḍala so bdun ma', k: '37 heaps',
  meta: 'The world system, offered',
  f: [['Heaps', '37, laid in a fixed order from the centre outward'],
      ['1', 'Mount Meru'],
      ['2–5', 'the four continents'],
      ['6–13', 'the eight subcontinents'],
      ['14–17', 'the four treasures, one to each continent'],
      ['18–24', 'the seven emblems of a universal monarch'],
      ['25', 'the vase of inexhaustible treasure'],
      ['26–33', 'the eight offering goddesses'],
      ['18–25 directions', 'east, south, west, north, south-east, south-west, north-west, north-east'],
      ['26–33 directions', 'south-east, south-west, north-west, north-east, east, south, west, north'],
      ['34–37', 'sun, moon, parasol, and banner'],
      ['34–37 directions', 'east, west, south, north'],
      ['Then', 'the whole is given away, and the giving is the point']],
  b: ['The mandala offering takes the cosmology drawn here and hands it over. Grain or jewels are laid on a plate in thirty-seven heaps, each named aloud as it is placed, beginning with Meru at the centre and working outward through the continents, their treasures, the wealth of a universal monarch, the goddesses of the senses, and the lights of the sky. When the last heap is down, the whole plate is offered and swept clean.',
      'This thirty-seven-point offering text is attributed to Chögyal Pakpa Lodrö Gyaltsen. Mandala offerings also have other forms. The form used and the method of counting follow the instructions of the practitioner\'s tradition.',
      'All thirty-seven offerings have visual forms. Meru, the continents and subcontinents use the world model. Detailed painted cutouts depict the four treasures, royal emblems, treasure vase, eight offering goddesses, sun, moon, parasol and banner. They face you as you turn the camera, floating clear of the plate and continents, and lie flat when viewed directly from above. In <b>Recitation</b>, the view is from above and the offerings appear in the order the verse names them.',
      'Choose <b>Tour the 37 heaps</b> for a separate, untimed study route. Each offering is shown on its own with space around it, a short explanation and access to its full entry and sources. Surrounding geometry is restored when you leave the tour. Use Previous and Next, the arrow keys or the offering selector. Return to the whole mandala whenever you wish. The index, entries and offering controls share one panel area.',
      'The offering cutouts are contemporary illustrations made with AI assistance for this app, informed by traditional descriptions and Himalayan painting. They remain painted images when the camera turns. Body colours, costume, ornaments and individual poses are pictorial choices, and have not been certified as the prescribed forms of a particular lineage. The royal wheel abbreviates the thousand spokes described in the texts. See the <a href="https://github.com/DonAndrutto/WorldSystem/blob/main/ARTWORK.md" target="_blank" rel="noopener noreferrer">artwork notes and references</a> for the sources and remaining questions.',
      'The placement follows Lama Sonam Rinpoche\'s 2017 diagram from Pema Ösel Ling. Heaps 18–25 start at the cardinal directions; the goddesses, heaps 26–33, start at the intermediate directions. The outer four points place the sun east, the moon west, the parasol south and the banner north.',
      'The diagram is seen from above, with north at the top, east at the right, south at the bottom and west at the left. It does not specify the practitioner\'s position. For a physical offering, orient the plate according to your practice instructions. The outer numbered rings are a schematic guide to offering positions.'],
  rel: ['meru_core', 'treasure_mountain', 'emblem_wheel', 'goddess_lasya'],
  src: MO + ' ' + MANDALA_DIAGRAM
});

const TREASURES = [
  ['treasure_mountain', 'The precious mountain', 'ri bo rin po che', 'Pūrvavideha, east',
   'A mountain of jewels, its four sides gold, silver, lapis and crystal, standing on the eastern continent. It is the emblem of inexhaustible substance: what is taken from it does not diminish it.'],
  ['treasure_tree', 'The wish-fulfilling tree', 'dpag bsam gyi shing', 'Jambudvīpa, south',
   'The wish-fulfilling tree offered as the southern continent\'s treasure. It is heap 15, following the jewel mountain and preceding the wish-fulfilling cow. Its name expresses the abundance offered with the world system. The rose-apple tree of Jambudvīpa is described in a separate entry.'],
  ['treasure_cow', 'The wish-fulfilling cow', 'ba glang \'dod \'jo', 'Aparagodānīya, west',
   'The cow that yields whatever is wished for rather than milk. The western continent is named for cattle — go-dānīya, where cattle are the currency — and this is its treasure.'],
  ['treasure_harvest', 'The unsown harvest', 'ma rmos pa\'i lo tog', 'Uttarakuru, north',
   'Grain that ripens without ploughing, sowing or tending. The northern continent needs no agriculture: its people take what grows, own nothing, and live a settled thousand years. It is the emblem of effortless plenty — and, in the commentaries, of the uselessness of ease, since no dharma is heard there.']
];
TREASURES.forEach(([id, t, tib, where, body]) => {
  def(id, {
    t, tib, k: where.split(',')[1].trim(),
    meta: 'A treasure of the continents · ' + where,
    f: [['Continent', where.split(',')[0]], ['Direction', where.split(',')[1].trim()],
        ['In the offering', 'heaps 14–17, one to each continent'],
      ['Placed', 'on its own continent, between the ring of land and the emblems'],
        ['Drawn', 'as an emblem; at true measure it would not be visible']],
    b: [body],
    rel: ['about_mandala', 'continent_' + { east: 'purvavideha', south: 'jambudvipa',
      west: 'aparagodaniya', north: 'uttarakuru' }[where.split(',')[1].trim()],
      ...(id === 'treasure_tree' ? ['jambu'] : [])],
    src: MO
  });
});

const DIR8 = ['east', 'south', 'west', 'north',
              'south-east', 'south-west', 'north-west', 'north-east'];
/* the goddesses take the four intermediate directions first, then the cardinals */
const DIR8G = ['south-east', 'south-west', 'north-west', 'north-east',
               'east', 'south', 'west', 'north'];
const EMBLEMS = [
  ['wheel', 'The precious wheel', '\'khor lo rin po che', 'thousand-spoked, of gold',
   'It appears in the sky before a universal monarch and rolls ahead of him; the lands it crosses come under his rule without war. Its thousand spokes are read as the thousand buddhas of this fortunate age, and the wheel itself as the teaching, which conquers by being heard.'],
  ['jewel', 'The precious jewel', 'nor bu rin po che', 'eight-faceted, lighting the night',
   'A gem that lights the country for a league around, ends sickness where it is carried, and gives whatever is wanted. It stands for the mind of awakening, which is said to answer every need of every being without being spent.'],
  ['queen', 'The precious queen', 'btsun mo rin po che', 'faultless in conduct and counsel',
   'Not a consort but a counterpart: even-tempered, truthful, without jealousy, cool to the touch in summer and warm in winter. The Tibetan commentaries take her as the emblem of the union of method and wisdom, and are careful to say that she is offered as sovereignty, not as a woman.'],
  ['minister', 'The precious minister', 'blon po rin po che', 'who knows what is needed',
   'He sees the wealth of the whole realm as if it lay in his hand, knows what each district lacks, and provides it before he is asked. He is the emblem of skilful means: right action taken at the right moment, without being told.'],
  ['elephant', 'The precious elephant', 'glang po rin po che', 'white, with seven limbs',
   'Strong enough to carry the monarch across the world between dawn and noon, and gentle enough never to harm what is beneath him. Strength that cannot be provoked; the seven limbs are the seven branches of awakening.'],
  ['horse', 'The precious horse', 'rta mchog rin po che', 'swift, circling the world in a day',
   'It crosses the four continents and returns before the day is out, its hooves not touching ground. Where the elephant is strength, the horse is speed: the miraculous swiftness by which a mind that has been trained reaches its object.'],
  ['general', 'The precious general', 'dmag dpon rin po che', 'who wins without harm',
   'He commands the four divisions of an army and has never taken a life; his campaigns end before they begin. He is the emblem of the effort that guards what has been gained — in the offering, the one heap concerned with keeping rather than getting.']
];
EMBLEMS.forEach(([key, t, tib, gloss, body], i) => {
  def('emblem_' + key, {
    t, tib, en: gloss, k: 'heap ' + (18 + i),
    meta: 'The seven emblems of a universal monarch',
    f: [['Set', 'one of the seven precious emblems (saptaratna)'],
        ['Placed', 'on the ring beyond the continents, to the ' + DIR8[i]],
        ['Belongs to', 'a cakravartin — a monarch whose wheel turns unopposed'],
        ['In the offering', 'heap ' + (18 + i) + ' of thirty-seven'],
        ['Read as', 'a quality of an awakened mind, not a possession']],
    b: [body,
        'The seven appear together only for a universal monarch, and a universal monarch appears only when the lifespan of Jambudvīpa is long. The Kośa places them in the same account as the continents; the mandala offering gives them away with everything else.'],
    rel: ['about_mandala', 'emblem_vase', 'continent_jambudvipa'],
    src: MO
  });
});

def('emblem_vase', {
  t: 'The vase of great treasure', tib: 'gter chen po\'i bum pa', k: 'heap 25',
  meta: 'The eighth of the precious things',
  f: [['Form', 'a treasure vase; the illustration uses a jewel finial'],
      ['Contents', 'never exhausted, however much is drawn out'],
      ['Placed', 'on the ring beyond the continents, to the north-east — the eighth place'],
      ['Buried', 'in Tibetan practice, vases are set in the ground for the prosperity of a place'],
      ['In the offering', 'heap 25, closing the emblems of the monarch']],
  b: ['The vase is counted with the seven emblems as an eighth precious thing and stands for wealth that does not run down. Whatever is taken from it, it remains full; sealed, it is buried at the foundation of a house or a temple so that the ground itself becomes fortunate.',
      'In the offering it is placed after the general, closing the monarch\'s heaps before the goddesses begin.'],
  rel: ['about_mandala', 'emblem_general'],
  src: MO
});

const GODDESSES = [
  ['lasya', 'Lāsyā', 'sgeg mo ma', 'the goddess of beauty', 'form',
   'She offers beauty and grace of body. In this illustration her posture and empty hands express graceful bearing.'],
  ['mala', 'Mālā', 'phreng ba ma', 'the goddess of garlands', 'adornment',
   'She strings flowers and offers the garland. Hers is the offering of ornament — the world made pleasing on purpose.'],
  ['gita', 'Gītā', 'glu ma', 'the goddess of song', 'sound',
   'She offers song. This illustration shows her singing; larger offering groups also include separate goddesses who play musical instruments.'],
  ['nritya', 'Nṛtyā', 'gar ma', 'the goddess of dance', 'movement',
   'She offers motion. In the mandala she stands for the whole of bodily action given over to the offering.'],
  ['pushpa', 'Puṣpā', 'me tog ma', 'the goddess of flowers', 'flowers',
   'She scatters blossom. The first of the four outer offerings, and the plainest: what is grown, given.'],
  ['dhupa', 'Dhūpā', 'bdug spos ma', 'the goddess of incense', 'scent',
   'She carries the censer and offers everything smelt.'],
  ['aloka', 'Ālokā', 'snang gsal ma', 'the goddess of light', 'light',
   'She holds the lamp and offers everything that makes seeing possible — in the commentaries, the wisdom that lights its own object.'],
  ['gandha', 'Gandhā', 'dri chab ma', 'the goddess of perfume', 'anointing',
   'She offers scented water, closing the eight. This illustration presents it in a conch shell.']
];
GODDESSES.forEach(([key, t, tib, en, sense, body], i) => {
  def('goddess_' + key, {
    t, tib, en, k: 'heap ' + (26 + i),
    meta: 'The eight offering goddesses',
    f: [['Set', 'one of the eight goddesses of offering'],
        ['Offers', sense],
        ['Placed', 'on the ring beyond the emblems, to the ' + DIR8G[i]],
        ['In the offering', 'heap ' + (26 + i) + ' of thirty-seven']],
    b: [body,
        'The eight divide the field of the senses between them: four inner goddesses of beauty, garlands, song and dance, and four outer goddesses of flowers, incense, light and perfume. Between them they cover everything a being can enjoy, which is what the offering is made of.'],
    rel: ['about_mandala', 'goddess_' + GODDESSES[(i + 1) % 8][0]],
    src: MO
  });
});

def('mandala_parasol', {
  t: 'The precious parasol', tib: 'rin po che\'i gdugs', k: 'heap 36',
  meta: 'The shelter held above',
  f: [['Form', 'a white parasol, its ribs of gold, hung with silk'],
      ['Held above', 'a monarch, a teacher, or an image, never above oneself'],
      ['Shelters from', 'heat, and from the harm that follows wrongdoing'],
      ['In the offering', 'heap 36; south in the diagram used here']],
  b: ['A parasol is carried over whoever is being honoured, and it has meant rank in India long before it meant anything in Buddhism. In the offering it is the shade under which beings are protected — the last heaps are the sky over the world, and this is what stands between the world and the sun.',
      'Lama Sonam Rinpoche\'s 2017 diagram places the parasol south and the banner north, as they are marked here. Follow your practice instructions for the arrangement of a physical offering.'],
  rel: ['about_mandala', 'mandala_banner', 'sun'],
  src: MO + ' ' + MANDALA_DIAGRAM
});
def('mandala_banner', {
  t: 'The banner of victory', tib: 'phyogs las rnam par rgyal ba\'i rgyal mtshan', k: 'heap 37',
  meta: 'Victorious in every direction',
  f: [['Form', 'a cylindrical banner of silk, in tiers, on a staff'],
      ['Stands for', 'the teaching prevailing over what obstructs it'],
      ['Placed on', 'the roofs of temples, at the four corners'],
      ['In the offering', 'heap 37; north in the diagram used here']],
  b: ['The banner marks a victory already won: not over an enemy but over the four māras — the afflictions, the aggregates, death, and distraction. It is the thirty-seventh heap, and with it the plate is complete.',
      'What follows is the offering proper. The mandala is lifted, given away, and the grain swept off; then it is built again. The form used and the method of counting follow the instructions of the practitioner\'s tradition.'],
  rel: ['about_mandala', 'mandala_parasol', 'moon'],
  src: MO + ' ' + MANDALA_DIAGRAM
});

/* the order of the heaps, with the point in the model each one marks */
const HEAPS = [
  [1, 'meru_core'],
  [2, 'continent_purvavideha'], [3, 'continent_jambudvipa'],
  [4, 'continent_aparagodaniya'], [5, 'continent_uttarakuru'],
  [6, 'subcontinent_deha'], [7, 'subcontinent_videha'],
  [8, 'subcontinent_camara'], [9, 'subcontinent_aparacamara'],
  [10, 'subcontinent_shatha'], [11, 'subcontinent_uttaramantrina'],
  [12, 'subcontinent_kurava'], [13, 'subcontinent_kaurava'],
  [14, 'treasure_mountain'], [15, 'treasure_tree'],
  [16, 'treasure_cow'], [17, 'treasure_harvest'],
  [18, 'emblem_wheel'], [19, 'emblem_jewel'], [20, 'emblem_queen'],
  [21, 'emblem_minister'], [22, 'emblem_elephant'], [23, 'emblem_horse'],
  [24, 'emblem_general'], [25, 'emblem_vase'],
  [26, 'goddess_lasya'], [27, 'goddess_mala'], [28, 'goddess_gita'],
  [29, 'goddess_nritya'], [30, 'goddess_pushpa'], [31, 'goddess_dhupa'],
  [32, 'goddess_aloka'], [33, 'goddess_gandha'],
  [34, 'sun'], [35, 'moon'], [36, 'mandala_parasol'], [37, 'mandala_banner']
];

/* — the index tree ————————————————————————————————————————————— */

/* ── the game of rebirth: one entry per square ──────────────────────────
   Twenty-one squares name something this model already draws and say so.
   The rest are paths, attainments, sacred lands and Buddha fields, which the
   sources put outside the Meru world system; the board gives them a place. */
const RB_BAND_NOTE = {
  anchored: 'This square names something the world system already builds. Its marker floats above whatever the model draws for it.',
  below: 'A destination beneath the golden ground, among the states the board reaches by its lowest throws.',
  ground: 'A human condition rather than a region: the board counts ways of living where the world system counts places.',
  sutra: 'A station on the sutra route. The paths of training are stages of a person, not regions of the world, so the world system has no coordinate for this; the board supplies one, rising on the left.',
  tantra: 'A station on the tantric route. It marks an attainment rather than a place, and stands on the right-hand ascent the board itself arranges.',
  island: 'A land the sources describe as lying on the earth, though no account of the world system fixes where. It stands out beyond the rim.',
  field: 'A Buddha field. The sources hold that these lie outside the Meru world system altogether, so it floats clear of the rim.',
  axis: 'A body or an act of a Buddha. These are not places at all; they stand on the axis above the summit, in the order the board tells them.'
};
const RB_BAND_LABEL = {
  anchored: 'In the world system', below: 'Below the ground', ground: 'The human condition',
  sutra: 'Sutra route', tantra: 'Tantric route', island: 'Sacred land',
  field: 'Buddha field', axis: 'Body and act of a Buddha'
};
function entryFacts(e, game = null, lang = 'en') {
  const facts = e.f || [];
  return e.boardSquare ? facts.concat(squareThrowFacts(e.boardSquare, game, lang)) : facts;
}
RB_SQUARES.forEach((sqr) => {
  const special = RB_SPECIAL[sqr.n];
  const realm = rbRealmOf(sqr);
  const facts = [['Realm or path', realm.detail], ['Square', sqr.n + ' of 104'],
                 ['On the board', 'row ' + (sqr.row + 1) + ', column ' + (sqr.col + 1) + ' from the right'],
                 ['Stands', RB_BAND_LABEL[sqr.band]]];
  // What the square is drawn as is an entry in the model, so say what that
  // entry is called. The anchor itself is an id — "hell_avichi" — and
  // printing it put a lower-case, undiacriticked slug on the screen.
  if (sqr.anchor) facts.push(['Drawn as', E[sqr.anchor]?.t || sqr.anchor.replace(/_/g, ' ')]);
  if (sqr.n === RB_START) facts.push(['Start', 'every token begins here']);
  if (special && special.kind === 'terminal') facts.push(['Victory', 'declared on arrival; the stupa throw that follows is a ceremony']);
  // Where the witnesses read a face differently, the entry says so rather than
  // settling it silently.
  const variant = RB_VARIANTS[sqr.n];
  if (variant) {
    Object.entries(variant).forEach(([f, to]) => {
      facts.push(['Variant reading', 'a ' + (DIE_FACES.indexOf(f) + 1) + ' to ' + to + '. '
                  + RB_BY_N.get(to).name + ', in another witness']);
    });
  }
  const placement = sqr.n === 84
    ? 'This Buddha field rises above the tenth stages in the game’s symbolic ascent. The samsaric heaven of the same name remains in the world below.'
    : RB_BAND_NOTE[sqr.band];
  const body = [realm.note, SQUARE_NOTES[sqr.n], placement];
  if (special && special.kind === 'tally') {
    body.push('A trap. Throws that are still needed let you keep going in the same turn; a throw you no longer need ends it, and the counts are kept until the next. Twenty-one useful throws in all.');
  }
  def('rebirth_sq_' + sqr.n, {
    t: sqr.n + '. ' + sqr.name, tib: rbTibetan(sqr.n), k: RB_BAND_LABEL[sqr.band], meta: sqr.cat,
    f: facts, boardSquare: sqr.n, b: body,
    more: SQUARE_FULL[sqr.n], moreLabel: 'The full entry',
    /* The board's own provenance is a long note, and a hundred and four
       copies of it under a hundred and four squares is a hundred and three
       too many. It is given once, at the end of <b>About this model</b>,
       and the squares point at it. */
    src: 'The board this square sits on, the edition it is reconstructed from, and the write-ups here are credited in <b>About this model</b>.'
  });
});
def('rebirth_game', {
  t: 'The game of rebirth', tib: 'sa gsum rnam rgyal', en: 'victory over the three worlds',
  meta: 'A board of 104 squares laid over the world system',
  f: [['Squares', '104, in 13 rows of 8'], ['Numbering', 'right to left, rising from the bottom'],
      ['Start', '24, the Heavenly Highway'], ['Victory', '104, Nirvana'],
      ['Traps', '1 and 48'], ['Already in the model', '22 squares'], ['Given a place by the board', '82 squares']],
  b: ['A game attributed to Sakya Pandita, in which a die names the square you go to rather than a number of steps to travel. A face with no listed move is dead: you stay where you are and pass.',
      'Read as a section, the board is already a cosmology. Its rows suggest an ascent above the golden ground, and its two columns of paths separate the tantric route from the route of the sutras. Where a square names a region — a hell, a continent, a heaven — the world system has already built it, and the marker simply floats above it.',
      'Where a square names a path, an attainment or a Buddha field, there is nothing in the world system to stand on. The sources say as much: Buddha fields lie outside the Meru arrangement. Those eighty-two board-only squares — together with Akaniṣṭha’s elevated Buddha-field marker — are given a place here, on a symbolic ascent. Realization rises above the complete samsaric heaven stack; the sutra stages ascend in attainment order even where their printed numbers run backwards. The game’s Akaniṣṭha Buddha field also rises above the tenth stages, while the samsaric heaven remains in place.'],
  rel: ['rebirth_sq_24', 'rebirth_sq_1', 'rebirth_sq_48', 'rebirth_sq_104']
});

/* — the wheel of life ———————————————————————————————————————————————
   Its entries are written in wheel-notes.js, with the parts of the relief
   they belong to; they join the index here like any other. */
Object.entries(WHEEL_ENTRIES).forEach(([id, o]) => def(id, o));

/* — the 28 Lunar Mansions ——————————————————————————————————————
   One entry each, from lunar-mansions.js, with every association under its
   own label (mansion-ui.js sets the same rows out in the mansion index). The
   Indian calculator's sectors and lords are a separate system and are not
   entries here. */
def('about_mansions', {
  t: 'The 28 Lunar Mansions', meta: 'White Beryl · an optional layer', k: 'rgyu skar',
  tib: 'རྒྱུ་སྐར་ཉི་ཤུ་རྩ་བརྒྱད',
  f: [['Source', 'White Beryl, Desi Sangye Gyatso'], ['Clarified by', 'Mipham, appended notes'],
      ['In the world', 'An illustrative ring, off until shown']],
  b: ['The Moon passes through a series of stations called lunar mansions. In the Tibetan sequence, the first is tha skar and the last is nam gru. Two neighbours, gro bzhin and byi bzhin, share a station when the mansions are counted as twenty-seven.',
      'Around the world, six mansions face each cardinal direction and one faces each intermediate direction. The ring shows their traditional order. Use the Indian Jyotiṣa calculator for the Moon’s position.',
      'Each drawing gives a shape to a group of stars. The gold dots show how many stars it contains. The two sets of elements come from different systems of calculation, one using four elements and the other five.'],
  rel: ['lm_tha_skar', 'lm_byi_bzhin', 'lm_nam_gru'],
  moreLabel: 'Reading notes',
  more: ['Desi Sangye Gyatso’s White Beryl, chapter 33, describes the twenty-eight mansions. Mipham’s notes on elemental astrology also count twenty-eight.']
});
MANSIONS.forEach((m, i) => def(m.id, {
  t: m.wylie, tib: m.tibetan, en: m.sanskrit, k: m.sanskrit,
  meta: 'Lunar mansion',
  f: [['Order', String(m.order)]].concat(mansionRows(m)),
  b: [m.form.opening
    ? '<span class="bo lm-opening" lang="bo" data-no-localize>' + m.form.opening + '</span><span>' + m.form.translation + '</span>'
    : '<b>' + m.form.en + '</b>'].concat(m.aliases.map((a) => 'Also written <i>' + a.wylie + '</i>.')),
  moreLabel: 'Reading notes',
  more: [evidenceLine(m)].concat(mansionNotes(m)),
  rel: [MANSIONS[(i + 27) % 28].id, MANSIONS[(i + 1) % 28].id, 'about_mansions']
}));

const TREE = [
  ['Notes on the drawing', [
    ['about'], ['about_scale'], ['about_yojana'], ['about_time'],
    ['about_destruction'], ['about_thousandfold']
  ]],
  ['Mount Meru', [
    ['meru_core'],
    ['meru_face_east', 'Eastern face — crystal'], ['meru_face_south', 'Southern face — lapis'],
    ['meru_face_west', 'Western face — ruby'], ['meru_face_north', 'Northern face — emerald'],
    ['meru_terrace_1', 'First terrace'], ['meru_terrace_2', 'Second terrace'],
    ['meru_terrace_3', 'Third terrace'], ['meru_terrace_4', 'Fourth terrace — the Four Kings'],
    ['king_dhritarashtra'], ['king_virudhaka'], ['king_virupaksha'], ['king_vaishravana'],
    ['meru_summit_platform', 'The summit — Trāyastriṃśa'],
    ['sudarshana_city'], ['vaijayanta_tier_1', 'Vaijayanta palace'], ['nandana'], ['asuras']
  ]],
  ['The seven golden ranges', RANGE_DATA.map(([id]) => [`range_${id}`])],
  ['The waters', [['seven_inner_seas'], ['salt_ocean'], ['cakravada_iron_ring']]],
  ['The foundation', [['golden_ground'], ['water_mandala'], ['wind_mandala']]],
  ['The four continents', [
    ['continent_jambudvipa'], ['continent_purvavideha'],
    ['continent_aparagodaniya'], ['continent_uttarakuru'], ['jambu_canopy', 'The rose-apple tree'],
    ['anavatapta'], ['vajrasana']
  ]],
  ['The eight subcontinents', SUBS.map(([id, t]) => [`subcontinent_${id}`])],
  ['Sun and moon', [['sun'], ['moon']]],
  ['The six desire heavens', [
    ['gods_ways', 'The life of a god'],
    ['meru_terrace_4', 'Cāturmahārājika — the terrace'],
    ['meru_summit_platform', 'Trāyastriṃśa — the summit'],
    ['heaven_yama'], ['heaven_tushita'], ['heaven_nirmanarati'],
    ['heaven_paranirmitavashavartin']
  ]],
  ['The seventeen heavens of form', [
    ['—', 'First dhyāna'], ['heaven_brahmaparishadya'], ['heaven_brahmapurohita'], ['heaven_mahabrahma'],
    ['—', 'Second dhyāna'], ['heaven_parittabha'], ['heaven_apramanabha'], ['heaven_abhasvara'],
    ['—', 'Third dhyāna'], ['heaven_parittashubha'], ['heaven_apramanashubha'], ['heaven_shubhakritsna'],
    ['—', 'Fourth dhyāna'], ['heaven_anabhraka'], ['heaven_punyaprasava'], ['heaven_brihatphala'],
    ['—', 'The five pure abodes'], ['heaven_avriha'], ['heaven_atapa'], ['heaven_sudrisha'],
    ['heaven_sudarshana'], ['heaven_akanishtha']
  ]],
  ['The four formless absorptions', FORMLESS_DATA.map(([id]) => [`formless_${id}`])],
  ['The eight hot hells and the Vajra Hell', HOT.map(([id]) => [`hell_${id}`]).concat([['naraka_shaft'], ['hell_vajra']])],
  ['The eight cold hells', COLD_DATA.map(([id]) => [`cold_${id}`])],
  ['The other destinies', [['preta_realm'], ['animals'], ['humans']]],
  ['A thousand worlds', WORLD_ORDERS.map(id => [id])],
  ['The 28 Lunar Mansions', [['about_mansions']].concat(MANSIONS.map((m) => [m.id, m.order + '. ' + m.wylie]))],
  ['The mandala of thirty-seven', [['about_mandala']].concat(
    HEAPS.map(([n, id]) => [id, n + '. ' + (E[id] ? E[id].t : id)])
  )]
];

TREE.push(WHEEL_TREE);
TREE.push(['The game of rebirth',
  [['rebirth_game', 'About the game']].concat(RB_SQUARES.map(sq => ['rebirth_sq_' + sq.n, sq.n + '. ' + sq.name]))]);

/* aliases: several meshes share one entry */
const ALIAS = {
  vaijayanta_tier_1: 'vaijayanta', vaijayanta_tier_2: 'vaijayanta',
  vaijayanta_tier_3: 'vaijayanta', vaijayanta_spire: 'vaijayanta',
  jambu_trunk: 'jambu', jambu_canopy: 'jambu', jambu_tree: 'jambu'
};
const entryFor = (name) => E[ALIAS[name] || name] || null;

// Captions and credits are available even if no meshes can be created.
OFFERING_ART.forEach((art, id) => {
  E[id].f = [...(E[id].f || []), ['In this illustration', art.attribute]];
  E[id].src = (E[id].src || '') + ' Artwork: contemporary AI-assisted illustration; <a href="https://github.com/DonAndrutto/WorldSystem/blob/main/ARTWORK.md" target="_blank" rel="noopener noreferrer">visual sources and adaptations</a>.';
});

/* [Tibetan, phonetic, English, heaps named, part of the model it names] */
const VERSE = [
  ['ཨོཾ་བཛྲ་བྷུ་མི་ཨཱཿཧཱུྃ།', 'om benza bhumi ah hung', 'oṃ vajrabhūmi āḥ hūṃ', []],
  ['གཞི་ཡོངས་སུ་དག་པ་དབང་ཆེན་གསེར་གྱི་ས་གཞི།', 'zhi yongsu dakpa wangchen ser gyi sa zhi',
   'The earth is the golden ground, completely pure, full of beauty and power.', [], 'golden_ground'],
  ['ཨོཾ་བཛྲ་རེ་ཁེ་ཨཱཿཧཱུྃ།', 'om benza rekhé ah hung', 'oṃ vajrarekhe āḥ hūṃ', []],
  ['ཕྱི་ལྕགས་རི་ཁོར་ཡུག་གིས་བསྐོར་བའི་དབུས་སུ་ཧཱུྃ།', 'chi chakri khoryuk gi korwé ü su hung',
   'The circular iron mountain wall completely surrounds it; in the centre is the letter hūṃ—', [], 'cakravada_iron_ring'],
  ['རིའི་རྒྱལ་པོ་རི་རབ།', 'ri gyalpo rirab', 'Meru, the king of mountains;', [1]],
  ['ཤར་ལུས་འཕགས་པོ། ལྷོ་འཛམ་བུ་གླིང༌།', 'shar lüpakpo lho dzambuling',
   'In the East is Pūrvavideha, in the South is Jambudvīpa,', [2, 3]],
  ['ནུབ་བ་ལང་སྤྱོད། བྱང་སྒྲ་མི་སྙན།', 'nub balangchö jang draminyen',
   'In the West is Aparagodānīya, in the North is Uttarakuru.', [4, 5]],
  ['ལུས་དང་ལུས་འཕགས། རྔ་ཡབ་དང་རྔ་ཡབ་གཞན།', 'lü dang lüpak ngayab dang ngayab zhen',
   'Beside them are Deha and Videha, Cāmara and Aparacāmara,', [6, 7, 8, 9]],
  ['གཡོ་ལྡན་དང་ལམ་མཆོག་འགྲོ།', 'yoden dang lamchok dro', 'Śāthā and Uttaramantriṇa,', [10, 11]],
  ['སྒྲ་མི་སྙན་དང་སྒྲ་མི་སྙན་གྱི་ཟླ།', 'draminyen dang draminyen gyi da', 'Kurava and Kaurava.', [12, 13]],
  ['རིན་པོ་ཆེའི་རི་བོ། དཔག་བསམ་གྱི་ཤིང༌།', 'rinpoche riwo paksam gyi shing',
   'The jewel mountain, the wish-fulfilling tree,', [14, 15]],
  ['འདོད་འཇོའི་བ། མ་རྨོས་པའི་ལོ་ཏོག', 'döjöba mamöpé lotok',
   'The wish-fulfilling cow, the harvest which needs no sowing,', [16, 17]],
  ['འཁོར་ལོ་རིན་པོ་ཆེ། ནོར་བུ་རིན་པོ་ཆེ།', 'khorlo rinpoche norbu rinpoche',
   'The precious wheel, the precious gem,', [18, 19]],
  ['བཙུན་མོ་རིན་པོ་ཆེ། བློན་པོ་རིན་པོ་ཆེ།', 'tsünmo rinpoche lönpo rinpoche',
   'The precious queen, the precious minister,', [20, 21]],
  ['གླང་པོ་རིན་པོ་ཆེ། རྟ་མཆོག་རིན་པོ་ཆེ།', 'langpo rinpoche tachok rinpoche',
   'The precious elephant, the precious horse,', [22, 23]],
  ['དམག་དཔོན་རིན་པོ་ཆེ། གཏེར་ཆེན་པོའི་བུམ་པ།', 'makpön rinpoche ter chenpö bumpa',
   'The precious general, the vase of great treasure,', [24, 25]],
  ['སྒེག་པ་མ། ཕྲེང་བ་མ།', 'gekpama trengwama',
   'The goddess of beauty, the goddess of garlands,', [26, 27]],
  ['གླུ་མ། གར་མ།', 'luma garma', 'The goddess of song, the goddess of dance,', [28, 29]],
  ['མེ་ཏོག་མ། བདུག་སྤོས་མ།', 'metokma dukpöma',
   'The goddess of flowers, the goddess of incense,', [30, 31]],
  ['སྣང་གསལ་མ། དྲི་ཆབ་མ།', 'nangsalma drichabma',
   'The goddess of light, the goddess of perfume,', [32, 33]],
  ['ཉི་མ། ཟླ་བ། རིན་པོ་ཆེའི་གདུགས།', 'nyima dawa rinpoche duk',
   'The sun, the moon, the precious umbrella,', [34, 35, 36]],
  ['ཕྱོགས་ལས་རྣམ་པར་རྒྱལ་བའི་རྒྱལ་མཚན།', 'chok lé nampar gyalwé gyaltsen',
   'The royal banner victorious in all directions:', [37]],
  ['ལྷ་དང་མིའི་དཔལ་འབྱོར་ཕུན་སུམ་ཚོགས་པ་མ་ཚང་བ་མེད་པ་', 'lha dang mi paljor pünsum tsokpa matsangwa mepa',
   'There is all the bountiful wealth of gods and men, complete and flawless—', []],
  ['འདི་ཉིད་', 'di nyi', 'All this:', []],
  ['ཡོན་དུ་འབུལ་བར་བགྱིའོ། །', 'yön du bulwar gyi o', 'I offer—', []],
  ['ཐུགས་རྗེས་འགྲོ་བའི་དོན་དུ་བཞེས་སུ་གསོལ།', 'tukjé drowé döndu zhé su sol',
   'Please accept it, with compassion, for the benefit of beings.', []],
  ['བཞེས་ནས་བྱིན་གྱིས་བརླབ་ཏུ་གསོལ།', 'zhé né jingyi lab tu sol',
   'Having accepted it, please grant your blessing!', []]
];

export { E, TREE, ALIAS, entryFor, entryFacts, HEAPS, OFFERING_CREDIT, VERSE };
