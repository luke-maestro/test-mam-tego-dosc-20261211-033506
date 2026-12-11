import { defineConfig } from "@playwright/test";

// Testy ekranów: Chromium w dwóch rozdzielczościach, komputera 1280×800 i telefonu 390×844.
// Strona idzie z serwera plików z scripts/serwer.mjs na osobnym porcie testów (TEST_PORT, domyślnie 4174),
// żeby nie zderzyć się z `npm run uruchom` na porcie 4173.
const port = Number(process.env.TEST_PORT || 4174);

export default defineConfig({
  testDir: "tests/ekrany",
  outputDir: "test-results",
  reporter: "list",
  fullyParallel: true,
  use: { baseURL: `http://127.0.0.1:${port}` },
  projects: [
    { name: "komputer", use: { browserName: "chromium", viewport: { width: 1280, height: 800 } } },
    {
      name: "telefon",
      use: {
        browserName: "chromium",
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 3,
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
  webServer: {
    command: "node scripts/serwer.mjs",
    env: { PORT: String(port), HOST: "127.0.0.1" },
    url: `http://127.0.0.1:${port}/`,
    reuseExistingServer: false,
    timeout: 15_000,
  },
});
