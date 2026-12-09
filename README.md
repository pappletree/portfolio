# Portfolio

<!-- TODO(Patrick): two or three sentences about yourself – role, focus, what you are looking for. -->

My projects live in private repositories. This repository shows **how** I build them: the
architecture I use, the rules I write code by, how I work with coding agents, and selected
excerpts from the real code. Every app also has a demo with sample data.

## Projects

| Project | What it does | Stack | Demo |
| ------- | ------------ | ----- | ---- |
| [Gym Tracker](projects/gym-tracker/README.md) | Offline-first PWA for planning and logging strength workouts, with sync | Angular 21, PrimeNG, Dexie, Spring Boot | _coming soon_ |
| [Transcript Analyzer](projects/transcript-analyzer/README.md) | Watches YouTube playlists, transcribes and summarizes new videos with an LLM | Angular 21, FastAPI, faster-whisper | _coming soon_ |
| [Application Manager](projects/application-manager/README.md) | Creates job application documents as PDF, entirely in the browser | Angular 21, PrimeNG, Dexie, pdfmake | _coming soon_ |

## How I work

1. **[Process](docs/01-process.md)** – from idea to merged pull request: product brief,
   architecture doc, small branches, CI as the gate.
2. **[Architecture](docs/02-architecture.md)** – MVVM in Angular with signals, layered with
   ports and adapters; boundaries enforced by the linter.
3. **[Coding guidelines](docs/03-coding-guidelines.md)** – the rules every line of code follows,
   and why.
4. **[Working with coding agents](docs/04-coding-agents.md)** – how I instruct, constrain and
   review AI agents so the code still looks like mine.

## In short

- **The same architecture in every app.** Domain, application, data, core, UI and features;
  a reader who knows one project finds their way in the others.
- **Rules that matter are enforced by tools.** Layer boundaries are ESLint rules, accessibility
  is checked by axe in every E2E run, the production build is scanned for code that must not
  ship.
- **Business rules are pure functions with tests.** No framework, no I/O, easy to reason about.
- **Accessible and bilingual by default.** WCAG 2.1 AA in light and dark mode, German and
  English.
- **Agents implement, I decide.** Architecture, decisions and reviews stay with me; agents work
  on branches, open draft pull requests and must pass CI.

## About the code excerpts

The excerpts are copied from the private repositories, sometimes shortened (marked with `// …`).
They show the code as it is, not code written for this page.
