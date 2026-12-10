# Working with coding agents

[English](#english) · [Deutsch](#deutsch)

## English

I use coding agents (Claude Code) for most of the typing. The decisions stay with me: product,
architecture, rules and review. This page shows how I set that up, so the code an agent writes
looks like code I would write.

### The division of work

| I do                                         | The agent does                                    |
| -------------------------------------------- | ------------------------------------------------- |
| Decide what to build and why (product brief) | Read the brief and the architecture before coding |
| Fix the architecture and the stack           | Implement within it, on its own branch            |
| Write the rules                              | Follow them; ask when a rule does not fit         |
| Review every pull request                    | Open draft PRs, fix CI failures, report results   |
| Decide on dependencies and licenses          | Propose, never add one on its own                 |

### Instructions in three levels

#### 1. Global: how to work

Rules that hold for every repository – the workflow, Git and the limits. Excerpt (the
instructions themselves are in German, translated here):

```markdown
## Workflow for code tasks

1. **Prepare the repo** – fetch, branch from the current default branch as
   `agent/<short-description>`. **Never commit or push to `main`.**
2. **Implement** following the repository's `CLAUDE.md` / `AGENTS.md`.
3. **Check** – only light, local checks (lint, single tests, build of one module).
4. **Hand over**
   - Meaningful commits, push the branch.
   - Open a **draft** pull request (draft as long as CI is not green).
   - Follow CI; on failure read the failed log, fix the cause, push again
     (at most 3 attempts, then report the current state).
5. **Report** – what changed, how it was checked, open points, PR link.

## Limits

- No secrets in commits, logs or answers.
- No force push to shared branches; no deleting repositories, branches or releases
  without explicit confirmation.
- No production deployment without explicit confirmation.
- When a task is unclear, ask exactly one question instead of guessing.
- After three failed fixes, stop and name the assumption that might be wrong.
```

#### 2. Project: binding rules

Each repository has its own instruction file: the stack, the architecture rules and the
conventions – short, imperative and with a pointer to where the details are. Excerpt from the
Transcript Analyzer:

```markdown
Architecture reference: `docs/architecture.md`. The decisions there are fixed; deviate only
after asking.

## Architecture

- Layers `domain / application / data / core / ui / shared / features/<f>/{pages,state,ui}`;
  boundaries are enforced in `eslint.config.js` – never weaken them or use `eslint-disable`.
- Business rules as pure, tested functions in `domain/logic`; the domain is consumed via its
  barrels. HTTP only in `data/remote`; adapters are selected only in `app.config.ts`.
- Only `ui/` and `features/*/ui/` import PrimeNG. Pages wire store ↔ UI.
- UI order: existing component in `ui/` → PrimeNG (API, tokens, pass-through) → CDK → own
  component. Extract a wrapper into `ui/` on the second use.

## Conventions

- No new dependency (npm, pip, CDN, font) without asking first.
- `effect()` only for the outside world; no `[(ngModel)]` into store state.
- All user-visible text via `@ngx-translate`, keys in `de.json` and `en.json`.
- WCAG AA is mandatory: new pages and dialogs go into `e2e/accessibility.spec.ts`
  (light and dark).
- Comments explain why. `docs/architecture.md` is updated with every structural change.
- New domain logic and every bug fix come with tests.
```

#### 3. Reference: the architecture document

The instruction file stays short because the detail lives in `docs/architecture.md` – the same
document a human developer reads. The agent gets no rules a person would not get, and keeping the
document current is part of every structural change.

### Guardrails beat instructions

An instruction can be overlooked; a failing check cannot. Everything that matters is therefore
enforced by a tool as well:

| Rule                                 | Enforced by                                                    |
| ------------------------------------ | -------------------------------------------------------------- |
| Layer boundaries                     | ESLint `no-restricted-imports` with an explanation per rule    |
| Accessibility                        | axe in the E2E suite, every page, light and dark               |
| No developer-only code in the public build | Build check scans the bundle for a marker (Application Manager) |
| Behaviour                            | Unit and E2E tests in CI; a PR leaves draft only when green    |
| Formatting                           | Prettier and ESLint                                            |
| No outdated deployment               | Deployments start only for the newest commit of `main` whose CI passed |

The lint messages are written for the reader who broke the rule – they say what to do instead.
An agent that hits one fixes the import instead of guessing.

### Lessons become rules

When an agent gets something wrong in a way that could happen again, the lesson is written down
as a short rule with its reason – not as a one-off correction. Examples:

- **Read the test report, not the exit code.** _"Playwright prints the failed tests before the
  passed count. Search the output for failures before calling a local run green."_ – after a run
  was reported green because only the last line was read.
- **Check that CI actually started.** _"After a push, first confirm that a run exists for the
  new commit, and stop with a message if none appears."_ – after a wait loop would have waited
  for a run that never started.
- **Stacked pull requests must reach `main`.** _"Merging a chain bottom-up only merges each PR
  into the branch below. Finish with a PR from the top branch into `main`."_
- **Parallel pull requests can break each other.** _"When two open PRs touch the same UI,
  re-run the other PR's tests against the merged state."_

Each rule records **why** it exists. A rule whose reason no longer applies can be deleted with
confidence.

### Review

I review every pull request before it is merged. What I look at first:

1. **Does it solve the right problem?** Against the issue and the product brief, not just the
   description.
2. **Is it in the right layer?** Business logic in `domain/logic`, not in a component or store.
3. **Are the tests meaningful?** A bug fix test must fail without the fix.
4. **Is the architecture doc still true?**
5. **Did anything new sneak in?** Dependencies, `eslint-disable`, copied code that should be a
   shared component.

### Skills for repeated work

Recurring multi-step tasks get a **skill**: a written procedure the agent follows step by step,
with a checklist. Example: a UI critique against the design brief that ends in a plan of small,
separately reviewable pull requests. The result is the same every time, and improving the
procedure improves every future run.

### Context: my second brain

The agent has access to my **second brain** – an [Obsidian](https://obsidian.md) vault of
Markdown notes, synchronized between my Mac, my phone and the server the agent runs on.

```mermaid
flowchart LR
  N["My notes"] --> V[("Obsidian vault<br/>(sources, read-only)")]
  T["Transcript Analyzer<br/>video summaries"] --> V
  V -- "ingest" --> W[("Wiki<br/>written by the agent")]
  A["Agent"] -- "reads first" --> W
  A -- "lessons learned" --> W
  A -. "reads when needed" .-> V
```

It is organized in two levels, following the "LLM wiki" idea by Andrej Karpathy: an AI keeps a
wiki that condenses raw notes, instead of searching the raw notes anew for every question.

- **Sources** are my own notes and the summaries the
  [Transcript Analyzer](../projects/transcript-analyzer/README.md) saves as Markdown into the
  vault for every new video in the playlists I follow. They are the source of truth; the agent
  only reads them.
- **The wiki** is a set of linked pages the agent writes and maintains: sources condensed into
  concepts, tools and syntheses. Every statement links to its source, contradictions between
  sources are marked instead of resolved, and an index page lists every page in one line.

How the agent uses it:

1. **Questions** – before answering a question about one of my topics, the agent reads the wiki
   index, then the matching pages, and cites them.
2. **New sources** – new notes and video summaries are worked into the wiki on request: new
   concepts become pages, existing pages are extended, a log records every change.
3. **After a development task** – findings worth keeping beyond the project (a browser quirk,
   a CI pitfall, a library limitation) become a wiki page. The next project starts with them.

Clear limits apply: the agent writes **only** in the wiki folder – a hook (a script that checks
every write before it happens) enforces that – and
content from the vault never ends up in a repository, commit or pull request.

### Where the agent runs

The agent runs in a container on a small server at home. I give it tasks from my phone; it works
on a branch, opens a draft pull request and reports back in a few lines. I review and merge from
anywhere. CI runs on a self-hosted runner. Nothing reaches production without my merge: only
merged, tested code on `main` is deployed.

## Deutsch

Den Großteil des Tippens übernehmen Coding Agents (Claude Code). Die Entscheidungen bleiben bei
mir: Produkt, Architektur, Regeln und Review. Diese Seite zeigt, wie ich das aufsetze, damit der
Code, den ein Agent schreibt, aussieht wie Code, den ich schreiben würde.

### Die Arbeitsteilung

| Ich                                              | Der Agent                                               |
| ------------------------------------------------ | ------------------------------------------------------- |
| Entscheide, was gebaut wird und warum (Produkt-Brief) | Liest Brief und Architektur, bevor er Code schreibt |
| Lege Architektur und Stack fest                  | Setzt innerhalb davon um, auf einem eigenen Branch      |
| Schreibe die Regeln                              | Befolgt sie; fragt nach, wenn eine Regel nicht passt    |
| Prüfe jeden Pull Request                         | Öffnet Draft-PRs, behebt CI-Fehler, meldet Ergebnisse   |
| Entscheide über Abhängigkeiten und Lizenzen      | Schlägt vor, fügt nie selbst eine hinzu                 |

### Anweisungen auf drei Ebenen

#### 1. Global: wie gearbeitet wird

Regeln, die für jedes Repository gelten – Ablauf, Git und Grenzen. Auszug (die Anweisungen selbst
sind auf Deutsch, hier übersetzt):

```markdown
## Ablauf für Code-Aufträge

1. **Repo vorbereiten** – fetch, vom aktuellen Default-Branch abzweigen als
   `agent/<kurze-beschreibung>`. **Nie direkt auf `main` committen oder pushen.**
2. **Umsetzen** nach `CLAUDE.md` / `AGENTS.md` des Repos.
3. **Prüfen** – nur leichte, lokale Checks (Lint, einzelne Tests, Build eines Moduls).
4. **Abgeben**
   - Aussagekräftige Commits, Branch pushen.
   - **Draft**-Pull-Request öffnen (Draft, solange die CI nicht grün ist).
   - CI verfolgen; bei Fehlern das Log lesen, Ursache beheben, erneut pushen
     (höchstens 3 Versuche, dann Zwischenstand melden).
5. **Melden** – was geändert wurde, wie geprüft, offene Punkte, PR-Link.

## Grenzen

- Keine Secrets in Commits, Logs oder Antworten.
- Kein Force-Push auf geteilte Branches; kein Löschen von Repositories, Branches oder
  Releases ohne ausdrückliche Bestätigung.
- Kein Deployment in Produktion ohne ausdrückliche Bestätigung.
- Bei unklarem Auftrag genau eine Rückfrage stellen, statt zu raten.
- Nach drei gescheiterten Fixes anhalten und die zweifelhafte Annahme nennen.
```

#### 2. Projekt: verbindliche Regeln

Jedes Repository hat eine eigene Anweisungsdatei: Stack, Architekturregeln und Konventionen –
kurz, im Imperativ und mit einem Verweis, wo die Details stehen. Auszug aus dem Transcript
Analyzer (im Original auf Englisch):

```markdown
Architecture reference: `docs/architecture.md`. The decisions there are fixed; deviate only
after asking.

## Architecture

- Layers `domain / application / data / core / ui / shared / features/<f>/{pages,state,ui}`;
  boundaries are enforced in `eslint.config.js` – never weaken them or use `eslint-disable`.
- Business rules as pure, tested functions in `domain/logic`; the domain is consumed via its
  barrels. HTTP only in `data/remote`; adapters are selected only in `app.config.ts`.
- Only `ui/` and `features/*/ui/` import PrimeNG. Pages wire store ↔ UI.
- UI order: existing component in `ui/` → PrimeNG (API, tokens, pass-through) → CDK → own
  component. Extract a wrapper into `ui/` on the second use.

## Conventions

- No new dependency (npm, pip, CDN, font) without asking first.
- `effect()` only for the outside world; no `[(ngModel)]` into store state.
- All user-visible text via `@ngx-translate`, keys in `de.json` and `en.json`.
- WCAG AA is mandatory: new pages and dialogs go into `e2e/accessibility.spec.ts`
  (light and dark).
- Comments explain why. `docs/architecture.md` is updated with every structural change.
- New domain logic and every bug fix come with tests.
```

#### 3. Referenz: das Architekturdokument

Die Anweisungsdatei bleibt kurz, weil die Details in `docs/architecture.md` stehen – demselben
Dokument, das ein menschlicher Entwickler liest. Der Agent bekommt keine Regeln, die ein Mensch
nicht auch bekäme, und das Dokument aktuell zu halten gehört zu jeder strukturellen Änderung.

### Prüfungen schlagen Anweisungen

Eine Anweisung kann übersehen werden, eine fehlschlagende Prüfung nicht. Alles, worauf es
ankommt, setzt deshalb zusätzlich ein Werkzeug durch:

| Regel                                        | Durchgesetzt durch                                              |
| -------------------------------------------- | --------------------------------------------------------------- |
| Schichtgrenzen                               | ESLint `no-restricted-imports` mit einer Erklärung je Regel     |
| Barrierefreiheit                             | axe in der E2E-Suite, jede Seite, hell und dunkel               |
| Kein Entwickler-Code im öffentlichen Build   | Build-Prüfung sucht eine Markierung im Bundle (Application Manager) |
| Verhalten                                    | Unit- und E2E-Tests in der CI; ein PR verlässt den Draft erst, wenn sie grün ist |
| Formatierung                                 | Prettier und ESLint                                             |
| Kein veralteter Stand in Produktion          | Deployt wird nur der neueste Commit von `main` mit grüner CI    |

Die Lint-Meldungen sind für den geschrieben, der die Regel gebrochen hat – sie sagen, was
stattdessen zu tun ist. Ein Agent, der auf eine stößt, korrigiert den Import, statt zu raten.

### Aus Fehlern werden Regeln

Wenn ein Agent etwas so falsch macht, dass es wieder passieren könnte, wird die Erkenntnis als
kurze Regel mit Begründung festgehalten – nicht als einmalige Korrektur. Beispiele:

- **Den Testbericht lesen, nicht den Exit-Code.** _„Playwright gibt die fehlgeschlagenen Tests vor
  der Zahl der bestandenen aus. Die Ausgabe nach Fehlschlägen durchsuchen, bevor ein lokaler Lauf
  als grün gilt."_ – nachdem ein Lauf als grün gemeldet wurde, weil nur die letzte Zeile gelesen
  wurde.
- **Prüfen, ob die CI überhaupt gestartet ist.** _„Nach einem Push zuerst bestätigen, dass für den
  neuen Commit ein Lauf existiert, und mit einer Meldung abbrechen, wenn keiner erscheint."_ –
  nachdem eine Warteschleife auf einen Lauf gewartet hätte, der nie startete.
- **Gestapelte Pull Requests müssen `main` erreichen.** _„Eine Kette von unten nach oben zu mergen
  führt jeden PR nur in den Branch darunter. Zum Schluss einen PR vom obersten Branch nach `main`
  öffnen."_
- **Parallele Pull Requests können sich gegenseitig brechen.** _„Wenn zwei offene PRs dieselbe
  Oberfläche berühren, die Tests des anderen PRs gegen den gemergten Stand erneut laufen
  lassen."_

Jede Regel hält fest, **warum** es sie gibt. Eine Regel, deren Grund nicht mehr gilt, kann ohne
Sorge gelöscht werden.

### Review

Ich prüfe jeden Pull Request, bevor er gemergt wird. Worauf ich zuerst schaue:

1. **Löst er das richtige Problem?** Gemessen am Issue und am Produkt-Brief, nicht nur an der
   Beschreibung.
2. **Liegt er in der richtigen Schicht?** Geschäftslogik in `domain/logic`, nicht in einer
   Komponente oder einem Store.
3. **Sind die Tests aussagekräftig?** Ein Test zu einem Bugfix muss ohne den Fix fehlschlagen.
4. **Stimmt das Architekturdokument noch?**
5. **Hat sich etwas Neues eingeschlichen?** Abhängigkeiten, `eslint-disable`, kopierter Code, der
   eine gemeinsame Komponente sein sollte.

### Skills für wiederkehrende Arbeit

Wiederkehrende Aufgaben mit mehreren Schritten bekommen einen **Skill**: eine schriftliche
Anleitung, der der Agent Schritt für Schritt folgt, mit Checkliste. Beispiel: eine UI-Kritik
gegen den Design-Brief, die in einem Plan aus kleinen, einzeln prüfbaren Pull Requests endet. Das
Ergebnis ist jedes Mal gleich, und eine bessere Anleitung verbessert jeden künftigen Lauf.

### Kontext: mein Second Brain

Der Agent hat Zugriff auf mein **Second Brain** – eine [Obsidian](https://obsidian.md)-Vault aus
Markdown-Notizen, synchronisiert zwischen meinem Mac, meinem Smartphone und dem Server, auf dem
der Agent läuft.

```mermaid
flowchart LR
  N["Meine Notizen"] --> V[("Obsidian-Vault<br/>(Quellen, nur lesbar)")]
  T["Transcript Analyzer<br/>Video-Zusammenfassungen"] --> V
  V -- "Ingest" --> W[("Wiki<br/>vom Agent geschrieben")]
  A["Agent"] -- "liest zuerst" --> W
  A -- "Erkenntnisse" --> W
  A -. "liest bei Bedarf" .-> V
```

Sie ist in zwei Ebenen aufgebaut, nach der Idee des „LLM-Wikis" von Andrej Karpathy: Eine KI pflegt
ein Wiki, das die Rohnotizen verdichtet, statt für jede Frage die Rohnotizen neu zu durchsuchen.

- **Quellen** sind meine eigenen Notizen und die Zusammenfassungen, die der
  [Transcript Analyzer](../projects/transcript-analyzer/README.md#deutsch) für jedes neue Video in
  den Playlists, denen ich folge, als Markdown in der Vault ablegt. Sie sind die Quelle der
  Wahrheit; der Agent liest sie nur.
- **Das Wiki** ist eine Sammlung verlinkter Seiten, die der Agent schreibt und pflegt: Quellen,
  verdichtet zu Konzepten, Werkzeugen und Synthesen. Jede Aussage verweist auf ihre Quelle,
  Widersprüche zwischen Quellen werden markiert statt aufgelöst, und eine Indexseite führt jede
  Seite in einer Zeile auf.

So nutzt der Agent sie:

1. **Fragen** – bevor er eine Frage zu einem meiner Themen beantwortet, liest der Agent den
   Wiki-Index, dann die passenden Seiten, und belegt seine Antwort mit ihnen.
2. **Neue Quellen** – neue Notizen und Video-Zusammenfassungen arbeitet er auf Anfrage ins Wiki
   ein: Neue Konzepte werden zu Seiten, bestehende Seiten werden ergänzt, ein Log hält jede
   Änderung fest.
3. **Nach einem Entwicklungsauftrag** – Erkenntnisse, die über das Projekt hinaus wertvoll sind
   (eine Browser-Eigenheit, eine CI-Falle, eine Grenze einer Bibliothek), werden zu einer
   Wiki-Seite. Das nächste Projekt startet mit ihnen.

Dabei gelten klare Grenzen: Der Agent schreibt **nur** im Wiki-Ordner – ein Hook (ein Skript, das
jeden Schreibvorgang vorher prüft) setzt das durch –
und Inhalte aus der Vault landen nie in einem Repository, Commit oder Pull Request.

### Wo der Agent läuft

Der Agent läuft in einem Container auf einem kleinen Server bei mir zu Hause. Aufträge gebe ich
ihm vom Smartphone; er arbeitet auf einem Branch, öffnet einen Draft-Pull-Request und meldet sich
in wenigen Zeilen zurück. Prüfen und mergen kann ich von überall. Die CI läuft auf einem selbst
gehosteten Runner. Nichts geht ohne meinen Merge in Produktion: Deployt wird nur gemergter,
getesteter Code auf `main`.
