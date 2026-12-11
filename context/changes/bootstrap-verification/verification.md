---
bootstrapped_at: 2026-12-11T03:50:56Z
starter_id: prototyp
starter_name: zaakceptowana strona prototypu
project_name: dziennik-biegow
language_family: js
package_manager: npm
cwd_strategy: prototype-page
bootstrapper_confidence: best-effort
phase_3_status: ok
audit_command: npm audit --json
---

## Hand-off

Hand-off: `context/foundation/tech-stack.md` (frontmatter and `## Why this stack` there).

## Pre-scaffold verification

Prototype page, no tool: `context/foundation/prototyp/prototyp.html` ma sumę zapisaną w `akceptacja.md` (sha256 `004151ef…c893c2`). Node.js 24.24.0 z `mise.toml` zainstalowany przez `mise install` (bez roota); `npm view @playwright/test@1.65.0 version` zwróciło 1.65.0.

## Scaffold log

**Resolved invocation**: copy of prototyp.html sha256: 004151ef17b9fa058697498c40199a3350781594f95ed2215961897377c893c2 to public/index.html (`cp`, suma po kopii taka sama)
**Strategy**: prototype-page
**Exit code**: 0
**Files moved**: 1 (strona) plus dodane obok niej: `package.json`, `package-lock.json`, `playwright.config.mjs`, `scripts/` (serwer.mjs, uruchom.mjs, przygotuj.mjs, lint.mjs), `tests/unit/rachunki.test.mjs`, `tests/ekrany/wpis-biegu.spec.mjs`, `README.md`
**Conflicts (.scaffold siblings)**: none (starter nie ma `CLAUDE.md.scaffold` ani `AGENTS.md`)
**.gitignore handling**: append-merged (do istniejącej linii `/.autopilot-local/` dopisane `node_modules/`, `test-results/`, `playwright-report/`)
**Cleanup**: no scaffold folder (prototype-page nie tworzy `.bootstrap-scaffold`)

Sprawdzone w świeżym klonie (bez `node_modules`): `npm run verify` (instalacja, lint, 4 testy rachunków, skan sekretów) i `npm run test:ci` (4 testy ekranów w Chromium, 1280×800 i 390×844) przechodzą. Typecheck: brak (zwykły JavaScript bez typów; polecenie sprawdzające nie ma tej części).

## Post-scaffold audit

**Tool**: npm audit --json
**Summary**: 0 CRITICAL, 0 HIGH, 0 MODERATE, 0 LOW; direct: 0 (jedna zależność deweloperska, `@playwright/test` 1.65.0)

## Hints recorded but not acted on

| Hint | Value |
| --- | --- |
| bootstrapper_confidence | best-effort |
| quality_override | false |
| path_taken | standard |
| self_check_answers | null |
| team_size | solo |
| deployment_target | cloudflare-pages (zastąpione przez krok infrastruktura: Cloudflare Workers ze statycznymi zasobami; `wrangler.jsonc` i workflow wdrożenia dodaje kawałek wdrożenia) |
| ci_provider | github-actions (bez workflow CI: testy uruchamia autopilot w kontenerze projektu) |
| ci_default_flow | auto-deploy-on-merge |
| has_auth | false |
| has_payments | false |
| has_realtime | false |
| has_ai | false |
| has_background_jobs | false |
