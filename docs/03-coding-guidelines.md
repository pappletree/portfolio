# Coding guidelines

[English](#english) · [Deutsch](#deutsch)

## English

These rules apply to every project. Most of them are checked by a tool; the rest are checked in
review. Each rule has a reason – a rule without one gets removed.

### Structure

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

### Components (Angular)

- One component per file, named after its selector (`app-progress-filters` → `progress-filters.ts`).
- `OnPush`, inline templates, signal APIs (`input()`, `output()`, `model()`), `inject()` instead
  of constructor injection.
- Template members are `protected`, inputs and outputs `readonly`.
- Native control flow (`@if`, `@for`), no `ngClass` / `ngStyle`; `host` instead of `@HostBinding`.
- **Reuse before building:** existing component in `ui/` → component library (API, tokens,
  pass-through options) → Angular CDK → own component. A wrapper moves into `ui/` on its second
  use, not before.

### State

- One feature store per page (`signalStore`), provided by the page.
- Derived values are `computed`, never copied into state.
- `effect()` only to talk to the outside world (storage, reload on change) – never to sync one
  signal into another.
- No two-way binding (`[(ngModel)]`) into store state; components emit intent, the store
  decides.
- Edits are optimistic where the user types (debounced writes, serialized per entity), so an
  older save never overwrites a newer one.

### Data and domain

- **Invariants are written down** in the architecture doc and relied upon, not re-checked
  everywhere ("weights are stored in kilograms; conversion only at the edges").
- **Derived data is never stored.** Personal records, for example, are computed from the
  history, so editing a past workout can never leave a stale record.
- **Client-generated UUIDs** make offline creation and later sync conflict-free.
- Schema changes come with a migration and a test for old data.

### Comments and documentation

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

### Tests

- **Every new domain rule and every bug fix comes with a test.** A bug fix test fails before
  the fix.
- Tests use builders (`buildWorkoutSession`, `buildSessionSet`) instead of large literal
  objects, so each test shows only what matters to it.
- E2E tests run against the **real production build**, on desktop and a phone profile.
- A run is green only when the report shows no failed test – not when the command exits.

### Accessibility and language

- **WCAG 2.1 AA is mandatory.** Every new page and dialog is added to the axe test, in light
  and dark mode.
- axe does not catch everything: contrast of field borders (1.4.11) and touch target sizes are
  checked by hand and fixed in the theme preset.
- **All user-visible text goes through translation keys** (German and English); no string in a
  template.
- Icons are referenced by semantic names (`<app-icon name="timer" />`); the mapping to an icon
  set lives in one file.

### Dependencies

- **No new dependency without a decision** – npm, pip, CDN or font. Each one is a long-term
  cost: updates, licenses, bundle size.
- Licenses are checked before upgrades. Example: PrimeNG 22 moved to a commercial license, so the
  apps stay on the last MIT release (21) until there is a decision – and Angular stays on the
  version it supports.
- Charts in the Gym Tracker are own SVG components: the few chart types did not justify a
  chart library, and own components could offer every chart as an accessible data table.

### Errors

- Errors are shown to the user through one `UserFeedback` service with translated messages –
  never a raw exception.
- Destructive actions ask first; reversible actions (archive, move) offer **Undo** in the toast
  instead of asking.
- A failing external service is distinguished from being offline (`navigator.onLine`), so the
  message tells the user what to do.

## Deutsch

Diese Regeln gelten in jedem Projekt. Die meisten prüft ein Werkzeug, den Rest das Review. Jede
Regel hat einen Grund – eine Regel ohne Grund wird gestrichen.

### Struktur

- **Geschäftsregeln sind reine Funktionen in `domain/logic`**, mit Tests. Kein Framework, kein
  I/O. Stores und Services rufen sie auf, statt sie nachzubauen.
- **HTTP nur in `data/remote`, Speicherung nur in `data/local`.** Adapter werden nur im
  Composition Root (`app.config.ts`) gewählt.
- **Nur Präsentationskomponenten importieren die UI-Bibliothek.** Pages verbinden Store und UI.
- **Schichtgrenzen stehen in `eslint.config.js`.** Sie werden nie aufgeweicht, und
  `eslint-disable` ist kein Weg drumherum.
- **Die Domain wird über ihre Barrels genutzt** (`domain/logic`, `domain/models`) – ihre
  öffentliche API. Alle anderen Schichten importieren Dateien direkt.

_Warum:_ Wenn jede App innen gleich aussieht, finde ich jedes Stück Code in Sekunden – und jeder
andere auch.

### Komponenten (Angular)

- Eine Komponente pro Datei, benannt nach ihrem Selektor (`app-progress-filters` →
  `progress-filters.ts`).
- `OnPush`, Inline-Templates, Signal-APIs (`input()`, `output()`, `model()`), `inject()` statt
  Konstruktor-Injektion.
- Template-Member sind `protected`, Inputs und Outputs `readonly`.
- Native Control Flow (`@if`, `@for`), kein `ngClass` / `ngStyle`; `host` statt `@HostBinding`.
- **Wiederverwenden vor Neubauen:** vorhandene Komponente in `ui/` → Komponentenbibliothek (API,
  Tokens, Pass-through-Optionen) → Angular CDK → eigene Komponente. Ein Wrapper wandert bei seiner
  zweiten Verwendung nach `ui/`, nicht vorher.

### Zustand

- Ein Feature-Store pro Page (`signalStore`), bereitgestellt von der Page.
- Abgeleitete Werte sind `computed` und werden nie in den Zustand kopiert.
- `effect()` nur für die Außenwelt (Speicher, Neuladen bei Änderungen) – nie, um ein Signal in ein
  anderes zu übertragen.
- Kein Two-Way-Binding (`[(ngModel)]`) in Store-Zustand; Komponenten melden Absichten, der Store
  entscheidet.
- Wo der Nutzer tippt, sind Änderungen optimistisch (verzögerte Schreibvorgänge, je Entität
  nacheinander), sodass ein älterer Speichervorgang nie einen neueren überschreibt.

### Daten und Domain

- **Invarianten werden aufgeschrieben** – im Architekturdokument – und vorausgesetzt, nicht
  überall erneut geprüft („Gewichte werden in Kilogramm gespeichert; Umrechnung nur an den
  Rändern").
- **Abgeleitete Daten werden nie gespeichert.** Persönliche Rekorde zum Beispiel werden aus der
  Historie berechnet, daher kann das Bearbeiten eines alten Trainings nie einen veralteten Rekord
  hinterlassen.
- **Vom Client erzeugte UUIDs** machen Anlegen im Offline-Zustand und spätere Synchronisation
  konfliktfrei.
- Schemaänderungen kommen mit einer Migration und einem Test für alte Daten.

### Kommentare und Dokumentation

- Code, Kommentare und Dokumentation sind auf **Englisch**.
- Kommentare erklären das **Warum**, Invarianten und nicht offensichtliches Verhalten – nicht das,
  was eine gut benannte Funktion schon sagt. Öffentliche Domänenfunktionen bekommen ein kurzes
  TSDoc, wenn ihr Vertrag nicht offensichtlich ist.

  ```ts
  /**
   * Detects new personal records in a session, keyed by set ID.
   *
   * Per exercise and record kind only the best completed working set is marked, and only if it
   * strictly beats the baseline. Exercises without a baseline (performed for the first time) never
   * produce records — otherwise every set of a first workout would be one.
   */
  ```

- `docs/architecture.md` wird im selben Pull Request aktualisiert wie jede strukturelle Änderung.

### Tests

- **Jede neue Domänenregel und jeder Bugfix kommt mit einem Test.** Ein Test zu einem Bugfix
  schlägt ohne den Fix fehl.
- Tests nutzen Builder (`buildWorkoutSession`, `buildSessionSet`) statt großer Objektliterale,
  sodass jeder Test nur zeigt, worauf es ihm ankommt.
- E2E-Tests laufen gegen den **echten Produktions-Build**, auf Desktop und einem
  Smartphone-Profil.
- Ein Lauf ist erst grün, wenn der Bericht keinen fehlgeschlagenen Test zeigt – nicht, wenn der
  Befehl endet.

### Barrierefreiheit und Sprache

- **WCAG 2.1 AA ist Pflicht.** Jede neue Seite und jeder neue Dialog kommt in den axe-Test, im
  hellen und dunklen Modus.
- axe findet nicht alles: Den Kontrast von Feldrändern (1.4.11) und die Größe von Touch-Zielen
  prüfe ich von Hand und korrigiere sie im Theme-Preset.
- **Jeder sichtbare Text läuft über Übersetzungsschlüssel** (Deutsch und Englisch); kein String
  im Template.
- Icons werden über semantische Namen angesprochen (`<app-icon name="timer" />`); die Zuordnung zu
  einem Icon-Set steht in einer Datei.

### Abhängigkeiten

- **Keine neue Abhängigkeit ohne Entscheidung** – npm, pip, CDN oder Schrift. Jede ist eine
  dauerhafte Last: Updates, Lizenzen, Bundle-Größe.
- Vor Upgrades werden Lizenzen geprüft. Beispiel: PrimeNG 22 ist auf eine kommerzielle Lizenz
  umgestiegen, daher bleiben die Apps bis zu einer Entscheidung auf dem letzten MIT-Release (21) –
  und Angular auf der Version, die es unterstützt.
- Die Diagramme im Gym Tracker sind eigene SVG-Komponenten: Die wenigen Diagrammtypen
  rechtfertigten keine Diagrammbibliothek, und eigene Komponenten konnten jedes Diagramm als
  barrierefreie Datentabelle anbieten.

### Fehler

- Fehler erreichen den Nutzer über einen einzigen `UserFeedback`-Service mit übersetzten
  Meldungen – nie als rohe Exception.
- Destruktive Aktionen fragen vorher nach; umkehrbare Aktionen (archivieren, verschieben) bieten
  im Toast **Rückgängig** an, statt zu fragen.
- Ein ausgefallener externer Dienst wird vom Offline-Zustand unterschieden (`navigator.onLine`),
  damit die Meldung dem Nutzer sagt, was er tun kann.
