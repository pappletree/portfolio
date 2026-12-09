# Coding guidelines

These rules apply to every project. Most of them are checked by a tool; the rest are checked in
review. Each rule has a reason – a rule without one gets removed.

## Structure

- **Business rules are pure functions in `domain/logic`**, with tests. No framework, no I/O.
  Stores and services call them instead of re-implementing them.
- **HTTP only in `data/remote`, storage only in `data/local`.** Adapters are selected only in
  the composition root (`app.config.ts`).
- **Only presentational components import the UI library.** Pages wire the store to the UI.
- **Layer boundaries live in `eslint.config.js`.** They are never weakened, and
  `eslint-disable` is not a way around them.
- **The domain is consumed through its barrels** (`domain/logic`, `domain/models`) – its public
  API. All other layers import files directly.

_Why:_ when every app looks the same inside, I find any piece of code in seconds, and so does
anyone else.

## Components (Angular)

- One component per file, named after its selector (`app-progress-filters` → `progress-filters.ts`).
- `OnPush`, inline templates, signal APIs (`input()`, `output()`, `model()`), `inject()` instead
  of constructor injection.
- Template members are `protected`, inputs and outputs `readonly`.
- Native control flow (`@if`, `@for`), no `ngClass` / `ngStyle`; `host` instead of `@HostBinding`.
- **Reuse before building:** existing component in `ui/` → component library (API, tokens,
  pass-through options) → Angular CDK → own component. A wrapper moves into `ui/` on its second
  use, not before.

## State

- One feature store per page (`signalStore`), provided by the page.
- Derived values are `computed`, never copied into state.
- `effect()` only to talk to the outside world (storage, reload on change) – never to sync one
  signal into another.
- No two-way binding (`[(ngModel)]`) into store state; components emit intent, the store
  decides.
- Edits are optimistic where the user types (debounced writes, serialized per entity), so an
  older save never overwrites a newer one.

## Data and domain

- **Invariants are written down** in the architecture doc and relied upon, not re-checked
  everywhere ("weights are stored in kilograms; conversion only at the edges").
- **Derived data is never stored.** Personal records, for example, are computed from the
  history, so editing a past workout can never leave a stale record.
- **Client-generated UUIDs** make offline creation and later sync conflict-free.
- Schema changes come with a migration and a test for old data.

## Comments and documentation

- Code, comments and docs are in **English**.
- Comments explain **why**, invariants and non-obvious behaviour – not what a well-named
  function already says. Public domain functions get a short TSDoc when their contract is not
  obvious.

  ```ts
  /**
   * Detects new personal records in a session, keyed by set ID.
   *
   * Per exercise and record kind only the best completed working set is marked, and only if it
   * strictly beats the baseline. Exercises without a baseline (performed for the first time) never
   * produce records — otherwise every set of a first workout would be one.
   */
  ```

- `docs/architecture.md` is updated in the same pull request as every structural change.

## Tests

- **Every new domain rule and every bug fix comes with a test.** A bug fix test fails before
  the fix.
- Tests use builders (`buildWorkoutSession`, `buildSessionSet`) instead of large literal
  objects, so each test shows only what matters to it.
- E2E tests run against the **real production build**, on desktop and a phone profile.
- A run is green only when the report shows no failed test – not when the command exits.

## Accessibility and language

- **WCAG 2.1 AA is mandatory.** Every new page and dialog is added to the axe test, in light
  and dark mode.
- axe does not catch everything: contrast of field borders (1.4.11) and touch target sizes are
  checked by hand and fixed in the theme preset.
- **All user-visible text goes through translation keys** (German and English); no string in a
  template.
- Icons are referenced by semantic names (`<app-icon name="timer" />`); the mapping to an icon
  set lives in one file.

## Dependencies

- **No new dependency without a decision** – npm, pip, CDN or font. Each one is a long-term
  cost: updates, licenses, bundle size.
- Licenses are checked before upgrades. Example: PrimeNG 22 moved to a commercial license, so the
  apps stay on the last MIT release (21) until there is a decision – and Angular stays on the
  version it supports.
- Charts in the Gym Tracker are own SVG components: the few chart types did not justify a
  chart library, and own components could offer every chart as an accessible data table.

## Errors

- Errors are shown to the user through one `UserFeedback` service with translated messages –
  never a raw exception.
- Destructive actions ask first; reversible actions (archive, move) offer **Undo** in the toast
  instead of asking.
- A failing external service is distinguished from being offline (`navigator.onLine`), so the
  message tells the user what to do.
