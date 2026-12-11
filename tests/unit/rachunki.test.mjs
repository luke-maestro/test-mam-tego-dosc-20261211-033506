// Rachunki strony (tempo na kilometr, tydzień od poniedziałku, suma tygodnia) bez przeglądarki:
// skrypt ze strony public/index.html działa w piaskownicy node:vm z atrapą dokumentu.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const korzen = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

function wczytajStrone() {
  const html = fs.readFileSync(path.join(korzen, "public", "index.html"), "utf8");
  const skrypt = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const elementy = {};
  const nowyElement = () => ({
    value: "",
    textContent: "",
    innerHTML: "",
    children: [],
    appendChild(dziecko) {
      this.children.push(dziecko);
    },
    addEventListener() {},
  });
  const document = {
    getElementById: (id) => (elementy[id] ??= nowyElement()),
    createElement: nowyElement,
  };
  const kontekst = vm.createContext({ document });
  vm.runInContext(skrypt, kontekst);
  return { kontekst, elementy };
}

test("tempo: 5,2 km w 28:36 to 5:30 min/km", () => {
  const { kontekst } = wczytajStrone();
  assert.equal(kontekst.tempo(5.2, kontekst.parsujCzas("28:36")), "5:30");
  assert.equal(kontekst.tempo(10, kontekst.parsujCzas("1:00:00")), "6:00");
});

test("czas i dystans: poprawne i niepoprawne wpisy", () => {
  const { kontekst } = wczytajStrone();
  assert.equal(kontekst.parsujCzas("28:36"), 1716);
  assert.equal(kontekst.parsujCzas("1:02:03"), 3723);
  for (const zly of ["", "abc", "0:00", "28", "1:2:3:4", "-5:00"]) assert.equal(kontekst.parsujCzas(zly), null, zly);
  assert.equal(kontekst.parsujDystans("5,2"), 5.2);
  assert.equal(kontekst.parsujDystans("8"), 8);
  for (const zly of ["", "abc", "0", "-1"]) assert.equal(kontekst.parsujDystans(zly), null, zly);
});

test("tydzień liczony od poniedziałku do niedzieli", () => {
  const { kontekst } = wczytajStrone();
  assert.equal(kontekst.poczatekTygodnia("2026-12-07"), "2026-12-07"); // poniedziałek
  assert.equal(kontekst.poczatekTygodnia("2026-12-13"), "2026-12-07"); // niedziela
  assert.equal(kontekst.poczatekTygodnia("2026-12-14"), "2026-12-14"); // następny poniedziałek
});

test("suma tygodnia: 5,2 + 8 + 10,3 km daje 23,5 km, bieg z poprzedniego tygodnia nie wchodzi", () => {
  const { kontekst, elementy } = wczytajStrone();
  kontekst.dzis = () => new Date(2026, 11, 13); // niedziela
  kontekst.biegi = [
    { data: "2026-12-07", km: 5.2, sek: kontekst.parsujCzas("28:36") },
    { data: "2026-12-09", km: 8, sek: kontekst.parsujCzas("44:40") },
    { data: "2026-12-12", km: 10.3, sek: kontekst.parsujCzas("58:10") },
    { data: "2026-12-06", km: 6.4, sek: kontekst.parsujCzas("35:50") },
  ];
  kontekst.rysuj();
  assert.equal(elementy.suma.textContent, "23,5");
  assert.equal(elementy["liczba-biegow"].textContent, "biegów: 3");
});
