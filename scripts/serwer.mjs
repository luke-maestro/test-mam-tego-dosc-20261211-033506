// Prosty serwer plików dla folderu public/: bez budowania, bez bazy, bez zależności.
// Port bierze ze zmiennej PORT (domyślnie 4173), adres ze zmiennej HOST (domyślnie tylko 127.0.0.1).
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

export const KORZEN = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const PUBLIC = path.join(KORZEN, "public");
export const DOMYSLNY_PORT = 4173;
export const DOMYSLNY_HOST = "127.0.0.1";
// Nagłówek z krótkim skrótem folderu roboczego: po nim uruchomienie lokalne odróżnia tę aplikację
// z tego folderu od innego programu albo od kopii w innym folderze, która zajęła ten sam port.
export const NAGLOWEK = "x-dziennik-biegow";
export const ZNACZNIK = crypto.createHash("sha256").update(KORZEN).digest("hex").slice(0, 8);

const TYPY = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".webmanifest": "application/manifest+json",
  ".txt": "text/plain; charset=utf-8",
};

export function portZeSrodowiska(env = process.env) {
  if (env.PORT === undefined || env.PORT === "") return DOMYSLNY_PORT;
  const port = Number(env.PORT);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`Zmienna PORT ma wartość „${env.PORT}”, a powinna być liczbą od 1 do 65535.`);
  }
  return port;
}

export function hostZeSrodowiska(env = process.env) {
  return env.HOST ? env.HOST : DOMYSLNY_HOST;
}

function sciezkaPliku(url) {
  let sciezka;
  try {
    sciezka = decodeURIComponent(new URL(url, "http://localhost").pathname);
  } catch {
    return null;
  }
  if (sciezka.includes("\0")) return null;
  const plik = path.resolve(PUBLIC, "." + sciezka);
  if (plik !== PUBLIC && !plik.startsWith(PUBLIC + path.sep)) return null;
  return plik;
}

export function obsluz(zadanie, odpowiedz) {
  const naglowki = { [NAGLOWEK]: ZNACZNIK, "cache-control": "no-store" };
  if (zadanie.method !== "GET" && zadanie.method !== "HEAD") {
    odpowiedz.writeHead(405, { ...naglowki, allow: "GET, HEAD" });
    odpowiedz.end();
    return;
  }
  let plik = sciezkaPliku(zadanie.url ?? "/");
  if (plik && fs.existsSync(plik) && fs.statSync(plik).isDirectory()) plik = path.join(plik, "index.html");
  if (!plik || !fs.existsSync(plik) || !fs.statSync(plik).isFile()) {
    odpowiedz.writeHead(404, { ...naglowki, "content-type": "text/plain; charset=utf-8" });
    odpowiedz.end(zadanie.method === "HEAD" ? undefined : "Nie ma takiej strony.\n");
    return;
  }
  const tresc = fs.readFileSync(plik);
  odpowiedz.writeHead(200, {
    ...naglowki,
    "content-type": TYPY[path.extname(plik).toLowerCase()] ?? "application/octet-stream",
    "content-length": tresc.length,
  });
  odpowiedz.end(zadanie.method === "HEAD" ? undefined : tresc);
}

// Zwraca działający serwer albo odrzuca obietnicę z błędem nasłuchu (np. EADDRINUSE).
export function sluchaj({ host = hostZeSrodowiska(), port = portZeSrodowiska() } = {}) {
  return new Promise((resolve, reject) => {
    const serwer = http.createServer(obsluz);
    serwer.once("error", reject);
    serwer.listen(port, host, () => {
      serwer.off("error", reject);
      resolve(serwer);
    });
  });
}

// Uruchomienie wprost (`node scripts/serwer.mjs`), np. przez testy ekranów.
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const host = hostZeSrodowiska();
    const port = portZeSrodowiska();
    const serwer = await sluchaj({ host, port });
    console.log(`Serwer plików public/ słucha na http://${host}:${port}/`);
    for (const sygnal of ["SIGINT", "SIGTERM"]) process.on(sygnal, () => serwer.close(() => process.exit(0)));
  } catch (blad) {
    console.error(`Serwer nie ruszył: ${blad.message}`);
    process.exit(1);
  }
}
