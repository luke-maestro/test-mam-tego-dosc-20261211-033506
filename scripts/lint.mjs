// Sprawdzenie składni bez dodatkowych narzędzi: pliki .mjs/.js (node --check), skrypty w plikach .html
// (kompilacja bez uruchamiania) i pliki .json. Kończy się kodem 1 przy pierwszym błędzie z listy.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const korzen = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const POMIN = new Set(["node_modules", ".git", ".autopilot-local", "test-results", "playwright-report", "context"]);

function pliki(folder) {
  const wynik = [];
  for (const wpis of fs.readdirSync(folder, { withFileTypes: true })) {
    if (POMIN.has(wpis.name)) continue;
    const pelna = path.join(folder, wpis.name);
    if (wpis.isDirectory()) wynik.push(...pliki(pelna));
    else wynik.push(pelna);
  }
  return wynik;
}

const bledy = [];
let sprawdzone = 0;

for (const plik of pliki(korzen)) {
  const rozszerzenie = path.extname(plik);
  const nazwa = path.relative(korzen, plik);
  if (rozszerzenie === ".mjs" || rozszerzenie === ".js") {
    sprawdzone++;
    const wynik = spawnSync(process.execPath, ["--check", plik], { encoding: "utf8" });
    if (wynik.status !== 0) bledy.push(`${nazwa}: ${wynik.stderr.trim().split("\n").slice(0, 4).join(" | ")}`);
  } else if (rozszerzenie === ".html") {
    sprawdzone++;
    const tekst = fs.readFileSync(plik, "utf8");
    for (const dopasowanie of tekst.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/gi)) {
      try {
        new vm.Script(dopasowanie[1], { filename: nazwa });
      } catch (blad) {
        bledy.push(`${nazwa}: ${blad.message}`);
      }
    }
  } else if (rozszerzenie === ".json") {
    sprawdzone++;
    try {
      JSON.parse(fs.readFileSync(plik, "utf8"));
    } catch (blad) {
      bledy.push(`${nazwa}: ${blad.message}`);
    }
  }
}

if (bledy.length) {
  for (const b of bledy) console.error(`Błąd składni: ${b}`);
  process.exit(1);
}
console.log(`lint: sprawdzono ${sprawdzone} plików, błędów składni 0`);
