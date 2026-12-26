# Product decisions for the first batch

## Free learning contract

The core class, board, notes, quizzes, explanations, revision and progress must work without a paid plan, an API key or a credit card. Start with an offline-capable, mobile-friendly website and downloadable lessons that work after first access. A teacher-reviewed, versioned script drives the board. A learner who loses connectivity keeps the current lesson and practice.

**Budget for this research pack** — ₹0 in new purchases. No hosted compute, domain, paid model or subscription. Hosting at scale, electricity, human review and voice production still need resources. Track them separately. Never silently activate a paid endpoint.

## The first student journey

- Open a free class as a guest. An account is optional for future sync. Use minimal data. Account controls should include sign-out, session revocation, export and deletion.
- Choose Class 11, JEE goal, target year, available study hours and recovery day. Check prerequisites before assigning a lesson.
- Today shows the next two classes and one practice target. Play, pause, seek, repeat a board step, mute, show the transcript, change speed or bookmark. Keep the board, captions and voice on the same step.
- Select a line or symbol, type a specific doubt and ask for a hint. If a prepared explanation matches, show it instantly. Otherwise offer related worked steps or save the question locally for review. Clearly mark unavailable live assistance.
- After a correct answer, ask for the reason or an unfamiliar variation. After a wrong answer, offer a hint and let the student reveal the full solution. Save the missed skill, never a permanent ability label.
- The student can reschedule. After two missed sessions, check prerequisites and shorten the recovery work with a diagnostic. Keep a rest day and avoid double-loading the following day.

## Options to evaluate before implementation

| Need | First trial | Limitation or test |
|---|---|---|
| Equations | [MathJax](https://github.com/mathjax/MathJax) and semantic HTML, local assets | Check fractions at 320 px, keyboard navigation and spoken maths. |
| Board | SVG graph and line IDs tied to script timestamps | Pause at the exact selected line, replay without losing notes. Add text descriptions. |
| Hinglish narration | Original recordings by a consenting speaker or an installed device voice. Verify [local voice selection](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisVoice/localService). | Voice availability varies. Check pronunciation of “cos squared theta”, units and Hindi speech. Use captions when unavailable. |
| Algebra checks | [SymPy](https://github.com/sympy/sympy) for author-side checks | Validate units, domains and assumptions separately. Keep student input as structured values. |
| Review | [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) to schedule recall | Compare against a simple review calendar. Match workload to the learner. |
| Optional local AI | [WebLLM](https://github.com/mlc-ai/web-llm) on a suitable test device | Check hardware, memory, download size, exact model licence and Hinglish accuracy. Ask before a large download. No compulsory AI download. |

The first release should remain useful with all inference disabled. The AI settings page will list services only after their terms allow the intended school audience. Keep Gemini Developer API out of this school deployment under the [current age requirements](https://ai.google.dev/gemini-api/terms). Other providers remain unapproved until reviewed. A learner's personal key cannot override provider rules.

## Public repository and safety

- Use a dedicated repository. Publish original code, curriculum permitted for release, source references, installation steps, tests, contributor rules and a private vulnerability reporting route. Choose separate code and educational content licences before release.
- Keep credentials, local databases, student work, recordings of students, chat logs and private configuration out of Git. Include placeholder values only. Check repository history before publication and enable [push protection](https://docs.github.com/en/code-security/concepts/secret-security/push-protection).
- Prefer local-only progress for the guest. Before sync, review child privacy, consent, data retention, deletion and access boundaries. Test that one account cannot view or change another account's work.
- For any future permitted hosted integrations, keep secrets server-side with restricted access, redacted logs, rotation and deletion. Follow [OWASP secret management guidance](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html). Obtain explicit consent before changing external destinations. Do not rotate accounts to bypass limits.
- For updates, watch official portals and store a source URL, document date, exam cycle and revision difference. Require review before an update changes a batch or test. No automated monitor is running now.

## Approval sequence

1. Research edition 03 adds April Main Maths and Chemistry and a January key index. Continue with a target-year syllabus comparison, more sessions and independent academic review.
2. Review the desktop and mobile pilot. It uses a short board lesson and on-device progress.
3. Test voice quality and pacing on real student devices before producing a full-length lesson. Mark drafts clearly while academic checks are pending.
4. Expand PCM in batches. Next come Class 12, other streams and exams, then Classes 9–10, 6–8 and 1–5 with age-appropriate teaching. Keep shared topic IDs and separate board, language and exam versions.
5. A public GitHub release follows explicit publication approval and checks for secrets, content rights and documentation.
