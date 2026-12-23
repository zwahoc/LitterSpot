# Verification

Run the [installation steps](development.md) first. Use the repository root and keep cloud credentials unset. The emulator test command starts its own disposable services on ports 8280 and 9299.

| Check | Command |
| --- | --- |
| Backend TypeScript build | `npm --workspace=backend run build` |
| Frontend TypeScript and Vite build | `npm --workspace=frontend run build` |
| Backend unit tests | `npm --workspace=backend run test` |
| Frontend unit tests | `npm --workspace=frontend run test` |
| AI contracts and pipeline tests | `.venv/bin/python -m unittest discover -s ai-service/tests` |
| Assignment tools and provider contracts | `npm run test:assignment` |
| Auth, Firestore and API integration | `npm run test:emulator` |

On Windows substitute `.\.venv\Scripts\python.exe` for `.venv/bin/python`. The assignment command calls `python3` on Unix and `python` on Windows. Activate the virtual environment first if those commands select another installation.

Backend unit tests skip integration cases until the emulator suite sets both Firebase hosts. The integration runner executes each file in sequence, then checks system-event recovery. Frontend tests use local Firebase configuration in Vitest. AI tests use controlled inputs and doubles, so they can run without the original weight files.

## Additional checks

- [Local walkthrough](demo-guide.md) covers startup and sign-in. Verify both roles and the API health endpoint.
- Live inference and synchronized playback need compatible weights and licensed input media. The separate browser scripts expect a locally installed Playwright harness and a prepared camera test environment. They are outside the automated suite.
- `npm run test:assignment:model` and `npm run demo:assignment` make real model requests. The latter uses disposable JSON records. Both require a provider and may call an external fallback if configured.

The automated checks do not measure model accuracy or establish readiness for a live deployment.
