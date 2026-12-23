<div align="center">
  <h1>LitterSpot</h1>
  <p><strong>Spot a spill, send a cleaner and check that the area is clear.</strong></p>
  <p align="center">
    <img alt="React 19.2.7" src="https://img.shields.io/badge/React-19.2.7-087EA4">
    <img alt="TypeScript 5.9.3" src="https://img.shields.io/badge/TypeScript-5.9.3-3178C6">
    <img alt="Node.js 22" src="https://img.shields.io/badge/Node.js-22-32764B">
    <img alt="Python 3.12" src="https://img.shields.io/badge/Python-3.12-356A95">
    <img alt="Firebase JS SDK 12.17.1" src="https://img.shields.io/badge/Firebase%20JS-12.17.1-C65D08">
    <br>
    <a href="docs/ai-pipeline.md"><img alt="Vision with PyTorch and YOLO" src="https://img.shields.io/badge/vision-PyTorch%20%2B%20YOLO-E04426"></a>
    <a href="docs/development.md#install"><img alt="Setup for macOS, Windows and Linux" src="https://img.shields.io/badge/setup-macOS%20%7C%20Windows%20%7C%20Linux-555"></a>
    <a href="LICENSE"><img alt="GNU AGPL v3" src="https://img.shields.io/badge/licence-AGPL--3.0-2ea44f"></a>
  </p>
</div>

At a busy venue, a camera can show a spill without telling a supervisor who is on the way. We built LitterSpot as a university team project to connect each alert to a location, an assigned cleaner and a record of the cleanup.

[![LitterSpot supervisor dashboard with the Atrium selected on a six-zone park map, a critical floor spill at the west entrance and Maya Reed assigned to clean it](docs/screenshots/supervisor.png)](docs/screenshots/supervisor.png)

*The Atrium has a critical spill, and Maya Reed has the assignment. All screenshots use fictional data in the running app. The incidents were simulated with the cameras offline.*

**Jeremy Chin’s contribution** included the Node.js backend, Firestore migration, site maps, camera lifecycle, delayed video playback, assignment and review workflows, analytics and integration tests. [Meet the team](CONTRIBUTORS.md)

## From alert to cleanup

1. **Locate the spill.** The vision service checks whether a suspected spill falls inside the walkable area. The backend compares recent observations before raising an alert for that camera and zone.
2. **Assign the work.** A supervisor can choose a cleaner or let the assignment service recommend a pairing. Maya receives the west entrance task in her mobile browser.
3. **Check the result.** Once Maya marks the job done, the system can check fresh camera samples. A supervisor can review inconclusive evidence and request another pass.

<p align="center">
  <a href="docs/screenshots/cleaner-home.png"><img src="docs/screenshots/cleaner-home.png" width="42%" alt="Maya’s mobile home screen shows her shift and the critical spill assignment"></a>
  <a href="docs/screenshots/task-location.png"><img src="docs/screenshots/task-location.png" width="42%" alt="The work order gives cleanup instructions and pins the west entrance on the Atrium map"></a>
</p>

<p align="center"><em>Maya opens the spill assignment and finds the west entrance on the map.</em></p>

<details>
<summary><strong>Where would another bin help?</strong></summary>

Supervisors can compare zones by foot traffic, completed cleaning jobs and bin service alerts. The ranking gives each factor equal weight and shows how many days of observations support the score.

[![Bin placement analysis ranks the Atrium first and shows all three contributing factors over 30 simulated days](docs/screenshots/bin-priorities.png)](docs/screenshots/bin-priorities.png)

*Thirty days of simulated activity. The scores help prioritise a site inspection. They do not measure the effect of adding a bin.*

</details>

## What happens if two jobs need the same cleaner?

A cleaner can take another job while the assignment model is deciding. The model chooses from eligible alert and cleaner pairs. Node then checks the current records and reserves the cleaner in the same Firestore transaction that creates the work order.

If another job has already claimed that cleaner, Node excludes them and asks again. This can add a round trip, but it prevents double booking. The [integration test](backend/src/orchestrator.integration.test.ts) exercises that conflict with a simulated provider.

The [React and TypeScript interface](frontend/src/) talks to [Express](backend/src/). Firebase handles identity and Firestore holds operational records. The Node host stores evidence files and sends sampled frames to a [FastAPI service](ai-service/app/) running PyTorch and Ultralytics.

[System architecture](docs/architecture.md) · [Assignment design](docs/adr/0003-orchestrator-selects-assignment-pair.md) · [Keeping video overlays in sync](docs/adr/0005-detail-only-delayed-analyzed-playback.md)

## Try it locally

Use Node.js 22 with npm, Python 3.12, Java 21 or newer, FFmpeg and FFprobe. The Firebase emulators need no cloud account. Use a trusted network and restrict access to port 3000 because of a [known upload dependency issue](docs/security.md#local-evaluation).

From the repository root on macOS or Linux, run the following commands. [Windows setup](docs/development.md#install) is also documented.

```sh
npm ci --ignore-scripts
python3.12 -m venv .venv
. .venv/bin/activate
python -m pip install -r \
  ai-service/requirements.txt
npm run start:emulator
```

Open [LitterSpot](http://127.0.0.1:5173) and sign in with the supervisor credentials generated in `.local/demo-accounts.json`. Open **Site Administration** and draft a zone. Run `npm stop` in a second terminal when finished.

**A fresh installation starts with an empty site.** The screenshot scenario, recordings and weights are excluded. The vision service reports `degraded` until you supply [compatible models](docs/model-card.md). Automatic assignment needs a [configured provider](docs/development.md#optional-capabilities) such as Ollama.

## Verification

Both builds and **509 automated tests** passed in a local macOS run with Node.js 22, Python 3.12 and Java 24.

| Suite | Passed |
| --- | ---: |
| Backend unit tests | 142 |
| Frontend unit tests | 149 |
| Firebase emulator integration | 181 |
| Vision contracts and pipeline | 25 |
| Assignment tools and providers | 12 |

The checks used local emulators and simulated model responses. They did not measure detection accuracy or exercise a live assignment provider. [Run the checks](docs/testing.md)

## Team and licence

Built by Jeremy Chin, Cstan0824, Melissa and Wa1tonGan. See [individual contributions](CONTRIBUTORS.md), the [local walkthrough](docs/demo-guide.md) and the [documentation index](docs/README.md).

This version of LitterSpot is licensed under the [GNU Affero General Public License v3.0](LICENSE). The original team code retains its [MIT notice](LICENSE-MIT). See [changes and third-party terms](NOTICE.md) for the scope of this release.
