# Vidyora · free learning, starting with Class 11 JEE

**Classroom pilot 0.5**

The first week introduces Class 11 Physics, Maths and Chemistry. Monday through Wednesday each have two foundation lessons. Each has five topics, worked examples, a notebook activity with a three-step walkthrough for every topic, and 15 numeric questions. Thursday and Friday use four self-study workshops with three Kinematics topics each. Saturday is for review and Sunday is free.

A 90-minute slot is a suggested study budget including reading, writing and solving. The audio consists of short Hindi explanations. The 3 min 36 s Projectile Motion board is a supplementary interactive demo. The materials are original introductory exercises pending academic review. Full syllabus coverage and long-form recorded teaching remain in development.

Open [index.html](index.html) in a modern browser after extracting the whole folder. For a consistent local origin with Node.js installed, run `node serve.mjs` inside this folder, then open [the classroom](http://127.0.0.1:8041/). No package installation, account, key, paid plan or hosted model is required. Stop the optional server with Ctrl+C.

Notes, attempts and study progress are stored in this browser. Use the profile menu to export or clear local work. Anyone using the browser profile may see it. There is no cloud login or sync.

## Narration

Each of the 54 Hindi clips has two versions. Male (hm_omega) is the default. Female (hf_alpha) retains the original summaries. Change voice under the audio player or use Change voice in Kinematics. The choice is saved in this browser. Kinematics also accepts installed voices. English board narration needs a local English voice.

Both sets of MP3s are synthetic and were generated locally using [Kokoro ONNX](https://github.com/thewh1teagle/kokoro-onnx) and the [Hindi voice models](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md). No model needs to run in the browser. The new narration scripts are in [teacher.json](narration/teacher.json). The prefixes c, k and b refer to foundation topics, Kinematics topics and board cues respectively, all starting at zero.

Contributors can render a preview locally using [render.py](narration/render.py) with kokoro-onnx 0.7.0, imageio-ffmpeg, NumPy, ONNX Runtime and the matching Kokoro v1.0 model and voices files. For example, run `python narration/render.py path/to/model.onnx path/to/voices.bin path/to/previews c4`. Review pronunciation and pacing before copying an MP3 into audio/teacher. Keep the weights and local preview folder outside the repository.

## Optional local tutor

The public classroom requires no account, external model or key. The projectile board uses prepared responses. To enable questions on the six foundation lessons, run a trusted local model with an OpenAI-compatible chat completions endpoint at 127.0.0.1 on port 11434 or 1234. Local inference uses your hardware. With Node.js 22 or later, set the exact model identifier in PowerShell and start the local server.

```powershell
$env:VIDYORA_MODEL = "your-model-name"
$env:VIDYORA_PORT = "11434"
node serve.mjs
```

Open http://127.0.0.1:8041/#api to test a question. If the local model requires authentication, supply VIDYORA_API_KEY through the server process environment only. Never commit secrets. Only the lesson context and submitted question accompany the tutor prompt. Notes and saved progress stay in the browser. Verify answers independently. External provider routing and automatic switching are not included.

## Start here

**New research** — [Maths and Chemistry analysis](research/MATHS-CHEMISTRY.md) · [450 question tags](research/main-maths-chemistry.csv) · [January key index](research/january-key-index.csv).

[Main Physics analysis and shift counts](research/PHYSICS.md) · [225 question tags](research/main-physics.csv) · [Worked motion questions from 2020–26](research/MOTION.md) · [37-unit Advanced comparison](curriculum/ADVANCED-MAP.md) · [24 original practice tasks with Hinglish hints](curriculum/MOTION-PRACTICE.md).

For a first trial, solve K9 A and B before reading the 2022 Advanced example. Explain why the ascent and descent times differ. Then try the K10 class below.

1. [Try the sample classroom](curriculum/KINEMATICS.md) — a 60-minute projectile lesson, English board steps, Hinglish narration, a worked doubt and 15 original questions with solutions.
2. [Explore the Class 11 curriculum](curriculum/CLASS-11.md) — 14 Physics, 9 Chemistry and 14 Maths planning units with a two-week sample timetable.
3. [Read the exam analysis](research/README.md) — how actual questions influence teaching and scoring.
4. [Open the paper inventory](research/main-shifts.csv), [Main question index](research/main-index.csv) or [Advanced Physics tags](research/advanced-physics.csv). The CSVs work in a spreadsheet without any server.
5. [Review the cost, privacy and release plan](PLAN.md).

## Boundary of this release

The school grouping uses CBSE 2026–27 as one reference. The NTA Main syllabus is the 2027 version. The provisional Advanced comparison uses 2026. Historical material covers April 2026 Main, both 2026 Advanced Physics sections and selected earlier Advanced examples. Confirm the target-year documents before publishing a batch. Independent academic review and broader paper coverage remain open. No student records or API keys are needed to read this pack.

The future platform should support Classes 1 through 12, school-only paths, multiple boards and Indian entrance and recruitment pathways. Class 11 JEE is the first teaching project. All other routes remain planned until their content is ready.

## Contribute

To suggest a correction, include the file, question ID, assumptions, independent derivation and source link. Use original examples. Never include credentials, personal student details or third-party paper scans. Report sensitive issues privately to the maintainer. Run `node --test checks.test.mjs` to check package integrity.

The [MIT licence](LICENSE) covers original project code and accompanying original materials. External exam documents and third-party sources retain their own rights. Vidyora is an independent educational project.
