# Process: from idea to merged pull request

[English](#english) · [Deutsch](#deutsch)

## English

Every project follows the same path. The steps are small on purpose: each one ends with
something that can be reviewed.

```mermaid
flowchart LR
  A[Product brief] --> B[Architecture doc]
  B --> C[Branch per topic]
  C --> D[Draft pull request]
  D --> E{CI green?}
  E -- no --> C
  E -- yes --> F[Review]
  F --> G[Merge + release notes]
  G -.-> B
```

### 1. Write down what the product is for

Before the first component, a short **product brief** (`PRODUCT.md`) answers:

- **Users** – who uses the app, and for whom decisions are made.
- **Purpose** – what success looks like ("a finished set of documents for a new company in a
  few minutes").
- **Positioning** – the few principles that win when two features compete ("local first",
  "optional features stay off until the user turns them on").
- **Constraints** – stack and licensing decisions that are fixed.

The brief keeps scope small and gives every later decision something to be measured against.
A **design brief** (`DESIGN.md`) does the same for the look: tokens, typography, spacing and
the components that already exist.

### 2. Decide the architecture – and record why

`docs/architecture.md` describes the app **as it is**, not as it was planned. It is updated in
the same pull request as every structural change. It always contains:

- **Goals** – e.g. "swappable persistence", "testable business rules".
- **Decisions** as a table with a _Why_ column. Example from the Transcript Analyzer:

  | Area       | Choice                                 | Why                                                                                   |
  | ---------- | -------------------------------------- | ------------------------------------------------------------------------------------- |
  | Backend    | FastAPI over the existing Python modules | yt-dlp and faster-whisper are Python libraries; the pipeline and prompts stay untouched |
  | Deployment | One container, the backend serves the app | One port, no CORS, little memory on a small server                                   |
  | UI kit     | PrimeNG 21 (MIT)                       | v22 needs a commercial license, so Angular stays on 21 for now                        |

- **Layers and dependency rules** (see [Architecture](02-architecture.md)).
- **Domain rules** – the invariants the code relies on without re-checking them, e.g.
  _"Weights are stored in kilograms, also when the user works in pounds. Conversion happens only
  at the edges."_
- **Contracts** – the REST API as a table of endpoints, bodies and error codes.
- **Testing** – which level tests what, with which tool.

Bigger features get their own document in `docs/` (in one project in English and German).

### 3. One topic, one branch, one pull request

- Branches are named after the topic (`agent/archive-paging`, `feature/weekly-targets`).
  Nobody commits to `main`.
- Pull requests start as **drafts** and leave draft state only when CI is green.
- Commits follow **Conventional Commits**: English, imperative, at most 72 characters,
  written from the user's point of view; the body explains why.

  ```
  feat(history): keep the list position after returning from a workout

  Opening a workout and going back reset the filters and scrolled to the top,
  so long histories had to be searched again. Filters now live in the URL and
  the scroll position is restored after the list has loaded.
  ```

- Large changes become **stacked pull requests** (each one based on the previous branch), so
  every step stays reviewable. Fixes go into the lowest branch and are merged upwards instead of
  rewriting history.

### 4. CI is the gate

GitHub Actions run on every pull request (on a self-hosted runner):

| Job                 | Checks                                                                 |
| ------------------- | ---------------------------------------------------------------------- |
| Lint and unit tests | ESLint including the architecture boundaries, Vitest, production build |
| E2E and a11y        | Playwright on desktop and a phone profile, axe on every page in light and dark mode |
| Backend tests       | pytest for the FastAPI backend                                         |
| Build checks        | e.g. "the public bundle contains no admin code" (see Application Manager) |

Locally only the fast checks run (lint, single tests); full builds and E2E suites run in CI.
CI only tests – it never deploys. Deploying is a separate workflow (see below).

### 5. Ship with notes

- In the Gym Tracker, every release gets **release notes** in German and English, bundled with
  the app, shown once after an update. They describe exactly the build they ship with and work offline.
- Apps with a backend ship as **one Docker image**; the backend serves the frontend.
- **Deployment follows a green CI run on `main`** – automatically, or by hand with one button.
  Before it starts, a check confirms two things: the commit is still the newest state of `main`,
  and its CI passed. Re-running an older run therefore never puts an outdated version back into
  production; it stops with a note why. Nothing is deployed from a feature branch.

### 6. Learn and write it down

When something costs more than an hour – a browser quirk, a CI pitfall, a library bug – the
cause and the fix go into a short page in the wiki of my second brain, written so it helps the
next project. Lessons that change how agents should work become rules in their instructions (see
[Working with coding agents](04-coding-agents.md#context-my-second-brain)).

## Deutsch

Jedes Projekt folgt demselben Weg. Die Schritte sind absichtlich klein: Jeder endet mit etwas,
das sich prüfen lässt.

```mermaid
flowchart LR
  A[Produkt-Brief] --> B[Architekturdokument]
  B --> C[Branch pro Thema]
  C --> D[Draft-Pull-Request]
  D --> E{CI grün?}
  E -- nein --> C
  E -- ja --> F[Review]
  F --> G[Merge + Release Notes]
  G -.-> B
```

### 1. Aufschreiben, wofür das Produkt da ist

Vor der ersten Komponente beantwortet ein kurzer **Produkt-Brief** (`PRODUCT.md`):

- **Nutzer** – wer die App nutzt und für wen Entscheidungen getroffen werden.
- **Zweck** – woran Erfolg erkennbar ist („ein fertiger Satz Unterlagen für eine neue Firma in
  wenigen Minuten").
- **Positionierung** – die wenigen Prinzipien, die gewinnen, wenn zwei Features konkurrieren
  („Local first", „optionale Funktionen bleiben aus, bis der Nutzer sie einschaltet").
- **Rahmen** – feststehende Entscheidungen zu Stack und Lizenzen.

Der Brief hält den Umfang klein und gibt jeder späteren Entscheidung einen Maßstab. Ein
**Design-Brief** (`DESIGN.md`) tut dasselbe für das Aussehen: Tokens, Typografie, Abstände und
die Komponenten, die es schon gibt.

### 2. Die Architektur festlegen – und das Warum festhalten

`docs/architecture.md` beschreibt die App **so, wie sie ist**, nicht wie sie geplant war. Es wird
im selben Pull Request aktualisiert wie jede strukturelle Änderung. Es enthält immer:

- **Ziele** – z. B. „austauschbare Persistenz", „testbare Geschäftsregeln".
- **Entscheidungen** als Tabelle mit einer Spalte _Warum_. Beispiel aus dem Transcript Analyzer:

  | Bereich    | Wahl                                        | Warum                                                                                          |
  | ---------- | ------------------------------------------- | ---------------------------------------------------------------------------------------------- |
  | Backend    | FastAPI über den bestehenden Python-Modulen | yt-dlp und faster-whisper sind Python-Bibliotheken; Pipeline und Prompts bleiben unverändert   |
  | Deployment | Ein Container, das Backend liefert die App  | Ein Port, kein CORS, wenig Speicher auf einem kleinen Server                                   |
  | UI-Kit     | PrimeNG 21 (MIT)                            | v22 braucht eine kommerzielle Lizenz, daher bleibt Angular vorerst auf 21                      |

- **Schichten und Abhängigkeitsregeln** (siehe [Architektur](02-architecture.md#deutsch)).
- **Domänenregeln** – die Invarianten, auf die sich der Code verlässt, ohne sie erneut zu prüfen,
  z. B. _„Gewichte werden in Kilogramm gespeichert, auch wenn der Nutzer in Pfund arbeitet. Die
  Umrechnung passiert nur an den Rändern."_
- **Verträge** – die REST-API als Tabelle aus Endpunkten, Bodies und Fehlercodes.
- **Tests** – welche Ebene was mit welchem Werkzeug testet.

Größere Features bekommen ein eigenes Dokument in `docs/` (in einem Projekt auf Englisch und
Deutsch).

### 3. Ein Thema, ein Branch, ein Pull Request

- Branches heißen nach dem Thema (`agent/archive-paging`, `feature/weekly-targets`). Niemand
  committet auf `main`.
- Pull Requests starten als **Draft** und verlassen diesen Zustand erst, wenn die CI grün ist.
- Commits folgen den **Conventional Commits**: Englisch, Imperativ, höchstens 72 Zeichen, aus
  Sicht des Nutzers formuliert; der Body erklärt das Warum.

  ```
  feat(history): keep the list position after returning from a workout

  Opening a workout and going back reset the filters and scrolled to the top,
  so long histories had to be searched again. Filters now live in the URL and
  the scroll position is restored after the list has loaded.
  ```

- Große Änderungen werden zu **gestapelten Pull Requests** (jeder baut auf dem vorherigen Branch
  auf), damit jeder Schritt prüfbar bleibt. Korrekturen kommen in den untersten Branch und werden
  nach oben gemergt, statt die Historie umzuschreiben.

### 4. Die CI ist die Schranke

GitHub Actions laufen bei jedem Pull Request (auf einem selbst gehosteten Runner):

| Job                 | Prüft                                                                          |
| ------------------- | ------------------------------------------------------------------------------ |
| Lint und Unit-Tests | ESLint inklusive Architekturgrenzen, Vitest, Produktions-Build                 |
| E2E und a11y        | Playwright auf Desktop und Smartphone-Profil, axe auf jeder Seite, hell und dunkel |
| Backend-Tests       | pytest für das FastAPI-Backend                                                 |
| Build-Prüfungen     | z. B. „das öffentliche Bundle enthält keinen Admin-Code" (siehe Application Manager) |

Lokal laufen nur die schnellen Prüfungen (Lint, einzelne Tests); vollständige Builds und
E2E-Suiten laufen in der CI. Die CI testet nur – sie deployt nie. Deployen ist ein eigener
Workflow (siehe unten).

### 5. Mit Release Notes ausliefern

- Im Gym Tracker bekommt jedes Release **Release Notes** auf Deutsch und Englisch, die mit der App
  ausgeliefert und nach einem Update einmal angezeigt werden. Sie beschreiben genau den Build, mit dem sie
  kommen, und funktionieren offline.
- Apps mit Backend werden als **ein Docker-Image** ausgeliefert; das Backend liefert das Frontend.
- **Das Deployment folgt auf einen grünen CI-Lauf auf `main`** – automatisch oder per Knopf. Vorher
  prüft ein Schritt zweierlei: Der Commit ist noch der neueste Stand von `main`, und seine CI ist
  grün. Ein neu gestarteter älterer Lauf bringt deshalb nie eine alte Version zurück in Produktion;
  er bricht mit einem Hinweis ab. Von einem Feature-Branch wird nichts deployt.

### 6. Lernen und aufschreiben

Wenn etwas mehr als eine Stunde kostet – eine Browser-Eigenheit, eine CI-Falle, ein Fehler in
einer Bibliothek –, kommen Ursache und Lösung als kurze Seite in das Wiki meines Second Brain,
so geschrieben, dass sie dem nächsten Projekt hilft. Erkenntnisse, die ändern, wie Agents
arbeiten sollen, werden zu Regeln in ihren Anweisungen (siehe
[Arbeit mit Coding Agents](04-coding-agents.md#kontext-mein-second-brain)).
