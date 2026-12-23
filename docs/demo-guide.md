# Explore the local demo

Follow [local setup](development.md) and wait until the launcher reports that the logins are ready. Open the ignored `.local/demo-accounts.json` file locally. It contains an email and generated password for each role. The passwords change each time the stack starts.

1. Sign in as **supervisor** at [the local app](http://127.0.0.1:5173). This account has root authority for the single demo site.
2. Open Site Administration. Inspect the initial map dimensions and try drafting a zone. A draft is separate from the published map revision.
3. Open Cameras and Work. A new installation starts without cameras, cleaners, recordings or work orders. The illustrative background is independent of the site's saved geometry.
4. Use a separate browser session for **admin**. Inspect the site list and the platform-level controls available to this role.
5. Run `npm stop` from another terminal in this checkout when finished.

## Camera scenarios

Use only media you have permission to process. A full demonstration needs a published map, configured camera, registration, appropriate media, vision weights and an available cleaner. The clean and dirty shortcuts require scenes already registered for that same camera. They do not create footage or simulate detections.

Set `LITTERSPOT_DEMO_CAMERA_ID` to your local camera ID before running `npm run demo:scene:dirty` or `npm run demo:scene:clean`. These commands use the local supervisor login and refuse cloud authentication. Changing the registration can invalidate saved scenes.

For an example that requires no recordings, see the [camera scene tests](../backend/src/cameraScenes.integration.test.ts) and the [assignment tests](../task-assignment-llm/tests/).
