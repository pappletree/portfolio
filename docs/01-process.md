# Process: from idea to merged pull request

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

## 1. Write down what the product is for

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

## 2. Decide the architecture – and record why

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

## 3. One topic, one branch, one pull request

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

## 4. CI is the gate

GitHub Actions run on every pull request (on a self-hosted runner):

| Job                 | Checks                                                                 |
| ------------------- | ---------------------------------------------------------------------- |
| Lint and unit tests | ESLint including the architecture boundaries, Vitest, production build |
| E2E and a11y        | Playwright on desktop and a phone profile, axe on every page in light and dark mode |
| Backend tests       | pytest for the FastAPI backend                                         |
| Build checks        | e.g. "the public bundle contains no admin code" (see Application Manager) |

Locally only the fast checks run (lint, single tests); full builds and E2E suites run in CI.

## 5. Ship with notes

- Every release gets **release notes** in German and English, bundled with the app, shown once
  after an update. They describe exactly the build they ship with and work offline.
- Apps ship as **one Docker image**; the backend serves the frontend. Deployment is a single
  command; nothing is deployed from a feature branch.

## 6. Learn and write it down

When something costs more than an hour – a browser quirk, a CI pitfall, a library bug – the
cause and the fix go into a short note in my knowledge base, written so it helps the next
project. Lessons that change how agents should work become rules in their instructions (see
[Working with coding agents](04-coding-agents.md)).
