import { readFileSync } from "node:fs";

const scene = process.argv[2];
const allowedScenes = new Set(["clean", "dirty"]);

if (!allowedScenes.has(scene)) {
  throw new Error("Choose a scene: npm run demo:scene:clean or npm run demo:scene:dirty");
}

const apiUrl = new URL(process.env.LITTERSPOT_API_URL ?? "http://127.0.0.1:3000");
const authUrl = new URL(process.env.LITTERSPOT_AUTH_EMULATOR_URL ?? "http://127.0.0.1:9199");
const loopbackHosts = new Set(["127.0.0.1", "localhost", "[::1]"]);

if (apiUrl.protocol !== "http:" || !loopbackHosts.has(apiUrl.hostname) || authUrl.protocol !== "http:" || !loopbackHosts.has(authUrl.hostname)) {
  throw new Error("Scene shortcuts require the local Node API and a loopback emulator URL.");
}

if (process.env.LITTERSPOT_AUTH_MODE && process.env.LITTERSPOT_AUTH_MODE !== "emulator") {
  throw new Error("Scene shortcuts only support Firebase Auth Emulator.");
}
const loginUrl = new URL("/identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=emulator", authUrl);
const cameraId = process.env.LITTERSPOT_DEMO_CAMERA_ID;
if (!cameraId) throw new Error("Set LITTERSPOT_DEMO_CAMERA_ID to a registered local camera with demo scenes.");
const sceneKey = scene === "clean"
  ? process.env.LITTERSPOT_DEMO_CLEAN_SCENE ?? "clean"
  : process.env.LITTERSPOT_DEMO_DIRTY_SCENE ?? "dirty";
const { supervisor: { email, password } } = JSON.parse(
  readFileSync(new URL("../.local/demo-accounts.json", import.meta.url), "utf8"),
);
async function responseBody(response) {
  const text = await response.text();
  try { return JSON.parse(text); } catch { return { error: text || `HTTP ${response.status}` }; }
}

let login;
try {
  login = await fetch(loginUrl, {
    method: "POST", redirect: "error",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email, password, returnSecureToken: true }),
  });
} catch {
  throw new Error("Firebase Authentication is unavailable. Start the local emulator.");
}

const loginBody = await responseBody(login);
if (!login.ok || typeof loginBody.idToken !== "string") {
  throw new Error(`Root login failed: ${loginBody.error?.message ?? loginBody.error ?? login.status}`);
}

let selected;
try {
  selected = await fetch(new URL(`/api/development/cameras/${encodeURIComponent(cameraId)}/scenes/${encodeURIComponent(sceneKey)}/select`, apiUrl), {
    method: "POST", redirect: "error",
    headers: { authorization: `Bearer ${loginBody.idToken}` },
  });
} catch {
  throw new Error("LitterSpot API is not running. Run npm run start:emulator.");
}

const selectedBody = await responseBody(selected);
if (!selected.ok) {
  const detail = selectedBody.error ?? selected.status;
  const hint = detail === "Scene does not match this Camera Registration."
    ? " Re-register the clean and dirty scenes after changing Camera regions."
    : "";
  throw new Error(`Scene switch failed: ${detail}${hint}`);
}

console.log(`Local camera switched to ${scene.toUpperCase()}.`);
console.log(`Playback generation: ${selectedBody.generation}`);
