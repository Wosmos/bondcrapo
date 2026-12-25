import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { defineConfig, devices } from "@playwright/test";

/**
 * Price and data source pages end to end. Runs the web app against the recorded
 * snapshot (no database, no network):
 *
 *   bun run --cwd apps/web playwright test -c src/features/prices/e2e/playwright.config.ts
 *
 * Set PRICES_E2E_BASE_URL to test an already running server instead (for example `next start`).
 */
// Playwright loads this config as CommonJS, so __dirname is available.
const webRoot = resolve(__dirname, "../../../..");
const snapshot = resolve(__dirname, "snapshot.json");
const external = process.env.PRICES_E2E_BASE_URL;
const port = 3106;

export default defineConfig({
  testDir: ".",
  testMatch: /.*\.e2e\.ts$/,
  timeout: 120_000,
  expect: { timeout: 15_000 },
  workers: 1,
  outputDir: join(tmpdir(), "bondcheck-prices-e2e"),
  reporter: [["list"]],
  use: { baseURL: external ?? `http://localhost:${port}`, trace: "off" },
  projects: [{ name: "mobile-chromium", use: { ...devices["Pixel 7"] } }],
  webServer: external
    ? undefined
    : {
        command: `bunx next dev --port ${port}`,
        cwd: webRoot,
        port,
        timeout: 240_000,
        reuseExistingServer: false,
        env: { PRICES_FIXTURE_FILE: snapshot, NEXT_TELEMETRY_DISABLED: "1" },
      },
});
