// Przygotowuje środowisko, którego szukają polecenia sprawdzające i testy: zależności w node_modules
// (npm ci z package-lock.json, tylko gdy ich brak albo lista się zmieniła) i, z opcją --przegladarka,
// Chromium dla Playwrighta (bez roota; gdy jest już zainstalowany, polecenie nic nie pobiera).
import { spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const korzen = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const npx = process.platform === "win32" ? "npx.cmd" : "npx";
const opcje = { cwd: korzen, stdio: "inherit", shell: process.platform === "win32" };

function skrot() {
  const h = crypto.createHash("sha256");
  for (const plik of ["package.json", "package-lock.json"]) h.update(fs.readFileSync(path.join(korzen, plik)));
  return h.digest("hex");
}

function uruchom(program, argumenty) {
  const wynik = spawnSync(program, argumenty, opcje);
  if (wynik.status !== 0) {
    console.error(`Polecenie nie przeszło: ${program} ${argumenty.join(" ")}`);
    process.exit(wynik.status ?? 1);
  }
}

const stempel = path.join(korzen, "node_modules", ".przygotowano");
const aktualny = skrot();
if (!fs.existsSync(stempel) || fs.readFileSync(stempel, "utf8") !== aktualny) {
  uruchom(npm, ["ci", "--no-audit", "--no-fund"]);
  fs.writeFileSync(stempel, aktualny);
}

if (process.argv.includes("--przegladarka")) {
  uruchom(npx, ["--no-install", "playwright", "install", "chromium"]);
}
