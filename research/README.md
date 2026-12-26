# What the papers tell us

Research snapshot · 26 December 2026 · India · Class 11 JEE pilot

**Edition 03** — [Maths and Chemistry counts](MATHS-CHEMISTRY.md), [Physics topic counts](PHYSICS.md), [worked Main and Advanced motion examples](MOTION.md) and [provisional Advanced mapping](../curriculum/ADVANCED-MAP.md).

## Main | January 2026

The [official NTA Session 1 key](https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/02/20260216459398513.pdf) covers ten shifts. The [index](january-key-index.csv) records 750 paired domestic and international IDs, 250 rows per subject. Each row represents a single key entry. Nine entries are dropped and four list alternatives. Keep the two region IDs distinct for lookup. The January key layout differs from April. Never assume its small integer option labels are April-style option IDs. January topic analysis awaits the paper stems.

## Main | April 2026

[Official NTA portal](https://jeemain.nta.nic.in/) · [Final key, Session 2](https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/04/20260420409057044.pdf) · [Nine direct paper links](main-shifts.csv) · [Question index](main-index.csv)

We indexed the nine B.Tech papers linked by NTA for April 2, 4, 5, 6 and 8. This analysis uses the India-centre final key on pages 1–9. Keep overseas variants separate. Each sample has 75 question IDs, with 20 MCQs and 5 short answers per subject. Across the sample there are 540 MCQs and 135 short answers, with 225 items per subject.

**What was tested.** Extract printed number, ID and response type from each PDF. Pair by date, shift and ID. Check that every MCQ key ID appears among its options, except the dropped item. All 675 unique IDs matched a final-key row. The page locator points to the start of the extracted header, so consult the next page when a prompt spans a break. All three subjects have preliminary tags from stem previews.

**Five cases a quiz engine must handle.** These are exceptions in the [official final key](https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/04/20260420409057044.pdf), not mock-test scoring rules for future years.

| Day / shift | ID | Subject | Behaviour to preserve |
|---|---|---|---|
| 4 Apr / 1 | 695278261 | Physics | Dropped. Exclude from weak-topic scoring. |
| 5 Apr / 1 | 695278325 | Maths | Every nonnegative integer was accepted. Store the rule. |
| 5 Apr / 1 | 695278372 | Chemistry | Two distinct numerical values credited. Store a set. |
| 6 Apr / 2 | 6911211245 | Physics | Either of two option IDs credited. |
| 8 Apr / 2 | 691121560 | Physics | Either of two option IDs credited. |

An accepted alternative in a single-choice paper is different from needing to tick multiple boxes together. When shuffling practice questions, preserve stable IDs. Import the scoring rules for the exact session before reproducing a score. Never use a dropped question to diagnose a student's misconception.

## Advanced | 2026

[Official archive](https://jeeadv.ac.in/archive.html) · [Paper 1 with final key](https://jeeadv.ac.in/past_qps/2026_1_English.pdf) · [Paper 2 with final key](https://jeeadv.ac.in/past_qps/2026_2_English.pdf) · [32 Physics question tags](advanced-physics.csv)

The archive lists 2007–2026. Earlier IIT-JEE papers are historical material. Keep translations and the two papers distinct. Only 2026 Physics is tagged in this pass. The skill labels and teaching order are editorial judgments.

| Physics format | Paper 1 | Paper 2 |
|---|---:|---:|
| Single answer | 4 | 4 |
| One or more correct | 4 | 5 |
| Numerical, outside a passage | 4 | 5 |
| Matching lists | 4 | 0 |
| Shared passage | 0 | 2 |
| Total | 16 | 16 |

**Implication.** Even within one year, two papers with the same number of questions test different formats. Store instructions and partial-credit rules per section. In Paper 1 Physics Q4 the key allows alternatives. Paper 2 Physics Q8 likewise allows different response sets. Do not hard-code a single correct letter or evaluate every numerical response by exact string equality.

### Teaching experiment A · Paper 1 Physics Q6 · page 16

This multi-select projectile problem tests two decisions. Can a trajectory reach a specified point? Is it still rising there? The official answer is A and B. The following is our own reasoning.

Write y = xT − bx², where T = tan θ and b = g/(2u² cos² θ). At the target (X,Y), b = (XT − Y)/X². A finite launch speed requires XT > Y for these forward trajectories. The local slope is 2Y/X − T. Its sign immediately distinguishes rising, peak and falling.

For this point Y/X = 1/5. At 45°, the slope is −3/5, so the peak was earlier. Solving for the speed in SI units gives u² = 25g/4. At 30°, 2/5 − 1/√3 is also negative. Choosing the direct line-of-sight angle would require b = 0 and cannot work for finite u with gravity. Teach the slope test after deriving the component equations. Ask students to justify every option independently.

### Teaching experiment B · Paper 2 Physics Q6 · page 13

The field changes during the flight. The final key accepts A and C together. For a Class 11 preview, isolate the vertical component and supply that neither field exerts a vertical force in this setup. Then y(t) = 2t − 5t² in metres. At 0.3 s this gives 0.15 m and at 0.4 s it gives zero.

The complete problem also requires fields. The horizontal speed reaches 1.2 m/s by the switch, while the magnetic angular frequency is 6 rad/s. The projected circular radius is 0.20 m. Save this second part for the appropriate module. Do not count it as a missed Class 11 prerequisite.

## Coverage boundaries and next review

- Nine Main motion items have worked checks against the final key. For the other 666 rows the key match checks identity only. Full academic review is open for all subjects.
- All 675 April stems have preliminary topic tags. The Advanced Physics tags need a second subject review. Full Advanced Maths and Chemistry coverage, January Main stem review, earlier cycles and future changes remain open.
- For the next pass, label one primary skill, optional supporting skills, syllabus version, prerequisite, difficulty rationale, source and review status per question. Review ambiguous items independently. Maintain a correction log.
- For trends, separate Main sessions and Advanced papers. Report the number of papers sampled, median topic count and range across shifts, alongside dropped items. Freeze a later paper for unseen testing. Do not infer chapter weights, predictable questions or exam guarantees from this sample.
- Keep links and original commentary in the public project. Check permissions before distributing any third-party content. No proprietary coaching material is included.
