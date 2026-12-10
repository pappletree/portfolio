# Architecture: MVVM in layers

[English](#english) · [Deutsch](#deutsch)

## English

All three apps share one architecture: **MVVM** (Model – View – ViewModel) for the UI, inside a
**layered structure with ports and adapters**. The examples come from the Gym Tracker; the other
apps use the same folders and rules.

### Why this architecture

Three goals drive it:

1. **Swappable persistence** – IndexedDB, a background sync or a plain REST adapter, without
   touching a single feature.
2. **Swappable UI library** – business logic never imports the component library; only
   presentational components do.
3. **Testable business rules** – pure functions and services that run against an in-memory
   adapter, without a browser.

### MVVM, MVP and MVC – the difference that matters

All three patterns separate what is shown from the logic behind it. They differ in **who talks
to whom**:

| Pattern | Who handles the UI logic | How the view gets updated                                                         |
| ------- | ------------------------ | --------------------------------------------------------------------------------- |
| MVC     | Controller               | The view reads the model; the controller reacts to input                          |
| MVP     | Presenter                | The presenter knows the view (through an interface) and pushes values into it     |
| MVVM    | ViewModel                | The view **binds** to observable state of the ViewModel; the ViewModel knows no view |

The last column is why I prefer MVVM: the ViewModel has no reference to any component, so it can
be tested without rendering anything, and a view can be redesigned without touching it. Angular
signals make the binding cheap and explicit: the template reads a signal, Angular updates exactly
what depends on it.

### How MVVM maps to the folders

```mermaid
flowchart TB
  subgraph View
    P["Page (container)<br/>features/*/pages"]
    U["Presentational components<br/>features/*/ui, ui/"]
  end
  subgraph ViewModel
    S["Feature store (signalStore)<br/>features/*/state"]
  end
  subgraph Model
    A["Use-case services<br/>application/"]
    D["Domain: models, pure logic, ports<br/>domain/"]
  end
  R["Adapters: IndexedDB, HTTP, sync<br/>data/"]

  P -- "inputs" --> U
  U -- "outputs (intent)" --> P
  P -- "reads signals, calls methods" --> S
  S --> A
  A --> D
  R -. "implements ports" .-> D
```

| MVVM role | Where                    | Responsibility                                                              |
| --------- | ------------------------ | --------------------------------------------------------------------------- |
| Model     | `domain/`, `application/` | Data, business rules as pure functions, use cases, persistence **ports**    |
| ViewModel | `features/*/state/`      | The **feature store**: holds the page's state, loads data, derives what the view shows (`computed`), runs use cases |
| View      | `features/*/pages/`      | Container: connects store and components, no component-library imports     |
| View      | `features/*/ui/`, `ui/`  | Presentational: data in via `input()`, intent out via `output()`            |

**Store** is the name the Angular world uses for this ViewModel: one object per page that holds
its state as signals and offers methods for what the user can do. The apps build it with
`signalStore` from `@ngrx/signals` ([details below](#viewmodel-the-feature-store)).

Data flows in one direction: **state down, intent up.** A presentational component never changes
state itself; it emits what the user wants, the page passes it to the store.

### The layers

```
src/app
├── domain/        Framework-free TypeScript: models, errors, pure logic, ports
├── application/   Use-case services (the API features call), change notifications
├── data/          Adapters implementing the ports
│   ├── local/     Dexie/IndexedDB (schema + migrations, repositories, change log)
│   ├── remote/    HTTP repositories for the REST backend
│   └── sync/      Offline-first background sync (outbox push + cursor pull)
├── core/          App-wide, UI-agnostic infrastructure: access control, i18n, theme, feedback ports
├── ui/            UI kit adapter (PrimeNG): primitives, layout, charts, dialogs, pipes, theme
├── shared/        Generic helpers (formatting, files, UUID)
├── features/
│   └── <feature>/
│       ├── state/  ViewModel: feature store
│       ├── pages/  View: routed containers
│       └── ui/     View: presentational components
├── app.config.ts  Composition root: selects the data adapter and the UI kit
└── app.routes.ts  Lazy feature routes
```

#### Dependency rules

| Layer       | May depend on                                                            |
| ----------- | ------------------------------------------------------------------------ |
| domain      | nothing                                                                  |
| application | domain, shared                                                           |
| data        | domain, shared                                                           |
| core        | application, domain, shared                                              |
| ui          | core, domain, shared                                                     |
| features    | application, core, domain, shared, ui – never another feature or `data/` |

The layers form no cycle, and **the rules are not a convention but a lint error**. Excerpt from
`eslint.config.js`:

```js
const NO_UI_LIBRARY = pattern(
  UI_LIBRARY,
  'The UI library is only used in presentational components (src/app/ui, features/*/ui).',
);
const NO_DATA = pattern(
  ['**/data/local/**', '**/data/remote/**', '**/data/provide-data-layer'],
  'Only app.config.ts wires the data layer; depend on the ports in domain/ports.',
);

// …
{
  files: ['src/app/domain/**/*.ts'],
  ignores: ['**/*.spec.ts'],
  rules: restrict(
    pattern(
      ['@angular/*', 'rxjs', 'rxjs/*', ...UI_LIBRARY, 'dexie', '@ngx-translate/*'],
      'The domain is framework-free TypeScript.',
    ),
    pattern(
      ['**/application/**', '**/data/**', '**/core/**', '**/ui/**', '**/features/**'],
      'The domain must not depend on outer layers.',
    ),
  ),
},
```

How it works:

1. ESLint checks every `import`. For each folder the config lists what that folder must not
   import (`no-restricted-imports`), each pattern with a message.
2. A file that breaks the rule gets an error with exactly that message. Example – a domain file
   that imports Angular:

   ```
   src/app/domain/logic/personal-records.ts
     1:1  error  '@angular/core' import is restricted from being used by a pattern.
                 The domain is framework-free TypeScript  @typescript-eslint/no-restricted-imports
   ```

3. The check runs in three places: in the editor (red underline while typing), with
   `npm run lint` before every push, and in CI – a pull request with such an error never turns
   green and cannot be merged unnoticed.

The messages are written for whoever broke the rule – a person or a coding agent. An agent runs
`npm run lint` before it pushes (its instructions say so), reads the error and learns from the
message what to do instead; it does not have to know the architecture by heart (see
[Working with coding agents](04-coding-agents.md)).

### Model: ports and adapters

A **port** describes what the app needs from the outside world, without saying how – e.g.
"load all workouts" or "save this exercise". An **adapter** implements a port with a concrete
technology: IndexedDB in the browser, HTTP to a server, or an in-memory list in tests. The rest of
the app only knows the ports, so an adapter can be replaced without touching it.

The ports are abstract repository classes in `domain/ports`. Abstract classes instead of
interfaces double as Angular DI tokens (what `inject()` looks up), without the domain importing
Angular:

```ts
/**
 * Repositories are deliberately "dumb": CRUD plus the queries the app needs. Business rules
 * (cascades, invariants) live in the application services and pure domain logic.
 */
export abstract class EntityRepository<T extends { id: string }> {
  abstract getAll(): Promise<T[]>;
  abstract getById(id: string): Promise<T | undefined>;
  /** Inserts or fully replaces the entity (upsert). */
  abstract save(entity: T): Promise<void>;
  abstract saveMany(entities: T[]): Promise<void>;
  /** Deleting a missing entity is not an error. */
  abstract delete(id: string): Promise<void>;
}

export abstract class WorkoutSessionRepository extends EntityRepository<WorkoutSession> {
  /** The `limit` most recently completed sessions, most recent first. */
  abstract findLatestCompleted(limit: number): Promise<WorkoutSession[]>;
  // …
}
```

Only the **composition root** – `app.config.ts`, the one place where the app is assembled at
startup – chooses the adapter. Switching persistence is one line:

```ts
// app.config.ts
provideDataLayer({ mode: 'local' });                          // IndexedDB only, no backend
provideDataLayer({ mode: 'sync', apiBaseUrl: '/api/v1' });    // offline-first + background sync
provideDataLayer({ mode: 'remote', apiBaseUrl: '/api/v1' });  // REST only
```

Every successful write reports a change (`DataChangeNotifier`); the sync engine reports pulled
remote changes the same way. Stores reload on a per-entity version signal, so the UI stays
current no matter where the data came from.

### ViewModel: the feature store

Feature stores are `signalStore`s from `@ngrx/signals`, provided by the page (one instance per
page). State, derived values and methods – business rules are called, not re-implemented
(shortened):

```ts
/** Muscle groups and exercises: browse, search, create, edit, archive, delete. */
export const ExerciseLibraryStore = signalStore(
  // A factory, so every visit of the page reads the card that was open before.
  withState<ExerciseLibraryState>(() => ({
    muscleGroups: [],
    exercises: [],
    query: '',
    expandedGroupId: readExpandedGroup(),
    loaded: false,
    importing: false,
  })),
  withComputed((store) => {
    const matching = computed(() =>
      store.exercises().filter((exercise) => matchesExerciseQuery(exercise, store.query())),
    );
    return {
      groups: computed(() => {
        const groups = groupExercisesByMuscleGroup(matching(), store.muscleGroups());
        // While searching, hide groups without hits.
        return store.query().trim() ? groups.filter((entry) => entry.exercises.length > 0) : groups;
      }),
      archived: computed(() =>
        matching()
          .filter((exercise) => exercise.archived)
          .sort((a, b) => a.name.localeCompare(b.name)),
      ),
    };
  }),
  withMethods((store, exercises = inject(ExerciseService), feedback = inject(UserFeedback)) => ({
    setQuery(query: string): void {
      patchState(store, { query });
    },
    /** Opens the card of a muscle group and closes the others; `null` closes all. */
    expandGroup(groupId: string | null): void {
      patchState(store, { expandedGroupId: groupId });
      writeExpandedGroup(groupId);
    },
    async archiveExercise(exercise: Exercise): Promise<void> {
      // … calls the use case, shows a toast with "Undo"
    },
    // …
  })),
  withHooks({
    onInit(store, changes = inject(DataChangeNotifier)) {
      // Reload whenever exercises or muscle groups change – locally or through sync.
      effect(() => {
        changes.version('exercises')();
        changes.version('muscleGroups')();
        untracked(() => void store.load());
      });
    },
  }),
);
```

`matchesExerciseQuery` and `groupExercisesByMuscleGroup` are pure functions from
`domain/logic` – the store stays thin and the rules stay testable.

### View: container and presentational components

The **page** wires store and components. It may not import PrimeNG (lint rule):

```ts
@Component({
  selector: 'app-exercise-library-page',
  providers: [ExerciseLibraryStore],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (store.loaded()) {
      <app-library-toolbar
        [query]="store.query()"
        (queryChange)="store.setQuery($event)"
        [groupCount]="store.muscleGroups().length"
        [targetCount]="targetCount()"
        (editTargets)="targetsOpen.set(true)"
      />
      @for (entry of store.groups(); track entry.group.id) {
        <app-muscle-group-section
          [entry]="entry"
          [expanded]="searching() || entry.group.id === store.expandedGroupId()"
          [collapsible]="!searching()"
          (toggled)="toggleGroup(entry.group.id)"
          (addExercise)="openExerciseDialog(null, entry.group.id)"
          (archiveExercise)="store.archiveExercise($event)"
        />
      }
    } @else {
      <app-page-skeleton variant="library" />
    }
  `,
})
export class ExerciseLibraryPageComponent {
  protected readonly store = inject(ExerciseLibraryStore);

  /** A search shows its hits in every group, so the accordion is off meanwhile. */
  protected readonly searching = computed(() => this.store.query().trim() !== '');

  protected toggleGroup(groupId: string): void {
    this.store.expandGroup(this.store.expandedGroupId() === groupId ? null : groupId);
  }
  // …
}
```

The **presentational component** knows only its inputs and outputs. It is the one place where
PrimeNG appears:

```ts
/** Search field plus the weekly target summary; creating lives in the top bar. */
@Component({
  selector: 'app-library-toolbar',
  imports: [TranslatePipe, Button, IconField, InputIcon, InputText, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p-iconfield>
      <p-inputicon styleClass="pi pi-search" />
      <input
        pInputText
        type="search"
        class="w-full"
        [value]="query()"
        (input)="queryChange.emit($any($event.target).value)"
        [placeholder]="'library.search' | translate"
        [attr.aria-label]="'library.search' | translate"
      />
    </p-iconfield>
    @if (groupCount() > 0) {
      <div class="…">
        <span class="flex items-center gap-2 text-sm text-muted-color">
          <app-icon name="flag" />
          {{ 'library.targets.summary' | translate: { count: targetCount(), total: groupCount() } }}
        </span>
        <p-button
          size="small"
          [text]="true"
          [label]="'library.targets.action' | translate"
          (onClick)="editTargets.emit()"
        />
      </div>
    }
  `,
})
export class LibraryToolbarComponent {
  readonly query = input('');
  /** Muscle groups in total and with a weekly set target. */
  readonly groupCount = input(0);
  readonly targetCount = input(0);

  readonly queryChange = output<string>();
  readonly editTargets = output<void>();
}
```

Cross-cutting UI (toasts, confirmation dialogs) sits behind ports in `core/feedback`
(`NotificationService`, `ConfirmService`); `provideUiKit()` binds them to PrimeNG. Replacing the
component library therefore touches `ui/`, `features/*/ui/` and one provider – the domain,
services, stores and pages stay as they are.

### Testing follows the layers

| Level        | Tool                                  | What it proves                                   |
| ------------ | ------------------------------------- | ------------------------------------------------ |
| Domain logic | Vitest                                | Business rules, edge cases                       |
| Services     | Vitest + in-memory adapter            | Use cases without a database                     |
| Adapters     | fake-indexeddb, HttpTestingController | Persistence and the REST contract                |
| Stores / UI  | TestBed                               | ViewModel behaviour, component inputs and outputs |
| End-to-end   | Playwright (desktop + phone) + axe    | Real production build, accessibility per page    |

### Variations between the apps

- **Gym Tracker** – offline-first: IndexedDB is the source of truth for the UI. A sync engine
  sends the local changes collected in an **outbox** (a queue of writes not yet sent) and fetches
  remote changes with a **cursor** (a marker of how far it has read, so each round fetches only
  what is new). The Spring Boot backend delivers the app only after login.
- **Transcript Analyzer** – the server is the single data source (processing needs it anyway),
  so there is only a remote adapter; the FastAPI backend serves the app.
- **Application Manager** – no backend at all; everything lives in IndexedDB. Three build
  _flavors_ from one code base (local, production, demo) keep developer-only features out of the
  public bundle.

## Deutsch

Alle drei Apps teilen eine Architektur: **MVVM** (Model – View – ViewModel) für die Oberfläche,
eingebettet in eine **Schichtenstruktur mit Ports und Adaptern**. Die Beispiele stammen aus dem
Gym Tracker; die anderen Apps nutzen dieselben Ordner und Regeln.

### Warum diese Architektur

Drei Ziele bestimmen sie:

1. **Austauschbare Persistenz** – IndexedDB, eine Hintergrund-Synchronisation oder ein reiner
   REST-Adapter, ohne ein einziges Feature anzufassen.
2. **Austauschbare UI-Bibliothek** – Geschäftslogik importiert nie die Komponentenbibliothek; das
   tun nur Präsentationskomponenten.
3. **Testbare Geschäftsregeln** – reine Funktionen und Services, die gegen einen
   In-Memory-Adapter laufen, ohne Browser.

### MVVM, MVP und MVC – der Unterschied, auf den es ankommt

Alle drei Muster trennen das Angezeigte von der Logik dahinter. Sie unterscheiden sich darin,
**wer mit wem spricht**:

| Muster | Wer die UI-Logik trägt | Wie die View aktualisiert wird                                                          |
| ------ | ---------------------- | --------------------------------------------------------------------------------------- |
| MVC    | Controller             | Die View liest das Model; der Controller reagiert auf Eingaben                          |
| MVP    | Presenter              | Der Presenter kennt die View (über ein Interface) und schiebt Werte hinein              |
| MVVM   | ViewModel              | Die View **bindet** sich an beobachtbaren Zustand des ViewModels; das ViewModel kennt keine View |

Die letzte Spalte ist der Grund, warum ich MVVM bevorzuge: Das ViewModel hat keine Referenz auf
eine Komponente. Es lässt sich testen, ohne etwas zu rendern, und eine View lässt sich
umgestalten, ohne es anzufassen. Angular-Signals machen die Bindung günstig und explizit: Das
Template liest ein Signal, Angular aktualisiert genau das, was davon abhängt.

### Wie MVVM auf die Ordner abgebildet ist

```mermaid
flowchart TB
  subgraph View
    P["Page (Container)<br/>features/*/pages"]
    U["Präsentationskomponenten<br/>features/*/ui, ui/"]
  end
  subgraph ViewModel
    S["Feature-Store (signalStore)<br/>features/*/state"]
  end
  subgraph Model
    A["Use-Case-Services<br/>application/"]
    D["Domain: Modelle, reine Logik, Ports<br/>domain/"]
  end
  R["Adapter: IndexedDB, HTTP, Sync<br/>data/"]

  P -- "Inputs" --> U
  U -- "Outputs (Absicht)" --> P
  P -- "liest Signals, ruft Methoden" --> S
  S --> A
  A --> D
  R -. "implementiert Ports" .-> D
```

| MVVM-Rolle | Wo                        | Aufgabe                                                                       |
| ---------- | ------------------------- | ----------------------------------------------------------------------------- |
| Model      | `domain/`, `application/` | Daten, Geschäftsregeln als reine Funktionen, Use Cases, Persistenz-**Ports**  |
| ViewModel  | `features/*/state/`       | Der **Feature-Store**: hält den Zustand der Seite, lädt Daten, leitet ab, was die View zeigt (`computed`), führt Use Cases aus |
| View       | `features/*/pages/`       | Container: verbindet Store und Komponenten, keine Imports der Komponentenbibliothek |
| View       | `features/*/ui/`, `ui/`   | Präsentation: Daten rein über `input()`, Absicht raus über `output()`         |

**Store** nennt man in der Angular-Welt dieses ViewModel: ein Objekt pro Seite, das ihren Zustand
als Signals hält und Methoden für alles anbietet, was der Nutzer tun kann. Die Apps bauen es mit
`signalStore` aus `@ngrx/signals` ([Details unten](#viewmodel-der-feature-store)).

Daten fließen in eine Richtung: **Zustand nach unten, Absicht nach oben.** Eine
Präsentationskomponente ändert nie selbst Zustand; sie meldet, was der Nutzer will, die Page gibt
es an den Store weiter.

### Die Schichten

```
src/app
├── domain/        Framework-freies TypeScript: Modelle, Fehler, reine Logik, Ports
├── application/   Use-Case-Services (die API für Features), Änderungsbenachrichtigungen
├── data/          Adapter, die die Ports implementieren
│   ├── local/     Dexie/IndexedDB (Schema + Migrationen, Repositories, Änderungsprotokoll)
│   ├── remote/    HTTP-Repositories für das REST-Backend
│   └── sync/      Offline-first-Synchronisation im Hintergrund (Outbox-Push + Cursor-Pull)
├── core/          App-weite, UI-unabhängige Infrastruktur: Zugriffskontrolle, i18n, Theme, Feedback-Ports
├── ui/            UI-Kit-Adapter (PrimeNG): Grundbausteine, Layout, Diagramme, Dialoge, Pipes, Theme
├── shared/        Allgemeine Helfer (Formatierung, Dateien, UUID)
├── features/
│   └── <feature>/
│       ├── state/  ViewModel: Feature-Store
│       ├── pages/  View: geroutete Container
│       └── ui/     View: Präsentationskomponenten
├── app.config.ts  Composition Root: wählt Datenadapter und UI-Kit
└── app.routes.ts  Lazy geladene Feature-Routen
```

#### Abhängigkeitsregeln

| Schicht     | Darf abhängen von                                                            |
| ----------- | ---------------------------------------------------------------------------- |
| domain      | nichts                                                                       |
| application | domain, shared                                                               |
| data        | domain, shared                                                               |
| core        | application, domain, shared                                                  |
| ui          | core, domain, shared                                                         |
| features    | application, core, domain, shared, ui – nie von einem anderen Feature oder `data/` |

Die Schichten bilden keinen Zyklus, und **die Regeln sind keine Konvention, sondern ein
Lint-Fehler**. Auszug aus `eslint.config.js`:

```js
const NO_UI_LIBRARY = pattern(
  UI_LIBRARY,
  'The UI library is only used in presentational components (src/app/ui, features/*/ui).',
);
const NO_DATA = pattern(
  ['**/data/local/**', '**/data/remote/**', '**/data/provide-data-layer'],
  'Only app.config.ts wires the data layer; depend on the ports in domain/ports.',
);

// …
{
  files: ['src/app/domain/**/*.ts'],
  ignores: ['**/*.spec.ts'],
  rules: restrict(
    pattern(
      ['@angular/*', 'rxjs', 'rxjs/*', ...UI_LIBRARY, 'dexie', '@ngx-translate/*'],
      'The domain is framework-free TypeScript.',
    ),
    pattern(
      ['**/application/**', '**/data/**', '**/core/**', '**/ui/**', '**/features/**'],
      'The domain must not depend on outer layers.',
    ),
  ),
},
```

So funktioniert es:

1. ESLint prüft jeden `import`. Für jeden Ordner steht in der Konfiguration, was er nicht
   importieren darf (`no-restricted-imports`), jedes Muster mit einer Meldung.
2. Eine Datei, die gegen die Regel verstößt, bekommt einen Fehler mit genau dieser Meldung.
   Beispiel – eine Datei der Domain, die Angular importiert:

   ```
   src/app/domain/logic/personal-records.ts
     1:1  error  '@angular/core' import is restricted from being used by a pattern.
                 The domain is framework-free TypeScript  @typescript-eslint/no-restricted-imports
   ```

3. Die Prüfung läuft an drei Stellen: im Editor (rote Unterstreichung beim Tippen), mit
   `npm run lint` vor jedem Push und in der CI – ein Pull Request mit so einem Fehler wird nie grün
   und lässt sich nicht unbemerkt mergen.

Die Meldungen sind für den geschrieben, der die Regel bricht – Mensch oder Coding Agent. Ein Agent
führt vor dem Push `npm run lint` aus (so steht es in seinen Anweisungen), liest den Fehler und
erfährt aus der Meldung, was er stattdessen tun soll; er muss die Architektur nicht auswendig
kennen (siehe [Arbeit mit Coding Agents](04-coding-agents.md#deutsch)).

### Modell: Ports und Adapter

Ein **Port** beschreibt, was die App von außen braucht, ohne zu sagen wie – z. B. „alle Trainings
laden" oder „diese Übung speichern". Ein **Adapter** setzt einen Port mit einer konkreten Technik
um: IndexedDB im Browser, HTTP zu einem Server oder eine Liste im Speicher für Tests. Der Rest der
App kennt nur die Ports, deshalb lässt sich ein Adapter austauschen, ohne ihn anzufassen.

Die Ports sind abstrakte Repository-Klassen in `domain/ports`. Abstrakte Klassen statt Interfaces
dienen zugleich als Angular-DI-Tokens (das, wonach `inject()` sucht), ohne dass die Domain Angular
importiert:

```ts
/**
 * Repositories are deliberately "dumb": CRUD plus the queries the app needs. Business rules
 * (cascades, invariants) live in the application services and pure domain logic.
 */
export abstract class EntityRepository<T extends { id: string }> {
  abstract getAll(): Promise<T[]>;
  abstract getById(id: string): Promise<T | undefined>;
  /** Inserts or fully replaces the entity (upsert). */
  abstract save(entity: T): Promise<void>;
  abstract saveMany(entities: T[]): Promise<void>;
  /** Deleting a missing entity is not an error. */
  abstract delete(id: string): Promise<void>;
}

export abstract class WorkoutSessionRepository extends EntityRepository<WorkoutSession> {
  /** The `limit` most recently completed sessions, most recent first. */
  abstract findLatestCompleted(limit: number): Promise<WorkoutSession[]>;
  // …
}
```

Nur der **Composition Root** – `app.config.ts`, die einzige Stelle, an der die App beim Start
zusammengesetzt wird – wählt den Adapter – die Persistenz zu wechseln ist eine Zeile:

```ts
// app.config.ts
provideDataLayer({ mode: 'local' });                          // nur IndexedDB, kein Backend
provideDataLayer({ mode: 'sync', apiBaseUrl: '/api/v1' });    // offline-first + Hintergrund-Sync
provideDataLayer({ mode: 'remote', apiBaseUrl: '/api/v1' });  // nur REST
```

Jeder erfolgreiche Schreibvorgang meldet eine Änderung (`DataChangeNotifier`); die Sync-Engine
meldet vom Server geholte Änderungen auf dieselbe Weise. Stores laden über ein Versions-Signal je
Entität neu, sodass die Oberfläche aktuell bleibt, egal woher die Daten kamen.

### ViewModel: der Feature-Store

Feature-Stores sind `signalStore`s aus `@ngrx/signals`, bereitgestellt von der Page (eine Instanz
pro Page). Zustand, abgeleitete Werte und Methoden – Geschäftsregeln werden aufgerufen, nicht neu
implementiert (gekürzt):

```ts
/** Muscle groups and exercises: browse, search, create, edit, archive, delete. */
export const ExerciseLibraryStore = signalStore(
  // A factory, so every visit of the page reads the card that was open before.
  withState<ExerciseLibraryState>(() => ({
    muscleGroups: [],
    exercises: [],
    query: '',
    expandedGroupId: readExpandedGroup(),
    loaded: false,
    importing: false,
  })),
  withComputed((store) => {
    const matching = computed(() =>
      store.exercises().filter((exercise) => matchesExerciseQuery(exercise, store.query())),
    );
    return {
      groups: computed(() => {
        const groups = groupExercisesByMuscleGroup(matching(), store.muscleGroups());
        // While searching, hide groups without hits.
        return store.query().trim() ? groups.filter((entry) => entry.exercises.length > 0) : groups;
      }),
      archived: computed(() =>
        matching()
          .filter((exercise) => exercise.archived)
          .sort((a, b) => a.name.localeCompare(b.name)),
      ),
    };
  }),
  withMethods((store, exercises = inject(ExerciseService), feedback = inject(UserFeedback)) => ({
    setQuery(query: string): void {
      patchState(store, { query });
    },
    /** Opens the card of a muscle group and closes the others; `null` closes all. */
    expandGroup(groupId: string | null): void {
      patchState(store, { expandedGroupId: groupId });
      writeExpandedGroup(groupId);
    },
    async archiveExercise(exercise: Exercise): Promise<void> {
      // … calls the use case, shows a toast with "Undo"
    },
    // …
  })),
  withHooks({
    onInit(store, changes = inject(DataChangeNotifier)) {
      // Reload whenever exercises or muscle groups change – locally or through sync.
      effect(() => {
        changes.version('exercises')();
        changes.version('muscleGroups')();
        untracked(() => void store.load());
      });
    },
  }),
);
```

`matchesExerciseQuery` und `groupExercisesByMuscleGroup` sind reine Funktionen aus
`domain/logic` – der Store bleibt schlank und die Regeln bleiben testbar.

### View: Container- und Präsentationskomponenten

Die **Page** verbindet Store und Komponenten. Sie darf PrimeNG nicht importieren (Lint-Regel):

```ts
@Component({
  selector: 'app-exercise-library-page',
  providers: [ExerciseLibraryStore],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (store.loaded()) {
      <app-library-toolbar
        [query]="store.query()"
        (queryChange)="store.setQuery($event)"
        [groupCount]="store.muscleGroups().length"
        [targetCount]="targetCount()"
        (editTargets)="targetsOpen.set(true)"
      />
      @for (entry of store.groups(); track entry.group.id) {
        <app-muscle-group-section
          [entry]="entry"
          [expanded]="searching() || entry.group.id === store.expandedGroupId()"
          [collapsible]="!searching()"
          (toggled)="toggleGroup(entry.group.id)"
          (addExercise)="openExerciseDialog(null, entry.group.id)"
          (archiveExercise)="store.archiveExercise($event)"
        />
      }
    } @else {
      <app-page-skeleton variant="library" />
    }
  `,
})
export class ExerciseLibraryPageComponent {
  protected readonly store = inject(ExerciseLibraryStore);

  /** A search shows its hits in every group, so the accordion is off meanwhile. */
  protected readonly searching = computed(() => this.store.query().trim() !== '');

  protected toggleGroup(groupId: string): void {
    this.store.expandGroup(this.store.expandedGroupId() === groupId ? null : groupId);
  }
  // …
}
```

Die **Präsentationskomponente** kennt nur ihre Inputs und Outputs. Sie ist der einzige Ort, an
dem PrimeNG vorkommt:

```ts
/** Search field plus the weekly target summary; creating lives in the top bar. */
@Component({
  selector: 'app-library-toolbar',
  imports: [TranslatePipe, Button, IconField, InputIcon, InputText, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p-iconfield>
      <p-inputicon styleClass="pi pi-search" />
      <input
        pInputText
        type="search"
        class="w-full"
        [value]="query()"
        (input)="queryChange.emit($any($event.target).value)"
        [placeholder]="'library.search' | translate"
        [attr.aria-label]="'library.search' | translate"
      />
    </p-iconfield>
    @if (groupCount() > 0) {
      <div class="…">
        <span class="flex items-center gap-2 text-sm text-muted-color">
          <app-icon name="flag" />
          {{ 'library.targets.summary' | translate: { count: targetCount(), total: groupCount() } }}
        </span>
        <p-button
          size="small"
          [text]="true"
          [label]="'library.targets.action' | translate"
          (onClick)="editTargets.emit()"
        />
      </div>
    }
  `,
})
export class LibraryToolbarComponent {
  readonly query = input('');
  /** Muscle groups in total and with a weekly set target. */
  readonly groupCount = input(0);
  readonly targetCount = input(0);

  readonly queryChange = output<string>();
  readonly editTargets = output<void>();
}
```

Querschnittliche UI (Toasts, Bestätigungsdialoge) liegt hinter Ports in `core/feedback`
(`NotificationService`, `ConfirmService`); `provideUiKit()` bindet sie an PrimeNG. Ein Wechsel der
Komponentenbibliothek betrifft daher `ui/`, `features/*/ui/` und einen Provider – Domain,
Services, Stores und Pages bleiben, wie sie sind.

### Tests folgen den Schichten

| Ebene          | Werkzeug                              | Was sie belegt                                        |
| -------------- | ------------------------------------- | ----------------------------------------------------- |
| Domänenlogik   | Vitest                                | Geschäftsregeln, Grenzfälle                           |
| Services       | Vitest + In-Memory-Adapter            | Use Cases ohne Datenbank                              |
| Adapter        | fake-indexeddb, HttpTestingController | Persistenz und REST-Vertrag                           |
| Stores / UI    | TestBed                               | Verhalten des ViewModels, Inputs und Outputs          |
| End-to-End     | Playwright (Desktop + Smartphone) + axe | Echter Produktions-Build, Barrierefreiheit je Seite |

### Unterschiede zwischen den Apps

- **Gym Tracker** – offline-first: IndexedDB ist die Quelle der Wahrheit für die Oberfläche. Eine
  Sync-Engine schickt die lokalen Änderungen, die in einer **Outbox** gesammelt werden (einer
  Warteschlange noch nicht gesendeter Schreibvorgänge), und holt Änderungen vom Server über einen
  **Cursor** (eine Markierung, wie weit sie schon gelesen hat, sodass jede Runde nur Neues holt).
  Das Spring-Boot-Backend liefert die App erst nach dem Login aus.
- **Transcript Analyzer** – der Server ist die einzige Datenquelle (die Verarbeitung braucht ihn
  ohnehin), daher gibt es nur einen Remote-Adapter; das FastAPI-Backend liefert die App aus.
- **Application Manager** – gar kein Backend; alles liegt in IndexedDB. Drei Build-_Flavors_
  aus einer Codebasis (local, production, demo) halten Funktionen, die nur für den Entwickler
  gedacht sind, aus dem öffentlichen Bundle heraus.
