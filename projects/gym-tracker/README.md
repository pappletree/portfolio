# Gym Tracker

Offline-first PWA for planning and logging strength workouts: plans with sets and rest timers, a
fast workout logger with "last time" values and personal records, history, progress charts and
an exercise library.

**Demo:** _coming soon_ – runs entirely in the browser with sample data.

<!-- Screenshots: add to ./screenshots and reference them here. -->

## Stack

| Area        | Choice                                                    |
| ----------- | --------------------------------------------------------- |
| Frontend    | Angular 21 (standalone, zoneless, signals, OnPush), PWA   |
| UI          | PrimeNG 21, Tailwind CSS 4, own SVG charts                |
| State       | `@ngrx/signals` (`signalStore`)                           |
| Persistence | Dexie (IndexedDB), background sync                        |
| Backend     | Spring Boot, SQLite; delivers the app only after login    |
| Tests       | Vitest, Playwright (desktop + phone) with axe             |
| Languages   | German, English                                           |

## Highlights

- **Offline-first with sync.** IndexedDB is the source of truth for the UI. Every local write is
  recorded in an outbox **in the same transaction**; a sync engine pushes it and pulls remote
  changes by an opaque cursor. Pulled records never overwrite local records with unpushed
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

## Excerpt: a domain rule as a pure function

Estimated one-rep max and personal records. No Angular, no storage – just the rule, documented
where it is not obvious:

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

## Excerpt: the test next to it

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

## Excerpt: domain rules written down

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
