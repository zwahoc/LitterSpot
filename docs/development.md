# Local development

## Install

Use Node.js 22 with npm, Python 3.12 and a JDK of version 21 or newer. Install FFmpeg and FFprobe on your system path for video workflows. The root npm workspace contains both the backend and frontend, including the Firebase CLI. You need internet access to install dependencies and download Firebase emulator components on first use.

Run these commands from the repository root on macOS or Linux.

```sh
npm ci --ignore-scripts
python3.12 -m venv .venv
.venv/bin/python -m pip install -r ai-service/requirements.txt
npm run start:emulator
```

On Windows, use PowerShell and the Python launcher.

```powershell
npm ci --ignore-scripts
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r ai-service/requirements.txt
npm run start:emulator
```

Review the [security notes](security.md#local-evaluation) before starting the stack on a shared network. Keep the virtual environment at `.venv`. The launcher resolves its Python executable there. The npm lockfile pins JavaScript dependencies. Several Python dependencies are unpinned, so installations may vary over time.

## Local services

| Service | Local address |
| --- | --- |
| Web app | [127.0.0.1:5173](http://127.0.0.1:5173) |
| Node API | [Liveness check](http://127.0.0.1:3000/api/health/live) |
| Vision service | [Model status](http://127.0.0.1:8000/health) |
| Firebase Emulator UI | [127.0.0.1:4100](http://127.0.0.1:4100) |
| Firestore and Auth emulators | 127.0.0.1 on ports 8180 and 9199 respectively |

The launcher sets the project to `demo-litterspot` and the database to `(default)`. Leave cloud environment files unset. Wait for the local login message before opening the [walkthrough](demo-guide.md). If a port is occupied, stop the conflicting service or use a separate environment.

Run `npm stop` in a second terminal from the same checkout. On macOS and Linux this exports Auth and Firestore data under `.local/firebase-emulator-data` before stopping services. Media lives in `.local/emulator-media`. The Windows stop script path does not perform the same export. Treat local data as disposable and keep the entire `.local` directory private.

## Optional capabilities

**Vision.** The repository contains the inference code and [model registry](../models/model-registry.json). The four original weight files are excluded. If you have authorized copies, place them at the paths listed in the [model card](model-card.md), compare their SHA-256 checksums and restart. Check the model flags on the vision health endpoint. A running server alone does not establish inference readiness.

**Assignment.** Automatic assignment uses a local Ollama server by default with the model `qwen3.5:4b`. An unavailable provider can leave alerts waiting. Leave `GEMINI_API_KEY` unset to avoid the external provider fallback. To run the interface without background assignment, set `ORCHESTRATOR_WORKER_ENABLED=false` before starting the emulator. See [orchestration](orchestrator.md) for eligibility and retries.

**Cloud integration.** The separate `npm start` launcher expects a configured Firebase project, matching backend and client settings, credentials and initialized records. The environment templates describe the required fields. Keep service-account files outside the repository. Historical migration and reset tools are environment-specific administrative utilities and are unnecessary for local use.

See [testing](testing.md) for automated checks and [configuration](configuration.md) for individual settings.
