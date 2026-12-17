# How large is Meru? Textual and illustrated proportions

**Research for WorldSystem · 17 December 2026**

[App revision examined](https://github.com/DonAndrutto/WorldSystem/tree/a265ff2cce4173a366c8b05e5d6f4dc8cfd4b96e) · [Measurements of the illustrated scene and reproducible terrain experiment](ILLUSTRATED-MEASUREMENTS.md)

**Recommendation.** Keep **Illustrated proportions** as the familiar opening view. Begin **Textual proportions** with a measured section through the centre of Meru following Vasubandhu’s *Abhidharmakośa* III and its *bhāṣya*. Let the reader compare the same place in both views. Give the source its own name in the interface. A choice of drawing style and a choice of cosmology answer different questions.

The best first comparison is the city on Meru. In the illustration, Śakra’s city occupies **73% of the summit’s width**. In the principal *Kośa* reading it occupies **3.125%**, exactly one thirty-second. The palace inside it occupies a tenth of the city’s width. A reader should be able to see this difference, then move in until the palace fills the screen without changing its relation to the city.

![Comparing the width of the city and palace under the two summit readings and in the model](meru-summit-study.svg)

This study proposes a reading and records alternatives. It changes no geometry, settings or game rules.

## 1. Which measure?

A *yojana* (དཔག་ཚད་, *dpag tshad*) has different definitions even within a single Tibetan work. In *Myriad Worlds*, Jamgön Kongtrul sets the two systems beside one another. Both count 24 finger-widths to the cubit and four cubits to the bow-length. The next two steps differ.

| System in Kongtrul | Bow-lengths per earshot | Earshots per yojana | Cubits per yojana |
|---|---:|---:|---:|
| Abhidharma, as in *Kośa* III.87–88 | 500 | 8 | 16,000 |
| Kālacakra | 2,000 | 4 | 32,000 |

See [the bilingual pages 96–98](https://dharmacloud.tsadra.org/wp-content/uploads/2024/09/TOK-VOL-1.pdf#page=96) and [the Sanskrit verses](https://gretil.sub.uni-goettingen.de/gretil/1_sanskr/6_sastra/3_phil/buddh/vakobhku.htm). Kongtrul also gives different chains of smaller units. Converting to a common cubit assumes that the two cubits themselves agree.

Keep the source unit with every number. For comparisons within one system, use the ratio to a named dimension, such as Meru’s height above water. For cross-system comparisons, show the native measures side by side and state the reference points. A kilometre estimate adds an assumption the drawing can avoid. The app uses 400,000 yojanas per scene unit as a rendering convention.

## 2. Measurements for a Kośa section

The verse numbers below follow the [Sanskrit text with Vasubandhu’s commentary](https://gretil.sub.uni-goettingen.de/gretil/1_sanskr/6_sastra/3_phil/buddh/vakobhau.htm). In that file, search for a verse marker such as `VAkK_3.50`. A number beside an object may describe the space between objects, the length of one side, distance around an edge, or distance from a reference plane. Preserve that distinction.

### Checking the Tibetan witnesses

I used the [Esukhia transcription of the Dergé Tengyur, vol. 140, མངོན་པ། ཀུ][derge] for the root verses (D4089) and Vasubandhu’s commentary (D4090). The references below follow the folio and line numbers in the transcription. They allow a later check against the block print. The second Tibetan witness is Chim Jampaiyang’s *Ornament of Abhidharma*, volume I, in the Sera Jey edition. Its printed page numbers differ from the PDF counter.

| Question | Dergé, Ku | Consequence |
|---|---|---|
| How deep are the supports? | D4089 8b.4–5, D4090 144a.5–144b.4 | The wind is 1,600,000 deep. The upper part of the original water becomes gold. |
| Where does one measure a sea? | D4089 8b.6–9a.1, D4090 145a.6–145b.6 | The first 80,000 is a crossing. The 240,000 is measured along the shore of Yugandhara. The salt sea is 322,000 across. |
| How much of the summit does the city occupy? | D4089 9a.7–9b.1, D4090 149b.2–7 | The commentary explicitly contrasts 80,000 **per side** with 80,000 **all the way round**. Each side of the city measures 2,500. It occupies 1/32 of the first summit’s width, or 1/8 of the second (12.5%). |
| From where are heights counted? | D4090 150b.4 and 151b.1–5 | The passage names 22 heavenly stations and uses Jambudvīpa as the lower point of reference, all the way up to Akaniṣṭha. |

[derge]: https://github.com/Esukhia/derge-tengyur/blob/174653137d62af481f53c6ae3dc842bf8629323e/text/140_མངོན་པ།_ཀུ.txt

### Below the surface

All distances in this section are in *Kośa* yojanas. The signed coordinates are calculated with sea level at zero.

| Feature | Source measure | Derived vertical interval | Evidence |
|---|---|---:|---|
| Meru | 80,000 above and 80,000 below water | −80,000 to +80,000 | III.50–51, *bhāṣya* p. 160 |
| Ocean above the gold | 80,000 deep at the mountain bases | −80,000 to 0 | III.50, *bhāṣya* p. 160, lines 1–4 |
| Golden ground | 320,000 thick | −400,000 to −80,000 | III.46, *bhāṣya* p. 158 |
| Water supporting the gold | 800,000 thick | −1,200,000 to −400,000 | III.46 |
| Wind | 1,600,000 thick, circumference uncounted | −2,800,000 to −1,200,000 | III.45, *bhāṣya* p. 158 |

The original 1,120,000 of water becomes 800,000 of water plus 320,000 of gold. Adding all three would count the same formation twice. The ocean above the gold is another layer. The *Kośa* gives the gold and supporting water a common diameter of 1,203,450. The width of a wind disc cut off by the screen would be a display choice.

Two textual checks prevent large errors. In III.45, *lakṣaṣoḍaśaka* counts sixteen **hundred-thousands**. In III.50 the Tibetan reads ཆུ་ཡི་ནང་དུ་བརྒྱད་ཁྲི་དག །ནུབ་བོ་, “They sink eighty thousand into the water.” The [parallel text](https://arpcn.top/AbhKComp) and [Xuanzang’s translation of the commentary, T1558, 57c](https://dlbs.liberal.ntu.edu.tw/BDLM/sutra/html/T29/T29n1558.htm) agree with the Sanskrit. The [English *bhāṣya*, vol. II, pp. 451–454](https://lukashevichus.site/knigi/Vasubandhu%20Abhidharma%20ValleePoussin%20Pruden%202.pdf#page=109) has inconsistent figures in the available rendering. The conflicting 16,000 and 24,000 readings should be excluded from this reconstruction.

### From the axis to the rim

Follow a line from the axis perpendicular to a face. Take the half-side of Meru as 40,000. The seven golden ranges each have width equal to their height **above water**. Every one descends 80,000 to the gold, including the low outer ones. Each successive fresh sea halves in width. These are separate rules in III.48–53.

| Range reached | Water crossed | Near edge from axis | Width and exposed height | Far edge from axis |
|---|---:|---:|---:|---:|
| Yugandhara | 80,000 | 120,000 | 40,000 | 160,000 |
| Īṣādhara | 40,000 | 200,000 | 20,000 | 220,000 |
| Khadiraka | 20,000 | 240,000 | 10,000 | 250,000 |
| Sudarśana | 10,000 | 260,000 | 5,000 | 265,000 |
| Aśvakarṇa | 5,000 | 270,000 | 2,500 | 272,500 |
| Vinataka | 2,500 | 275,000 | 1,250 | 276,250 |
| Nimindhara | 1,250 | 277,500 | 625 | 278,125 |
| Cakravāḍa, iron rim | 322,000 salt | **600,125** | 312½ | **600,437½** |

**Why the first sea is 80,000 across and 240,000 along one side.** The *Kośa* III.52 says *pārśvataḥ*, Tibetan ངོས་ལ་, “along a side”. At the shore of Yugandhara one side spans a sea, the width of Meru, and another sea. That is 80,000 + 80,000 + 80,000. [Yaśomitra, *Sphuṭārthā* on III.52–53, Wogihara pp. 325–326](https://gretil.sub.uni-goettingen.de/gretil/1_sanskr/6_sastra/3_phil/buddh/yabhkvyu.htm) spells out the three eighties. Xuanzang’s [T1558, 57c13–19](https://dlbs.liberal.ntu.edu.tw/BDLM/sutra/html/T29/T29n1558.htm) counts **each** of the four sides. Calling 240,000 the full perimeter would make the enclosing square smaller than Meru.

### Where did 2,575 yojanas go?

Doubling the last column at the iron rim gives 1,200,875. The supporting disc in III.47–48 is 1,203,450 across. The difference is 2,575 across the diameter, or **1,287½ on either side**.

Yaśomitra discusses the discrepancy explicitly. The alternatives below follow the Sanskrit passage immediately after the discussion of the first sea. See also [La Vallée Poussin / Pruden, II, p. 531, note 383](https://lukashevichus.site/knigi/Vasubandhu%20Abhidharma%20ValleePoussin%20Pruden%202.pdf#page=187) and [Akira Sadakata, *Buddhist Cosmology*, pp. 190–191, note 6](https://www.tibetanbuddhistencyclopedia.com/en/images/4/47/Buddhist_Cosmology_Philosophy_%26_Origins_Akira_Sadakata.pdf#page=189).

| Reading | Result for the drawing |
|---|---|
| Increase the salt sea | Its width becomes 323,287½. The outer face of the rim coincides with the edge of the disc. |
| Let the supporting water and gold extend beyond the rim | Keep 322,000 of ocean and show 1,287½ of exposed support on either side in section. The rim encloses the upper world. |
| Allow mountains to broaden slightly towards their feet | The added widths account for the difference. The distribution among individual mountains remains unspecified. |

[Chim Jampaiyang, p. 440](https://www.serajeyrigzodchenmo.org/images/book/pdf_folder/dalai_lama/ka_tsom/zhungchen_khag/zod/མཛོད་འགྲེལ་མངོན་པའི་རྒྱན།_སྟོད་ཆ།.pdf#page=489) raises this very objection with the figure **1,200,875**. He attributes the extra 1,287½ of water and gold on each side to སློབ་དཔོན་རྒྱལ་པོའི་སྲས་. Another explanation takes the widths at the waterline and lets the foot of the enclosing range reach the edge of the support. A cross-section could show exactly where these two readings part company.

**Recommended starting point.** Use the second reading. It retains all the stated lengths and makes the discrepancy inspectable. Record this as an editorial choice. A note opening from the rim would teach more than a silent adjustment to the ocean.

### A section settles less than a plan

[Kongtrul, *Myriad Worlds*, pp. 21–23](https://dharmacloud.tsadra.org/wp-content/uploads/2024/09/TOK-VOL-1.pdf#page=22) describes the seven enclosing ranges as square, གྲུ་བཞི་. The *bhāṣya* on III.49 associates the iron boundary with a wheel. If the outermost golden range is square and the iron rim a circle, the corner lies 278,125 × √2 ≈ 393,328 from the centre. The salt sea on a diagonal then spans only **206,797** to the inner rim, compared with **322,000** on a cardinal axis. That is a consequence of this reconstruction. No additional verse assigns a second ocean width here.

The same caution applies to the circumference of the gold and water. III.47–48 uses three diameters, giving 3,610,350. A mathematical circle with that diameter measures about 3,780,750 around. Give the textual perimeter in the reading pane and dimension the drawn circle by diameter. A measured section can be shown before deciding how to draw every corner.

## 3. Which smaller features can be reconstructed?

| Feature | Reading and implication | Source |
|---|---|---|
| Meru’s summit | 80,000 **per side** in the principal reading. The commentary records 20,000 per side and 80,000 around as another view. The principal reading supports a square shaft of constant nominal width. | III.65, *bhāṣya* p. 167 |
| Terraces | Heights 10,000, 20,000, 30,000, 40,000. Projections from a face 16,000, 8,000, 4,000, 2,000. The lowest terrace therefore spans 112,000 with both projections. | III.63–64 |
| Sun and moon | At 40,000, their discs measure 51 and 50 across, respectively. An exact orbital radius needs separate evidence. | III.60 and commentary |
| Sudarśana city | Side 2,500. The *bhāṣya* gives the city’s height as 1½. Kongtrul assigns 1½ to the golden wall. Chim gives the enclosure 2½. | III.66, [Kongtrul p. 32](https://dharmacloud.tsadra.org/wp-content/uploads/2024/09/TOK-VOL-1.pdf#page=32) |
| Vaijayanta | The *Kośa* gives 250 per side. Kongtrul’s Tibetan on p. 32 reads ངོས་རེ་ལ་དཔག་ཚད་ལྔ་བཅུ་, 50 per side. Keep the two palace measurements separate. | III.67, *bhāṣya* p. 168 and Kongtrul p. 32 |
| South and east | Jambudvīpa has three sides of 2,000 and a short side of 3½. Pūrvavideha is half-moon shaped, with three of 2,000 and one of 350. These descriptions leave the precise curves open. Xuanzang places the short edges south and east respectively. | III.53–54, [T1560, 315a1–4](https://dlbs.liberal.ntu.edu.tw/BDLM/sutra/html/T29/T29n1560.htm) |
| West and north | Round Godānīya has 2,500 across and 7,500 around, again a factor of three. Square Uttarakuru has 8,000 around, 2,000 per side. | III.55, *bhāṣya* p. 162 |
| Avīci | Its top is 20,000 below Jambudvīpa, its floor 40,000 below, and it is 20,000 across. The seven other hot hells are above it in the main account. An alternative puts them alongside it. | III.58, *bhāṣya* p. 163 |

**City, wall, palace and pond.** The wording of the commentary at D4090 149b.5 is འཕང་དུ་དཔག་ཚད་ཕྱེད་དང་གཉིས་པ།, a height of 1½ yojanas. [Chim, p. 471](https://www.serajeyrigzodchenmo.org/images/book/pdf_folder/dalai_lama/ka_tsom/zhungchen_khag/zod/མཛོད་འགྲེལ་མངོན་པའི་རྒྱན།_སྟོད་ཆ།.pdf#page=520) allows either 1½ or 2½ for the rise of the city, then specifically assigns 2½ to the golden enclosure (གསེར་གྱི་ར་བ་). That gives the original illustrated catalogue’s 2½ a textual basis. Both attributions now appear in the app.

[Chim, pp. 473–474](https://www.serajeyrigzodchenmo.org/images/book/pdf_folder/dalai_lama/ka_tsom/zhungchen_khag/zod/མཛོད་འགྲེལ་མངོན་པའི་རྒྱན།_སྟོད་ཆ།.pdf#page=522) gives the palace 250 per side, 1,000 around. A pond **inside** it measures 50 per side, 200 around. Kongtrul’s 50 is explicitly attached to the palace. The recurrence of 50 is a reason to compare the passages closely. It does not establish that either author confused the pond with the palace.

**Keep the vertical references distinct.** If Jambudvīpa’s surface is placed at sea level, Avīci’s floor lies 40,000 *above* the top of the golden disc. In the same reading it extends far beyond the width of the visible southern continent. Kongtrul describes the continents as reaching down to the gold. A cutaway under Jambudvīpa needs an explicit treatment of this underground volume. The current illustration places the hells in the gold. Moving the whole stack down to make it fit would discard the measured depth.

### A second ambiguity above Meru

III.72 gives a relation between successive **altitudes above Jambudvīpa**. The four great kings are at 40,000, the Thirty-three at 80,000, and Yāma at 160,000. The heights of the inhabitants in III.75–77 and the horizontal spans of their residences are separate measurements. The *bhāṣya* after III.72 discusses several ways of giving the latter, including equal widths for the four upper desire heavens.

III.2 gives seventeen stations in the form realm. Its commentary also records the Kashmiri count of sixteen, placing Mahābrahmā within the ministers’ domain. The introduction to III.72 in the Sanskrit commentary explicitly counts twenty-two heavenly stations overall. These produce two conditional calculations if one applies the doubling rule throughout.

| Count | Height of Akaniṣṭha above Jambudvīpa, calculated |
|---|---:|
| Six desire heavens and seventeen form stations, as distinguished in the app | 40,000 × 2²² = 167,772,160,000 |
| Six desire heavens and sixteen form stations | 40,000 × 2²¹ = 83,886,080,000 |

For the relevant passages see *bhāṣya* pp. 111–112 and 170–171. Neither total occurs as a numerical statement in those verses. Preserve the full list of names. Resolve the count of distinct elevations before drawing a single ladder to Akaniṣṭha. III.3 gives no physical locations to the four formless attainments.

## 4. What comparative cosmology would add

| Witness | Meru | A difference a uniform resize would miss |
|---|---|---|
| Vasubandhu, III.45–55, 60 | 80,000 up and 80,000 down | The seven ranges share the same submerged depth. The iron rim rises 312½. Sun and moon measure 51 and 50. |
| Pāli [AN 7.66, §3](https://thebuddhaswords.net/an/an7.66.html), compared with Buddhaghosa, [*Visuddhimagga* VII.40–44](https://www.wisdomlib.org/buddhism/book/visuddhimagga-the-pah-of-purification/d/doc1085065.html) | Sineru measures 84,000 above the ocean and 84,000 below | In the *Visuddhimagga*, the seven ranges halve in depth as well as in height, the boundary mountains rise 82,000, the sun and moon measure 50 and 49. The world still measures 1,203,450 across. |
| Kongtrul’s Kālacakra exposition, [pp. 72–75](https://dharmacloud.tsadra.org/wp-content/uploads/2024/09/TOK-VOL-1.pdf#page=72) | Meru itself stands 100,000 above its foundation. Its neck, face and crown are treated separately. | The base measures 16,000 across and the top 50,000. The summit is **3⅛ times wider than the base**. Wind, fire, water and earth form nested supports. The text correlates their dimensions and the upper levels with the body. |

AN 7.66 gives a vivid account of the seven suns. Using its sequence in the cosmic cycle leaves the *Kośa* dimensions of the existing world intact. Kālacakra would need a different model, different units and its own account of spatial relations. The following checks cover its unit and Meru dimensions. A full reconstruction of the surrounding continents and rings remains open.

**The unit in the two root texts.** D4089, Ku 10a.5 gives the Abhidharma chain above. The [*Kālacakratantra*, D362, Ka 23b.7–24a.1, I.13](https://github.com/Esukhia/derge-kangyur/blob/a582cf471b7c85a101035071078032f106a8e536/text/077_རྒྱུད་འབུམ།_ཀ.txt) gives four cubits to a bow-length, 2,000 bow-lengths to an earshot and four earshots to a yojana. These factors already account for the twofold difference at the level of cubits.

**The shape of Kālacakra’s Meru.** D362, Ka 24a.7–24b.1, I.18 pairs the width at the top with the width at ground level. The [*Vimalaprabhā*, D1347, Tha 170a.4](https://github.com/Esukhia/derge-tengyur/blob/174653137d62af481f53c6ae3dc842bf8629323e/text/011_རྒྱུད་འགྲེལ།_ཐ.txt) confirms the order, specifying 50,000 across the top on the east–west and north–south axes and 16,000 across at the foundation. The same commentary at 165a.2–3 pairs the 100,000 height of Meru with one cubit of the spine, within a four-cubit body. The ratio of the two widths is secure even if the shape between those endpoints remains undecided. These checks use the Esukhia transcriptions of the Dergé Kangyur and Tengyur.

**Two useful illustrated comparators.** The [Rubin Museum’s sixteenth-century Tibetan Kālacakra scroll](https://rubinmuseum.org/collection/c2009-9/) relates the cosmic foundations to the human figure. [The Met’s fourteenth-century Yuan tapestry, 1989.140](https://www.metmuseum.org/art/collection/search/39738), gives Meru an inverted pyramidal form with a lotus above. These are witnesses to ways of seeing the world. Neither establishes the numerical scale of the present drawing. Describe the app’s circular ranges and taper as choices made for this illustration. A claim that Tibetan tradition generally requires circles would overlook Kongtrul’s square ranges.

## 5. Before implementing the switch

### Editorial review

The [catalogue at the audited revision](https://github.com/DonAndrutto/WorldSystem/blob/a265ff2cce4173a366c8b05e5d6f4dc8cfd4b96e/world-catalogue.js) needs several decisions before it can serve as a source of measurements.

1. In the audited version, the gold is said to be sixteen times Meru’s exposed height. The ratio is **four** (320,000 ÷ 80,000). The city wall has two attested heights. The bilingual entries now correct the gold ratio and distinguish the two witnesses for the wall. Regression tests cover both entries.
2. Identify 600,125 as the distance to the **inner** face of the iron rim along a cardinal axis. Distinguish the outer face and the underlying disc.
3. Review the straight edge and diameter assigned to Pūrvavideha, the treatment of the continents below sea level and the extent of the form heavens. Keep unmeasured artwork visibly identified as illustration.
4. Check the Dergé transcription against images of the indicated folios, particularly the two summit readings at 149b.2–3. Compare a second edition of Kongtrul on the width of the palace. The bilingual Kongtrul pages and the passages in Chim cited above were checked directly.

### Proposed first comparison and acceptance tests

- **Start with one measured slice.** Show the section along a cardinal axis. Let a reader select Meru, a sea, a range or the iron wall and retain the selection, reference length and direction when switching between views. Use a separate framing command to fit the whole world. An automatic zoom can hide the very difference the reader came to see.
- **Preserve the scale of the object.** At 390 pixels across the outer rim the sun would span about 0.017 pixels. Offer labelled points, keyboard selection and a magnified detail view with its own scale. The [terrain experiment](ILLUSTRATED-MEASUREMENTS.md) also shows why the last two ranges disappear with the current generator.
- **Store the evidence with the length.** Record the witness and passage, object, measured dimension, unit system, endpoints, and whether a value is stated, calculated or chosen for display. Store halves exactly. A missing measure stays unknown.
- **Test against the text.** Check the four terraces, the 240,000 first inner side, all seven widths and submerged depths, the 1,287½ ledge, the 1:32 city ratio and the 1:10 palace ratio. Check the corner separately from the cardinal section. Verify that all ridges remain above water and that hidden targets cannot intercept their neighbours.
- **Keep the first release narrow.** Test the section in English and Polish, at phone and desktop widths, with keyboard navigation and without WebGL. Keep the 37 offerings, 104 game fields and existing cosmic cycle in their illustrated layout until each has its own placement checks.

The first comparison can answer a precise question even while the larger plan remains open. When Śakra looks out from the city, how much of Meru’s summit still lies beyond the walls?
