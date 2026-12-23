import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
    restoreMocks: true,
    // Component imports initialize Firebase even when the API is mocked.
    env: {
      VITE_FIREBASE_API_KEY: "emulator",
      VITE_FIREBASE_AUTH_DOMAIN: "demo-litterspot.firebaseapp.com",
      VITE_FIREBASE_PROJECT_ID: "demo-litterspot",
      VITE_FIREBASE_STORAGE_BUCKET: "demo-litterspot.appspot.com",
      VITE_FIREBASE_MESSAGING_SENDER_ID: "123",
      VITE_FIREBASE_APP_ID: "local-emulator",
      VITE_FIREBASE_AUTH_EMULATOR_URL: "http://127.0.0.1:9299",
      VITE_FIRESTORE_EMULATOR_HOST: "127.0.0.1",
      VITE_FIRESTORE_EMULATOR_PORT: "8280",
    },
  },
});
