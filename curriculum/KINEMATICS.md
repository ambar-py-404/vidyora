# Kinematics · classroom pilot

Class 11 Physics · P02 and P03 · English board, spoken Hinglish · draft for review

The [Main syllabus, Physics unit 2](https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/10/20261024683680768.pdf#page=3) anchors this sequence. Use the [paper analysis](../research/README.md) to distinguish core questions from later cross-topic work.

| Block | Board activity | Misconception to test |
|---|---|---|
| K1 | Draw a number line and compare two observers | Coordinates depend on origin |
| K2 | Plot an out-and-back trip | Path length differs from net change |
| K3 | Compare average speed, average velocity and instantaneous motion | Equal distances do not imply equal times |
| K4 | Trace an x–t curve, then a v–t graph | Slope and signed area answer different questions |
| K5 | Build constant-acceleration equations from a trapezoid | Variable acceleration breaks the shortcut |
| K6 | Split a fall or braking motion into intervals | Velocity can vanish while acceleration remains |
| K7 | Resolve displacement, velocity and acceleration along axes | A component may be negative |
| K8 | Change frames for trains, rain or a river | Relative velocity requires vector subtraction |
| K9 | Projectiles from ground and height | Horizontal motion need not stop at the peak |
| K10 | Infer a trajectory from a target point | One point alone does not fix launch speed and angle |
| K11 | Draw velocity vectors around a circle | Constant speed can coexist with acceleration |
| K12 | Unseen mixed problems and spaced review | Selecting a formula without checking assumptions |

Each block has [two practice tasks with a spoken hint and worked checks](MOTION-PRACTICE.md). For transfer, use the [worked paper references](../research/MOTION.md) after the relevant prerequisites.

## K10 · Is the ball rising or falling?

**Entry check.** Resolve 10 m/s at 30° and explain vᵧ at the peak. Expected components are 5√3 and 5 m/s. At the peak vᵧ is zero while gravity still acts. If either part is unclear, revisit K7 or K9 first.

### 60-minute session

| Minutes | Student experience |
|---|---|
| 0–5 | Predict whether a ball must be rising whenever it is above the thrower. |
| 5–15 | Build x(t) and y(t) on the board, one line at a time. |
| 15–25 | Eliminate time. Select a term to ask about it. |
| 25–35 | Solve A1 and B1 below. Ask for the sign before showing a number. |
| 35–45 | Compare two paths through the same point. Derive the local slope test. |
| 45–55 | Attempt D1, then E1. Link to the official Advanced example after the attempt. |
| 55–60 | Exit ticket and personal revision assignment. |

### Board and voice script

**01 · Assumptions**  
Board — Origin at release. Up is positive. Constant g. Neglect drag. Horizontal speed u cos θ > 0.

Voice — “Release point ko zero maan lete hain. Ball aage ja rahi hai, aur gravity neeche ki taraf hai. Ab dono directions ka hisaab alag rakhte hain.”

**02 · Position**  
Board — x = u cos θ · t and y = u sin θ · t − gt²/2.

Voice — “Horizontal speed same rahegi. Up positive liya hai, toh gravity ki wajah se vertical velocity har second kam hoti hai. Peak par zero, phir negative. Neeche aate waqt speed badhegi. Ab tum batao, x se time kaise nikaaloge?”

**03 · Eliminate time**  
Board — t = x/(u cos θ). Substitute to get y = x tan θ − gx²/(2u² cos² θ).

Voice — “Ab equation mein sirf position hai. Pehla term batata hai ki gravity nahi hoti toh ball kitni upar hoti. Doosra term woh height hai jo gravity ki wajah se kam hui.”

**Select & Ask.** If the student taps cos² θ and asks “square kaise aaya?”, pause the narration, keep the board in place, circle t² and expand [x/(u cos θ)]² one factor at a time. Ask “Agar denominator 3 hota, square karne par kya aata?” Wait for 9, then offer Replay step or Continue. A saved text explanation must also work with voice muted.

**04 · Direction at a point**  
Board — T = tan θ. Write y = Tx − bx². At (X,Y), b = (XT − Y)/X². The slope there is T − 2bX = 2Y/X − T.

Voice — “Height positive hone ka matlab bas itna hai ki ball release point se upar hai. Upar ja rahi hai ya neeche, uske liye tangent dekho. Right ki taraf jaate hue line neeche jhukti hai, toh ball descend kar rahi hai.”

Alternative without calculus — Find t from horizontal motion, then evaluate u sin θ − gt. This sign agrees with the slope because horizontal velocity is positive. For a vertical launch use time directly.

## 15 original practice questions

These are newly written practice tasks. None is an official PYQ. Take g = 10 m/s² throughout, ignore air resistance and assume level ground unless a height is supplied. All launches move right. Hide solutions until attempted.

| ID | Difficulty | Task |
|---|---|---|
| A1 | Easy | At release, u = 20 m/s and θ = 30°. Find both velocity components. |
| A2 | Easy | A launch has components 12 and 5 m/s. Find its speed and tan θ. |
| A3 | Easy | At the peak of A1, give both velocity components and the acceleration vector. |
| B1 | Easy | For A1 find the time to peak and the height gained. |
| B2 | Medium | A ball is launched horizontally at 8 m/s from a 20 m ledge. Find the horizontal distance to impact. |
| B3 | Medium | Initial components are 6 and 15 m/s. At what two times is y = 10 m? Find both x values. |
| C1 | Medium | With initial components 10 and 20 m/s, write y as a function of x in SI units. |
| C2 | Medium | For C1, locate the peak and the next crossing of the release level. |
| C3 | Medium | A path has y = 0.75x − 0.05x² in SI units. Recover the initial speed. |
| D1 | Medium | A projectile passes through (8,2) m at a launch angle of 45°. Is it rising or falling there? |
| D2 | Hard | A ball peaks at (12,3) m. Find tan θ and its initial horizontal speed. |
| D3 | Hard | Can a ball fired with tan θ = 1/4 pass through (12,3) m with finite speed? Explain the limit. |
| E1 | Hard | A target is at (10,3) m. Find the range of tan θ that allows the projectile to be rising there. |
| E2 | Hard | Two launches reach (10,3) m with tan θ of 0.4 and 0.8. Compare the slopes and the required horizontal speeds. |
| E3 | Challenge | At what minimum speed can a ball reach (12,5) m? Derive the condition using a quadratic in tan θ. |

### Worked checks

- **A1** — 20 cos 30° = 10√3 m/s horizontally and 20 sin 30° = 10 m/s vertically.
- **A2** — √(144 + 25) = 13 m/s. Vertical divided by horizontal gives 5/12.
- **A3** — v = (10√3, 0) m/s and a = (0, −10) m/s². Gravity continues throughout.
- **B1** — vᵧ vanishes at 10/10 = 1 s. Height = 10 − 5 = 5 m.
- **B2** — Solve 20 = 5t² for positive time, giving 2 s. Distance = 8 × 2 = 16 m.
- **B3** — 15t − 5t² = 10 gives (t − 1)(t − 2) = 0. At 1 and 2 s the x values are 6 and 12 m.
- **C1** — t = x/10. Substitute in y = 20t − 5t² to get 2x − 0.05x².
- **C2** — y = 20 − 0.05(x − 20)² peaks at (20,20) m. The second zero is x = 40 m.
- **C3** — g/(2uₓ²) = 0.05 gives uₓ = 10 m/s. With uᵧ = 7.5 m/s, the speed is 12.5 m/s.
- **D1** — Slope = 4/8 − 1 = −0.5. The projectile is falling.
- **D2** — Zero slope gives tan θ = 6/12 = 1/2. With b = (6 − 3)/144 = 1/48 per metre, uₓ = √240 = 4√15 m/s.
- **D3** — The straight launch line already runs through the target. Gravity lowers every finite-speed path below it at x = 12 m.
- **E1** — Positive b requires T > 0.3. Rising requires 0.6 − T > 0. Together 0.3 < T < 0.6.
- **E2** — Slopes are +0.2 and −0.2. From uₓ² = gX²/[2(XT − Y)], the speeds are 10√5 and 10 m/s respectively.
- **E3** — Set k = gX²/(2u²). Then kT² − XT + (k + Y) = 0. The boundary for real roots is X² = 4k(k + Y). This gives u² = g(Y + √(X² + Y²)) = 180 m²/s². Thus u = 6√5 m/s at T = 3/2. Check by substitution.

**Exit ticket.** A friend says “At the top the ball stops.” Ask for the component that actually vanishes and a counterexample to the full claim. Give a fresh target-point task the next day. If the sign is wrong, show the tangent and ask for a prediction before repeating D1. Reserve the challenge for students ready for quadratics.

**Release status.** Proposed teaching script, no audio recorded. Check equations, ambiguous wording, pacing and learner feedback with a subject reviewer before release.
