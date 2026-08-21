import { defineConfig } from "@playwright/test";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const backendDataFile = join(
  mkdtempSync(join(tmpdir(), "game-review-e2e-")),
  "db.json",
);

export default defineConfig({
  testDir: "./e2e",
  timeout: 60_000,
  retries: process.env.CI ? 1 : 0,
  use: {
    baseURL: "http://localhost:3000",
  },
  webServer: [
    {
      command: "node dist/main",
      cwd: "../game-backend",
      url: "http://localhost:3001/api/games",
      reuseExistingServer: !process.env.CI,
      timeout: 60_000,
      stdout: "pipe",
      stderr: "pipe",
      env: {
        DATA_FILE_PATH: backendDataFile,
        PORT: "3001",
      },
    },
    {
      command: "npm run dev",
      url: "http://localhost:3000",
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
      stdout: "pipe",
      stderr: "pipe",
      env: {
        NEXT_PUBLIC_API_URL: "http://localhost:3001/api",
      },
    },
  ],
});
