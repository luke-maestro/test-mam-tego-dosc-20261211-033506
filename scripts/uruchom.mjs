// Uruchomienie lokalne Dziennika biegów: `npm run uruchom`.
// 1. sprawdza wymagania komputera (Node.js 24 lub nowszy, strona w public/),
// 2. nie ma lokalnych usług do uruchomienia (aplikacja bez bazy i bez kont) ani zmiennych z plików dostępów,
// 3. sprawdza, czy port jest wolny, a gdy zajął go inny projekt, wypisuje polecenie, które go zwalnia albo omija,
// 4. uruchamia stronę: port ze zmiennej PORT (domyślnie 4173), adres ze zmiennej HOST (domyślnie 127.0.0.1).
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { spawnSync } from "node:child_process";
import {
  KORZEN, PUBLIC, NAGLOWEK, ZNACZNIK, sluchaj, portZeSrodowiska, hostZeSrodowiska,
} from "./serwer.mjs";

const WYMAGANY_NODE = 24;

function wymagania() {
  const problemy = [];
  const glowna = Number(process.versions.node.split(".")[0]);
  if (glowna < WYMAGANY_NODE) {
    problemy.push(
      `Potrzebny jest Node.js ${WYMAGANY_NODE} lub nowszy, a jest ${process.versions.node}. ` +
        "Zainstaluj wersję z mise.toml poleceniem: mise install",
    );
  }
  if (!fs.existsSync(path.join(PUBLIC, "index.html"))) {
    problemy.push("Brakuje public/index.html: to jest strona aplikacji. Przywróć ją z gita: git checkout -- public");
  }
  return problemy;
}

// Pyta program na zajętym porcie, czym jest: nasza aplikacja z tego folderu, z innego folderu, czy coś innego.
function ktoZajmujePort(host, port) {
  const adres = host === "0.0.0.0" || host === "::" ? "127.0.0.1" : host;
  return new Promise((resolve) => {
    const zadanie = http.request({ host: adres, port, method: "HEAD", path: "/", timeout: 1500 }, (odp) => {
      odp.resume();
      const znacznik = odp.headers[NAGLOWEK];
      resolve(znacznik === undefined ? "inny-program" : znacznik === ZNACZNIK ? "ten-folder" : "inny-folder");
    });
    zadanie.on("timeout", () => zadanie.destroy());
    zadanie.on("error", () => resolve("inny-program"));
    zadanie.end();
  });
}

// Numer procesu, który słucha na porcie: z /proc na Linuksie, a gdzie jest /proc brak, przez lsof. null, gdy nie wiadomo.
function procesNaPorcie(port) {
  try {
    const hex = port.toString(16).toUpperCase().padStart(4, "0");
    const inody = new Set();
    for (const tabela of ["/proc/net/tcp", "/proc/net/tcp6"]) {
      if (!fs.existsSync(tabela)) continue;
      for (const linia of fs.readFileSync(tabela, "utf8").split("\n").slice(1)) {
        const pola = linia.trim().split(/\s+/);
        if (pola.length > 9 && pola[3] === "0A" && pola[1].endsWith(":" + hex)) inody.add(pola[9]);
      }
    }
    if (inody.size) {
      for (const pid of fs.readdirSync("/proc").filter((n) => /^\d+$/.test(n))) {
        let deskryptory = [];
        try {
          deskryptory = fs.readdirSync(`/proc/${pid}/fd`);
        } catch {
          continue;
        }
        for (const fd of deskryptory) {
          try {
            const cel = fs.readlinkSync(`/proc/${pid}/fd/${fd}`);
            const m = cel.match(/^socket:\[(\d+)\]$/);
            if (m && inody.has(m[1])) return Number(pid);
          } catch {
            // deskryptor zniknął albo nie mam do niego prawa
          }
        }
      }
    }
  } catch {
    // przechodzę do lsof
  }
  const wynik = spawnSync("lsof", ["-ti", `tcp:${port}`, "-sTCP:LISTEN"], { encoding: "utf8" });
  const pid = Number((wynik.stdout || "").split("\n")[0]);
  return Number.isInteger(pid) && pid > 0 ? pid : null;
}

async function wolnyPort(host, od) {
  for (let port = od + 1; port < od + 50 && port <= 65535; port++) {
    try {
      const proba = await sluchaj({ host, port });
      await new Promise((r) => proba.close(r));
      return port;
    } catch {
      // zajęty, próbuję następny
    }
  }
  return null;
}

async function main() {
  const problemy = wymagania();
  if (problemy.length) {
    for (const p of problemy) console.error(`Wymaganie niespełnione: ${p}`);
    return 1;
  }

  let port;
  try {
    port = portZeSrodowiska();
  } catch (blad) {
    console.error(blad.message);
    return 1;
  }
  const host = hostZeSrodowiska();

  let serwer;
  try {
    serwer = await sluchaj({ host, port });
  } catch (blad) {
    if (blad.code !== "EADDRINUSE") {
      console.error(`Nie mogę uruchomić strony na ${host}:${port}: ${blad.message}`);
      return 1;
    }
    const kto = await ktoZajmujePort(host, port);
    const adres = `http://${host === "0.0.0.0" || host === "::" ? "127.0.0.1" : host}:${port}/`;
    if (kto === "ten-folder") {
      console.log(`Dziennik biegów już działa z tego folderu: ${adres}`);
      return 0;
    }
    const inny = await wolnyPort(host, port);
    console.error(
      kto === "inny-folder"
        ? `Port ${port} zajmuje Dziennik biegów uruchomiony z innego folderu (inna kopia kodu, ma własne dane).`
        : `Port ${port} zajmuje inny program albo inny projekt.`,
    );
    const pid = procesNaPorcie(port);
    console.error(
      pid
        ? `Zwolnij port (zatrzyma ten program, proces ${pid}):  kill ${pid}`
        : `Nie ustaliłem, który proces zajmuje port ${port}. Zakończ ten program ręcznie albo użyj innego portu.`,
    );
    if (inny) console.error(`Albo uruchom na wolnym porcie:  PORT=${inny} npm run uruchom`);
    return 1;
  }

  const adres = `http://${host}:${port}/`;
  console.log(`Dziennik biegów działa: ${adres}  (Ctrl+C kończy; folder ${path.basename(KORZEN)}, znacznik ${ZNACZNIK})`);
  for (const sygnal of ["SIGINT", "SIGTERM"]) process.on(sygnal, () => serwer.close(() => process.exit(0)));
  return null; // serwer trzyma proces przy życiu
}

const kod = await main();
if (kod !== null) process.exit(kod);
