# Application Manager

[English](#english) · [Deutsch](#deutsch)

## English

Creates the documents of a job application – cover letter, motivation letter and CV – and
downloads them as PDF. It runs entirely in the browser: no backend, no account, all data stays on
the device.

**Demo:** [https://pappletree.github.io/portfolio/application-manager/](https://pappletree.github.io/portfolio/application-manager/) – the full app with a sample applicant and sample applications.

**Desktop**

| | |
| --- | --- |
| ![Cover letter with live PDF preview](screenshots/letter.png) | ![Applications and their status](screenshots/applications.png) |
| _Cover letter with live PDF preview_ | _Applications and their status_ |
| ![Two-column CV](screenshots/cv.png) | ![Status table](screenshots/status.png) |
| _Two-column CV_ | _Status table_ |

**Phone**

| | | |
| --- | --- | --- |
| ![Applications](screenshots/phone-applications.png) | ![PDF preview of the cover letter](screenshots/phone-preview.png) | ![CV as a list of blocks](screenshots/phone-cv.png) |
| _Applications_ | _PDF preview of the cover letter_ | _CV as a list of blocks_ |

### Stack

| Area        | Choice                                                  |
| ----------- | ------------------------------------------------------- |
| Frontend    | Angular 21 (standalone, zoneless, signals, OnPush), PWA |
| UI          | PrimeNG 21, Tailwind CSS 4                              |
| State       | `@ngrx/signals`                                         |
| Persistence | Dexie (IndexedDB), backup file between browsers         |
| PDF         | pdfmake (create), pdf.js (preview)                      |
| Tests       | Vitest, Playwright with axe                             |
| Languages   | German, English (UI and letters)                        |

### Highlights

- **Preview equals download.** The live preview renders the very PDF that is downloaded, next to
  the form. What the user sees is what the employer gets.
- **Autosave with undo and redo**, no save button. Typing pauses are merged into one undo step;
  saves run one after another, so an older state never overwrites a newer one.
- **Templates and variations.** CVs are templates shared by all applications; an application can
  get its own version without touching the template.
- **The PDF carries its data.** The application data is embedded in the PDF's document
  information, so a downloaded PDF can be imported again.
- **Three builds from one code base.** Developer-only features exist in the `local` build and are
  provably absent from the public one (see below); the `demo` build adds sample data and leaves
  out what needs a server.

### Excerpt: build flavors that cannot leak

The public build must not contain the admin area. Instead of `if (environment.admin)` checks, the
whole module is swapped at build time – and a CI step proves it.

```ts
/**
 * What a build of the app contains. The `local` build is the developer's own: it carries
 * the admin area and never asks for payment. The `production` build is the public product:
 * the admin code is not in its bundle at all, because `flavor.ts` is replaced by
 * `flavor.production.ts` at build time (see `angular.json`, `fileReplacements`). The `demo`
 * build is the public demo with sample data (`flavor.demo.ts`).
 */
export interface Flavor {
  readonly name: 'local' | 'production' | 'demo';
  /** Routes of the admin area; empty in production. */
  readonly adminRoutes: Routes;
  /** Whether features ask for a paid plan. */
  readonly payments: boolean;
  /**
   * Whether the app offers an account (sign-in, sync). Off in the demo, which has no server:
   * a sign-in there could only fail.
   */
  readonly accounts: boolean;
}
```

```ts
// flavor.production.ts
/** The public product: no admin area, payment active. Replaces `flavor.ts` in production. */
export const FLAVOR: Flavor = {
  name: 'production',
  adminRoutes: [],
  payments: true,
  accounts: true,
};
```

Three safeguards make the rule hold:

1. `flavor.ts` is the **only** file allowed to import `admin/` – an ESLint rule.
2. Admin code carries a marker string.
3. CI builds the production bundle and fails if the marker is found:

```js
// tools/check-flavor.mjs
// Fails when the production build contains admin code. Admin modules carry a marker
// (src/app/admin/admin-marker.ts); it must never appear in the public bundle.
const found = files(root).filter(
  (path) => /\.(js|mjs|html)$/.test(path) && readFileSync(path, 'utf8').includes(MARKER),
);
if (found.length > 0) {
  console.error(`Admin code in the production build:\n${found.join('\n')}`);
  process.exit(1);
}
```

### Excerpt: autosave as a reusable store feature

Every editor (letters, CV, master data) gets autosave and undo/redo by adding one store feature.
The undo history itself is pure domain logic (`createHistory`, `recordSnapshot`, `undo`, `redo`):

```ts
/** Typing pauses shorter than this are merged into one undo step. */
export const TEXT_HISTORY_DEBOUNCE_MS = 1200;
/** Changes are saved this long after the last one. */
export const AUTOSAVE_DELAY_MS = 800;

/** `pending`: changed, saving soon. `failed`: retried with the next change or on leaving. */
export type SaveState = 'saved' | 'pending' | 'saving' | 'failed';

/**
 * Editing of content that is always saved: undo/redo with typing merged into
 * steps, and an autosave a short moment after the last change. Saves run one
 * after another, so an older state never overwrites a newer one.
 */
export function withAutosavedContent<C>(empty: () => C) {
  return signalStoreFeature(
    withState<AutosavedContentState<C>>(() => ({
      content: empty(),
      history: createHistory(empty()),
      formRevision: 0,
      saveState: 'saved',
      loaded: false,
    })),
    withComputed(({ history }) => ({
      canUndo: computed(() => canUndo(history())),
      canRedo: computed(() => canRedo(history())),
    })),
    withMethods((store) => {
      // …
      const save = (): Promise<void> => {
        autosave.running = autosave.running.then(async () => {
          const snapshot = content();
          const persist = autosave.persist;
          if (!persist || sameValue(snapshot, autosave.saved)) {
            patchState(store, { saveState: 'saved' });
            return;
          }
          patchState(store, { saveState: 'saving' });
          try {
            await persist(snapshot);
            autosave.saved = snapshot;
            const newer = autosave.saveTimer !== undefined || !sameValue(content(), snapshot);
            patchState(store, { saveState: newer ? 'pending' : 'saved' });
          } catch (error) {
            patchState(store, { saveState: 'failed' });
            store._saveFeedback.error(error);
          }
        });
        return autosave.running;
      };
      // …
    }),
  );
}
```

Chaining every save onto the previous promise (`autosave.running.then(…)`) is what guarantees
the order: a slow write can never finish after a newer one and overwrite it.

## Deutsch

Erstellt die Unterlagen einer Bewerbung – Anschreiben, Motivationsschreiben und Lebenslauf – und
lädt sie als PDF herunter. Die App läuft komplett im Browser: kein Backend, kein Konto, alle Daten
bleiben auf dem Gerät.

**Demo:** [https://pappletree.github.io/portfolio/application-manager/](https://pappletree.github.io/portfolio/application-manager/) – die vollständige App mit einem Beispiel-Bewerber und Beispiel-Bewerbungen.

**Desktop**

| | |
| --- | --- |
| ![Anschreiben mit Live-PDF-Vorschau](screenshots/letter.png) | ![Bewerbungen und ihr Status](screenshots/applications.png) |
| _Anschreiben mit Live-PDF-Vorschau_ | _Bewerbungen und ihr Status_ |
| ![Zweispaltiger Lebenslauf](screenshots/cv.png) | ![Statustabelle](screenshots/status.png) |
| _Zweispaltiger Lebenslauf_ | _Statustabelle_ |

**Smartphone**

| | | |
| --- | --- | --- |
| ![Bewerbungen](screenshots/phone-applications.png) | ![PDF-Vorschau des Anschreibens](screenshots/phone-preview.png) | ![Lebenslauf als Liste von Blöcken](screenshots/phone-cv.png) |
| _Bewerbungen_ | _PDF-Vorschau des Anschreibens_ | _Lebenslauf als Liste von Blöcken_ |

### Stack

| Bereich     | Wahl                                                    |
| ----------- | ------------------------------------------------------- |
| Frontend    | Angular 21 (standalone, zoneless, Signals, OnPush), PWA |
| UI          | PrimeNG 21, Tailwind CSS 4                              |
| Zustand     | `@ngrx/signals`                                         |
| Persistenz  | Dexie (IndexedDB), Sicherungsdatei zwischen Browsern    |
| PDF         | pdfmake (Erstellung), pdf.js (Vorschau)                 |
| Tests       | Vitest, Playwright mit axe                              |
| Sprachen    | Deutsch, Englisch (Oberfläche und Schreiben)            |

### Highlights

- **Vorschau gleich Download.** Die Live-Vorschau neben dem Formular zeigt genau das PDF, das
  heruntergeladen wird. Was der Nutzer sieht, bekommt der Arbeitgeber.
- **Automatisches Speichern mit Rückgängig und Wiederholen**, ohne Speichern-Knopf. Tipppausen
  werden zu einem Rückgängig-Schritt zusammengefasst; Speichervorgänge laufen nacheinander, sodass
  ein älterer Stand nie einen neueren überschreibt.
- **Vorlagen und Varianten.** Lebensläufe sind Vorlagen für alle Bewerbungen; eine Bewerbung kann
  ihre eigene Fassung bekommen, ohne die Vorlage anzufassen.
- **Das PDF trägt seine Daten.** Die Bewerbungsdaten stecken in den Dokumentinformationen des
  PDFs, sodass ein heruntergeladenes PDF wieder importiert werden kann.
- **Drei Builds aus einer Codebasis.** Funktionen nur für den Entwickler gibt es im `local`-Build,
  und sie fehlen nachweislich im öffentlichen (siehe unten); der `demo`-Build bringt Beispieldaten
  mit und lässt weg, was einen Server braucht.

### Auszug: Build-Flavors, die nichts durchlassen

Der öffentliche Build darf den Admin-Bereich nicht enthalten. Statt Abfragen wie
`if (environment.admin)` wird das ganze Modul beim Build ausgetauscht – und ein CI-Schritt
beweist es.

```ts
/**
 * What a build of the app contains. The `local` build is the developer's own: it carries
 * the admin area and never asks for payment. The `production` build is the public product:
 * the admin code is not in its bundle at all, because `flavor.ts` is replaced by
 * `flavor.production.ts` at build time (see `angular.json`, `fileReplacements`). The `demo`
 * build is the public demo with sample data (`flavor.demo.ts`).
 */
export interface Flavor {
  readonly name: 'local' | 'production' | 'demo';
  /** Routes of the admin area; empty in production. */
  readonly adminRoutes: Routes;
  /** Whether features ask for a paid plan. */
  readonly payments: boolean;
  /**
   * Whether the app offers an account (sign-in, sync). Off in the demo, which has no server:
   * a sign-in there could only fail.
   */
  readonly accounts: boolean;
}
```

```ts
// flavor.production.ts
/** The public product: no admin area, payment active. Replaces `flavor.ts` in production. */
export const FLAVOR: Flavor = {
  name: 'production',
  adminRoutes: [],
  payments: true,
  accounts: true,
};
```

Drei Sicherungen sorgen dafür, dass die Regel hält:

1. `flavor.ts` ist die **einzige** Datei, die `admin/` importieren darf – eine ESLint-Regel.
2. Admin-Code trägt eine Markierung.
3. Die CI baut das Produktions-Bundle und schlägt fehl, wenn die Markierung darin vorkommt:

```js
// tools/check-flavor.mjs
// Fails when the production build contains admin code. Admin modules carry a marker
// (src/app/admin/admin-marker.ts); it must never appear in the public bundle.
const found = files(root).filter(
  (path) => /\.(js|mjs|html)$/.test(path) && readFileSync(path, 'utf8').includes(MARKER),
);
if (found.length > 0) {
  console.error(`Admin code in the production build:\n${found.join('\n')}`);
  process.exit(1);
}
```

### Auszug: Autosave als wiederverwendbares Store-Feature

Jeder Editor (Schreiben, Lebenslauf, Stammdaten) bekommt automatisches Speichern und
Rückgängig/Wiederholen, indem er ein einziges Store-Feature einbindet. Die Rückgängig-Historie
selbst ist reine Domänenlogik (`createHistory`, `recordSnapshot`, `undo`, `redo`):

```ts
/** Typing pauses shorter than this are merged into one undo step. */
export const TEXT_HISTORY_DEBOUNCE_MS = 1200;
/** Changes are saved this long after the last one. */
export const AUTOSAVE_DELAY_MS = 800;

/** `pending`: changed, saving soon. `failed`: retried with the next change or on leaving. */
export type SaveState = 'saved' | 'pending' | 'saving' | 'failed';

/**
 * Editing of content that is always saved: undo/redo with typing merged into
 * steps, and an autosave a short moment after the last change. Saves run one
 * after another, so an older state never overwrites a newer one.
 */
export function withAutosavedContent<C>(empty: () => C) {
  return signalStoreFeature(
    withState<AutosavedContentState<C>>(() => ({
      content: empty(),
      history: createHistory(empty()),
      formRevision: 0,
      saveState: 'saved',
      loaded: false,
    })),
    withComputed(({ history }) => ({
      canUndo: computed(() => canUndo(history())),
      canRedo: computed(() => canRedo(history())),
    })),
    withMethods((store) => {
      // …
      const save = (): Promise<void> => {
        autosave.running = autosave.running.then(async () => {
          const snapshot = content();
          const persist = autosave.persist;
          if (!persist || sameValue(snapshot, autosave.saved)) {
            patchState(store, { saveState: 'saved' });
            return;
          }
          patchState(store, { saveState: 'saving' });
          try {
            await persist(snapshot);
            autosave.saved = snapshot;
            const newer = autosave.saveTimer !== undefined || !sameValue(content(), snapshot);
            patchState(store, { saveState: newer ? 'pending' : 'saved' });
          } catch (error) {
            patchState(store, { saveState: 'failed' });
            store._saveFeedback.error(error);
          }
        });
        return autosave.running;
      };
      // …
    }),
  );
}
```

Dass jeder Speichervorgang an den vorherigen Promise angehängt wird
(`autosave.running.then(…)`), garantiert die Reihenfolge: Ein langsamer Schreibvorgang kann nie
nach einem neueren fertig werden und ihn überschreiben.
