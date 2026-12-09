# Application Manager

Creates the documents of a job application – cover letter, motivation letter and CV – and
downloads them as PDF. It runs entirely in the browser: no backend, no account, all data stays on
the device.

**Demo:** _coming soon_ – the full app with a sample applicant and sample applications.

<!-- Screenshots: add to ./screenshots and reference them here. -->

## Stack

| Area        | Choice                                                  |
| ----------- | ------------------------------------------------------- |
| Frontend    | Angular 21 (standalone, zoneless, signals, OnPush), PWA |
| UI          | PrimeNG 21, Tailwind CSS 4                              |
| State       | `@ngrx/signals`                                         |
| Persistence | Dexie (IndexedDB), backup file between browsers         |
| PDF         | pdfmake (create), pdf.js (preview)                      |
| Tests       | Vitest, Playwright with axe                             |
| Languages   | German, English (UI and letters)                        |

## Highlights

- **Preview equals download.** The live preview renders the very PDF that is downloaded, next to
  the form. What the user sees is what the employer gets.
- **Autosave with undo and redo**, no save button. Typing pauses are merged into one undo step;
  saves run one after another, so an older state never overwrites a newer one.
- **Templates and variations.** CVs are templates shared by all applications; an application can
  get its own version without touching the template.
- **The PDF carries its data.** The application data is embedded in the PDF's document
  information, so a downloaded PDF can be imported again.
- **Two builds from one code base.** Developer-only features exist in the `local` build and are
  provably absent from the public one (see below).

## Excerpt: build flavors that cannot leak

The public build must not contain the admin area. Instead of `if (environment.admin)` checks, the
whole module is swapped at build time – and a CI step proves it.

```ts
/**
 * What a build of the app contains. The `local` build is the developer's own: it carries
 * the admin area and never asks for payment. The `production` build is the public product:
 * the admin code is not in its bundle at all, because `flavor.ts` is replaced by
 * `flavor.production.ts` at build time (see `angular.json`, `fileReplacements`).
 */
export interface Flavor {
  readonly name: 'local' | 'production';
  /** Routes of the admin area; empty in production. */
  readonly adminRoutes: Routes;
  /** Whether features ask for a paid plan. */
  readonly payments: boolean;
}
```

```ts
// flavor.production.ts
/** The public product: no admin area, payment active. Replaces `flavor.ts` in production. */
export const FLAVOR: Flavor = {
  name: 'production',
  adminRoutes: [],
  payments: true,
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

## Excerpt: autosave as a reusable store feature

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
