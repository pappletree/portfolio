# GymUp

_Chin up, keep going._

[English](#english) · [Deutsch](#deutsch)

## English

Offline-first PWA for planning and logging strength workouts: plans with sets and rest timers, a
fast workout logger with "last time" values and personal records, history, progress charts, an
exercise library and a short tutorial for the first start.

**Demo:** [https://pappletree.github.io/portfolio/gym-tracker/](https://pappletree.github.io/portfolio/gym-tracker/) – runs entirely in the browser with sample data.

**Desktop**

| | |
| --- | --- |
| ![Start page with the training rotation](screenshots/home.png) | ![Progress over three months](screenshots/progress.png) |
| _Start page with the training rotation_ | _Progress over three months_ |
| ![A completed workout](screenshots/workout.png) | ![Exercise library, one muscle group open](screenshots/exercises.png) |
| _A completed workout_ | _Exercise library, one muscle group open_ |

**Phone**

| | | | |
| --- | --- | --- | --- |
| ![Start page](screenshots/phone-home.png) | ![Logging a set during a workout](screenshots/phone-workout.png) | ![Progress](screenshots/phone-progress.png) | ![The tutorial on the first start](screenshots/phone-tutorial.png) |
| _Start page_ | _Logging a set during a workout_ | _Progress_ | _The tutorial on the first start_ |

### Stack

| Area        | Choice                                                    |
| ----------- | --------------------------------------------------------- |
| Frontend    | Angular 21 (standalone, zoneless, signals, OnPush), PWA   |
| UI          | PrimeNG 21, Tailwind CSS 4, own SVG charts                |
| State       | `@ngrx/signals` (`signalStore`)                           |
| Persistence | Dexie (IndexedDB), background sync                        |
| Backend     | Spring Boot, SQLite; delivers the app only after login    |
| Tests       | Vitest, Playwright (desktop + phone) with axe             |
| Languages   | German, English                                           |

### Highlights

- **Offline-first with sync.** IndexedDB is the source of truth for the UI. Every local write is
  recorded **in the same transaction** in an outbox – a queue of changes not yet sent. A sync
  engine sends the queue and fetches remote changes with a cursor, a marker of how far it has
  read, so each round fetches only what is new. Pulled records never overwrite local records with unpushed
  changes.
- **One-line persistence switch.** `local`, `sync` or `remote` – features never notice (see
  [Architecture](../../docs/02-architecture.md#model-ports-and-adapters)).
- **Derived, never stored.** Personal records are computed from the history, so correcting a past
  workout can never leave a stale record.
- **Access control that works offline.** The installed app runs from the service worker cache,
  possibly offline, while the session may end. A pure function decides between `open`, `grace`
  (a running workout may be finished within 24 h) and `locked`.
- **Accessible charts without a chart library.** Each chart offers its values as a paged data
  table; long series are thinned with Largest-Triangle-Three-Buckets, which keeps peaks such as
  records visible.
- **Every feature described, and a tutorial built on it.** Each feature has a description in
  plain language, in English and German, that changes together with the feature. The tutorial
  shown on the first start draws its texts from these descriptions and shows the real page
  behind each step.

### Excerpt: a domain rule as a pure function

A **domain rule** is knowledge about the subject itself – here strength training – independent of
screens and storage: how the maximal weight for one repetition is estimated, and what counts as a
personal record. A **pure function** computes its result from its inputs only: no database, no
Angular, no clock. The same input always gives the same output, so the rule is easy to read and to
test (the test follows below). Comments explain what is not obvious:

```ts
/** Above this rep count, 1RM estimates become too inaccurate to be useful. */
export const MAX_REPS_FOR_ONE_REP_MAX = 12;

/**
 * Estimated one-rep max (Epley). A single rep is the weight itself.
 * Returns `null` when no meaningful estimate is possible.
 */
export function estimateOneRepMax(weight: number, reps: number): number | null {
  if (!(weight > 0) || !(reps > 0) || reps > MAX_REPS_FOR_ONE_REP_MAX) return null;
  return reps === 1 ? weight : weight * (1 + reps / 30);
}

/**
 * Estimated one-rep max of a set. With a recorded effort the reps left in reserve count as
 * well (reps to failure = reps + RIR), so an easy set is not mistaken for a maximal one.
 */
export function estimateSetOneRepMax(
  set: Pick<SessionSet, 'weight' | 'reps' | 'rpe'>,
): number | null {
  const reserve = set.rpe === undefined ? 0 : rirFromRpe(set.rpe);
  return estimateOneRepMax(set.weight, set.reps + reserve);
}

/**
 * What a set beat:
 * - `weight`: heaviest (added) weight
 * - `e1rm`: best estimated 1RM (weighted exercises)
 * - `reps`: most reps in one set (body-weight and assisted exercises)
 * - `assistance`: least assistance (assisted exercises; lower is better)
 */
export type RecordKind = 'weight' | 'e1rm' | 'reps' | 'assistance';

const RECORD_KINDS: Record<LoadType, readonly RecordKind[]> = {
  weighted: ['weight', 'e1rm'],
  bodyweight: ['reps', 'weight'],
  assisted: ['reps', 'assistance'],
};

/** `a` is strictly better than `b` (assistance: lower is better). */
export function isBetterRecord(kind: RecordKind, a: number, b: number | undefined): boolean {
  if (b === undefined) return true;
  return kind === 'assistance' ? a < b : a > b;
}
```

### Excerpt: the test next to it

Builders keep each test focused on what it checks:

```ts
describe('buildRecordBaseline', () => {
  it('collects bests of completed sets from sessions completed before the cut-off', () => {
    const baseline = buildRecordBaseline(
      [
        session(1_000, 'bench', [
          { weight: 60, reps: 10 },
          { weight: 100, reps: 1, completed: false },
        ]),
        session(2_000, 'bench', [{ weight: 70, reps: 3 }]),
        session(3_000, 'bench', [{ weight: 90, reps: 1 }]),
        session(undefined, 'bench', [{ weight: 120, reps: 1 }]),
      ],
      [catalogScope('bench')],
      3_000,
    );

    expect(baseline.get('bench')).toEqual({ weight: 70, e1rm: 80 });
  });
});
```

### Excerpt: domain rules written down

From the architecture document – invariants the code relies on without re-checking them:

> - **Weights are stored in kilograms**, also when the user works in pounds. Conversion happens
>   only at the edges: display (`WeightPipe`) and input. Calculations, charts and records
>   therefore never depend on the chosen unit.
> - **Effort is stored as RPE** (10 = failure). Reps in reserve (RIR = 10 − RPE) is only a
>   display and input scale chosen in the settings.
> - **Sets count for muscle groups by share**: fully for the exercise's muscle group, half for
>   each secondary one – the common "fractional" counting, supported by the dose-response
>   meta-regression of Pelland et al. (2024).
> - **Only completed working sets count.** Warm-up sets and open sets are ignored by volume,
>   records and progression.

More: the [MVVM walkthrough](../../docs/02-architecture.md) uses this app's exercise library as
its example (store, page and presentational component).

## Deutsch

Offline-fähige PWA zum Planen und Protokollieren von Krafttraining: Pläne mit Sätzen und
Pausentimern, ein schneller Trainingslogger mit Werten vom „letzten Mal" und persönlichen
Rekorden, Verlauf, Fortschrittsdiagramme, eine Übungsbibliothek und ein kurzes Tutorial für den
ersten Start.

**Demo:** [https://pappletree.github.io/portfolio/gym-tracker/](https://pappletree.github.io/portfolio/gym-tracker/) – läuft komplett im Browser, mit Beispieldaten.

**Desktop**

| | |
| --- | --- |
| ![Startseite mit Trainingsrotation](screenshots/home.png) | ![Fortschritt über drei Monate](screenshots/progress.png) |
| _Startseite mit Trainingsrotation_ | _Fortschritt über drei Monate_ |
| ![Ein abgeschlossenes Training](screenshots/workout.png) | ![Übungsbibliothek, eine Muskelgruppe geöffnet](screenshots/exercises.png) |
| _Ein abgeschlossenes Training_ | _Übungsbibliothek, eine Muskelgruppe geöffnet_ |

**Smartphone**

| | | | |
| --- | --- | --- | --- |
| ![Startseite](screenshots/phone-home.png) | ![Satz erfassen im laufenden Training](screenshots/phone-workout.png) | ![Fortschritt](screenshots/phone-progress.png) | ![Das Tutorial beim ersten Start](screenshots/phone-tutorial.png) |
| _Startseite_ | _Satz erfassen im laufenden Training_ | _Fortschritt_ | _Das Tutorial beim ersten Start_ |

### Stack

| Bereich     | Wahl                                                      |
| ----------- | --------------------------------------------------------- |
| Frontend    | Angular 21 (standalone, zoneless, Signals, OnPush), PWA   |
| UI          | PrimeNG 21, Tailwind CSS 4, eigene SVG-Diagramme          |
| Zustand     | `@ngrx/signals` (`signalStore`)                           |
| Persistenz  | Dexie (IndexedDB), Synchronisation im Hintergrund         |
| Backend     | Spring Boot, SQLite; liefert die App erst nach dem Login  |
| Tests       | Vitest, Playwright (Desktop + Smartphone) mit axe         |
| Sprachen    | Deutsch, Englisch                                         |

### Highlights

- **Offline-first mit Synchronisation.** IndexedDB ist die Quelle der Wahrheit für die
  Oberfläche. Jeder lokale Schreibvorgang landet **in derselben Transaktion** in einer Outbox –
  einer Warteschlange noch nicht gesendeter Änderungen. Eine Sync-Engine schickt sie ab und holt
  Änderungen vom Server über einen Cursor, eine Markierung, wie weit sie schon gelesen hat, sodass
  jede Runde nur Neues holt. Vom
  Server geholte Datensätze überschreiben nie lokale Datensätze mit noch nicht übertragenen
  Änderungen.
- **Persistenz-Wechsel in einer Zeile.** `local`, `sync` oder `remote` – die Features merken davon
  nichts (siehe [Architektur](../../docs/02-architecture.md#modell-ports-und-adapter)).
- **Abgeleitet, nie gespeichert.** Persönliche Rekorde werden aus der Historie berechnet; ein
  korrigiertes altes Training kann daher nie einen veralteten Rekord hinterlassen.
- **Zugriffskontrolle, die offline funktioniert.** Die installierte App läuft aus dem Cache des
  Service Workers, womöglich offline, während die Sitzung ablaufen kann. Eine reine Funktion
  entscheidet zwischen `open`, `grace` (ein laufendes Training darf innerhalb von 24 h beendet
  werden) und `locked`.
- **Barrierefreie Diagramme ohne Diagrammbibliothek.** Jedes Diagramm bietet seine Werte als
  seitenweise Datentabelle an; lange Reihen werden mit Largest-Triangle-Three-Buckets ausgedünnt,
  das Spitzen wie Rekorde sichtbar hält.
- **Jedes Feature beschrieben, darauf baut ein Tutorial auf.** Zu jedem Feature gibt es eine
  Beschreibung in einfacher Sprache, auf Deutsch und Englisch, die sich zusammen mit dem Feature
  ändert. Das Tutorial beim ersten Start bezieht seine Texte aus diesen Beschreibungen und zeigt
  hinter jedem Schritt die echte Seite.

### Auszug: eine Domänenregel als reine Funktion

Eine **Domänenregel** ist Wissen über das Fachgebiet selbst – hier Krafttraining –, unabhängig von
Bildschirmen und Speicher: wie das Maximalgewicht für eine Wiederholung geschätzt wird und was als
persönlicher Rekord zählt. Eine **reine Funktion** berechnet ihr Ergebnis nur aus ihren Eingaben:
keine Datenbank, kein Angular, keine Uhr. Gleiche Eingabe ergibt immer dasselbe Ergebnis, deshalb
ist die Regel leicht zu lesen und zu testen (der Test folgt unten). Kommentare erklären, was nicht
offensichtlich ist:

```ts
/** Above this rep count, 1RM estimates become too inaccurate to be useful. */
export const MAX_REPS_FOR_ONE_REP_MAX = 12;

/**
 * Estimated one-rep max (Epley). A single rep is the weight itself.
 * Returns `null` when no meaningful estimate is possible.
 */
export function estimateOneRepMax(weight: number, reps: number): number | null {
  if (!(weight > 0) || !(reps > 0) || reps > MAX_REPS_FOR_ONE_REP_MAX) return null;
  return reps === 1 ? weight : weight * (1 + reps / 30);
}

/**
 * Estimated one-rep max of a set. With a recorded effort the reps left in reserve count as
 * well (reps to failure = reps + RIR), so an easy set is not mistaken for a maximal one.
 */
export function estimateSetOneRepMax(
  set: Pick<SessionSet, 'weight' | 'reps' | 'rpe'>,
): number | null {
  const reserve = set.rpe === undefined ? 0 : rirFromRpe(set.rpe);
  return estimateOneRepMax(set.weight, set.reps + reserve);
}

/**
 * What a set beat:
 * - `weight`: heaviest (added) weight
 * - `e1rm`: best estimated 1RM (weighted exercises)
 * - `reps`: most reps in one set (body-weight and assisted exercises)
 * - `assistance`: least assistance (assisted exercises; lower is better)
 */
export type RecordKind = 'weight' | 'e1rm' | 'reps' | 'assistance';

const RECORD_KINDS: Record<LoadType, readonly RecordKind[]> = {
  weighted: ['weight', 'e1rm'],
  bodyweight: ['reps', 'weight'],
  assisted: ['reps', 'assistance'],
};

/** `a` is strictly better than `b` (assistance: lower is better). */
export function isBetterRecord(kind: RecordKind, a: number, b: number | undefined): boolean {
  if (b === undefined) return true;
  return kind === 'assistance' ? a < b : a > b;
}
```

### Auszug: der Test daneben

Builder halten jeden Test auf das fokussiert, was er prüft:

```ts
describe('buildRecordBaseline', () => {
  it('collects bests of completed sets from sessions completed before the cut-off', () => {
    const baseline = buildRecordBaseline(
      [
        session(1_000, 'bench', [
          { weight: 60, reps: 10 },
          { weight: 100, reps: 1, completed: false },
        ]),
        session(2_000, 'bench', [{ weight: 70, reps: 3 }]),
        session(3_000, 'bench', [{ weight: 90, reps: 1 }]),
        session(undefined, 'bench', [{ weight: 120, reps: 1 }]),
      ],
      [catalogScope('bench')],
      3_000,
    );

    expect(baseline.get('bench')).toEqual({ weight: 70, e1rm: 80 });
  });
});
```

### Auszug: aufgeschriebene Domänenregeln

Aus dem Architekturdokument (übersetzt) – Invarianten, auf die sich der Code verlässt, ohne sie
erneut zu prüfen:

> - **Gewichte werden in Kilogramm gespeichert**, auch wenn der Nutzer in Pfund arbeitet. Die
>   Umrechnung passiert nur an den Rändern: Anzeige (`WeightPipe`) und Eingabe. Berechnungen,
>   Diagramme und Rekorde hängen daher nie von der gewählten Einheit ab.
> - **Die Anstrengung wird als RPE gespeichert** (10 = Muskelversagen). Wiederholungen in Reserve
>   (RIR = 10 − RPE) sind nur eine in den Einstellungen wählbare Anzeige- und Eingabeskala.
> - **Sätze zählen anteilig für Muskelgruppen**: voll für die Muskelgruppe der Übung, halb für jede
>   sekundäre – die übliche „fraktionale" Zählung, gestützt durch die Dosis-Wirkungs-Metaregression
>   von Pelland et al. (2024).
> - **Nur abgeschlossene Arbeitssätze zählen.** Aufwärmsätze und offene Sätze ignorieren Volumen,
>   Rekorde und Progression.

Mehr: Der [MVVM-Rundgang](../../docs/02-architecture.md#deutsch) nutzt die Übungsbibliothek dieser
App als Beispiel (Store, Page und Präsentationskomponente).
