# Working with coding agents

I use coding agents (Claude Code) for most of the typing. The decisions stay with me: product,
architecture, rules and review. This page shows how I set that up, so the code an agent writes
looks like code I would write.

## The division of work

| I do                                         | The agent does                                    |
| -------------------------------------------- | ------------------------------------------------- |
| Decide what to build and why (product brief) | Read the brief and the architecture before coding |
| Fix the architecture and the stack           | Implement within it, on its own branch            |
| Write the rules                              | Follow them; ask when a rule does not fit         |
| Review every pull request                    | Open draft PRs, fix CI failures, report results   |
| Decide on dependencies and licenses          | Propose, never add one on its own                 |

## Instructions in three levels

### 1. Global: how to work

Rules that hold for every repository – the workflow, Git and the limits. Excerpt:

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

### 2. Project: binding rules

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

### 3. Reference: the architecture document

The instruction file stays short because the detail lives in `docs/architecture.md` – the same
document a human developer reads. The agent gets no rules a person would not get, and keeping the
document current is part of every structural change.

## Guardrails beat instructions

An instruction can be overlooked; a failing check cannot. Everything that matters is therefore
enforced by a tool as well:

| Rule                                 | Enforced by                                                    |
| ------------------------------------ | -------------------------------------------------------------- |
| Layer boundaries                     | ESLint `no-restricted-imports` with an explanation per rule    |
| Accessibility                        | axe in the E2E suite, every page, light and dark               |
| No developer-only code in the public build | Build check scans the bundle for a marker (Application Manager) |
| Behaviour                            | Unit and E2E tests in CI; a PR leaves draft only when green    |
| Formatting                           | Prettier and ESLint                                            |

The lint messages are written for the reader who broke the rule – they say what to do instead.
An agent that hits one fixes the import instead of guessing.

## Lessons become rules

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

## Review

I review every pull request before it is merged. What I look at first:

1. **Does it solve the right problem?** Against the issue and the product brief, not just the
   description.
2. **Is it in the right layer?** Business logic in `domain/logic`, not in a component or store.
3. **Are the tests meaningful?** A bug fix test must fail without the fix.
4. **Is the architecture doc still true?**
5. **Did anything new sneak in?** Dependencies, `eslint-disable`, copied code that should be a
   shared component.

## Skills for repeated work

Recurring multi-step tasks get a **skill**: a written procedure the agent follows step by step,
with a checklist. Example: a UI critique against the design brief that ends in a plan of small,
separately reviewable pull requests. The result is the same every time, and improving the
procedure improves every future run.

## Where the agent runs

The agent runs in a container on a small server at home. I give it tasks from my phone; it works
on a branch, opens a draft pull request and reports back in a few lines. I review and merge from
anywhere. CI runs on a self-hosted runner. Nothing reaches production without my explicit
confirmation.
