import { defineConfig, devices } from "@playwright/test";

// Smoke tests run against the production build (`npm run build`), served by `vite preview`.
// Set BASE_URL to test another server (for example a Vercel preview URL) instead.
const PORT = 4173;
const baseURL = process.env.BASE_URL ?? `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "tests",
  // 3D pages render with software WebGL in headless browsers, so allow time and limit parallel tabs.
  timeout: 120_000,
  fullyParallel: true,
  workers: process.env.CI ? 2 : 3,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: {
    baseURL,
    trace: "retain-on-failure",
    // On a Windows machine, draw WebGL with the real GPU (headless Chromium otherwise falls back
    // to SwiftShader, which is far too slow for the /for-schools 3D journey at desktop size).
    launchOptions: process.platform === "win32" && !process.env.CI
      ? { args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"] }
      : {},
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "tablet", use: { ...devices["Desktop Chrome"], viewport: { width: 820, height: 1180 }, hasTouch: true } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: `npx vite preview --port ${PORT} --strictPort`,
        url: baseURL,
        reuseExistingServer: !process.env.CI,
      },
});
