# Portfolio

[English](#english) · [Deutsch](#deutsch)

## English

I'm Patrick, a passionate techie and a full-stack developer for almost nine years. My core
stack is **Angular, TypeScript and Java backends**. And I spent several years building **native
Android and iOS apps** with Java, Kotlin and Swift.

In my own projects the current focus is on **offline-capable PWAs without cloud lock-in**. I am
not tied to that: what matters to me is a clean architecture, tests, accessibility and a UI
that is clear and practical to use, whatever the platform. All the same, I see the future in
cloud apps, not least because of AI.

In my free time I am deep into **smart home, automation, microcontrollers and robotics**, and
I am very enthusiastic about **AI, classic machine learning and agentic engineering**.

I am looking for a **permanent position**, preferably in my region or remote.

My projects live in private repositories. This repository shows **how** I build them: the
architecture I use, the rules I write code by, how I work with coding agents, and selected
excerpts from the real code. Every app also has a demo with sample data.

### Projects

| Project | What it does | Stack | Demo |
| ------- | ------------ | ----- | ---- |
| [GymUp](projects/gym-tracker/README.md) | Offline-first PWA for planning and logging strength workouts, with sync | Angular 21, PrimeNG, Dexie, Spring Boot | [Open](https://pappletree.github.io/portfolio/gym-tracker/) |
| [Transcript Analyzer](projects/transcript-analyzer/README.md) | Watches YouTube playlists, transcribes and summarizes new videos with an LLM | Angular 21, FastAPI, faster-whisper | [Open](https://pappletree.github.io/portfolio/transcript-analyzer/) |
| [Application Manager](projects/application-manager/README.md) | Creates job application documents as PDF, entirely in the browser | Angular 21, PrimeNG, Dexie, pdfmake | [Open](https://pappletree.github.io/portfolio/application-manager/) |

### How I work

1. **[Process](docs/01-process.md)** – from idea to merged pull request: product brief,
   architecture doc, small branches, CI as the gate.
2. **[Architecture](docs/02-architecture.md)** – MVVM in Angular with signals, layered with
   ports and adapters; boundaries enforced by the linter.
3. **[Coding guidelines](docs/03-coding-guidelines.md)** – the rules every line of code follows,
   and why.
4. **[Working with coding agents](docs/04-coding-agents.md)** – how I instruct, constrain and
   review AI agents so the code still looks like mine.

### In short

- **The same architecture in every app.** Domain, application, data, core, UI and features;
  a reader who knows one project finds their way in the others.
- **Rules that matter are enforced by tools.** Layer boundaries are ESLint rules, accessibility
  is checked by axe in every E2E run, the production build is scanned for code that must not
  ship.
- **Business rules are pure functions with tests.** No framework, no I/O, easy to reason about.
- **Accessible and bilingual by default.** WCAG 2.1 AA in light and dark mode, German and
  English.
- **Agents implement, I decide.** Architecture, decisions and reviews stay with me; agents work
  on branches, open draft pull requests and must pass CI. They draw on my second brain, an
  Obsidian vault they help maintain.

### About the code excerpts

The excerpts are copied from the private repositories, sometimes shortened (marked with `// …`).
They show the code as it is, not code written for this page.

### License

Proprietary, all rights reserved: you are welcome to read this repository and try the demos. Any
other use, text and data mining and AI training are prohibited without written permission. See
[LICENSE](LICENSE).

## Deutsch

Ich bin Patrick, ein leidenschaftlicher Techie und seit knapp neun Jahren Fullstack-Entwickler.
Mein Kernstack sind **Angular, TypeScript und Java Backends**. Und ich habe mehrere Jahre
**native Android und iOS Apps** entwickelt mit Java, Kotlin und Swift.

In meinen eigenen Projekten liegt der Fokus derzeit auf **offline-fähigen PWAs ohne
Cloud-Zwang**. Festgelegt bin ich darauf nicht: Entscheidend sind für mich eine saubere
Architektur, Tests, Barrierefreiheit und eine klare, praktische Bedienung, unabhängig von der
Plattform. Die Zukunft sehe ich trotz allem in Cloud-Apps, auch aufgrund von AI.

Privat bin ich tief in der **Smart-Home-Materie** drin, in **Automatisierung, Microcontrollern
sowie Robotik** und begeistere mich sehr für das Thema **AI, klassisches Machine Learning und
Agentic Engineering**.

Ich suche eine **Festanstellung**, bevorzugt in meiner Region oder remote.

Meine Projekte liegen in privaten Repositories. Dieses Repository zeigt, **wie** ich sie baue:
die Architektur, nach der ich arbeite, die Regeln, nach denen ich Code schreibe, wie ich mit
Coding Agents arbeite, und ausgewählte Auszüge aus dem echten Code. Zu jeder App gibt es eine
Demo mit Beispieldaten.

### Projekte

| Projekt | Was es tut | Stack | Demo |
| ------- | ---------- | ----- | ---- |
| [GymUp](projects/gym-tracker/README.md#deutsch) | Offline-fähige PWA zum Planen und Protokollieren von Krafttraining, mit Synchronisation | Angular 21, PrimeNG, Dexie, Spring Boot | [Öffnen](https://pappletree.github.io/portfolio/gym-tracker/) |
| [Transcript Analyzer](projects/transcript-analyzer/README.md#deutsch) | Beobachtet YouTube-Playlists, transkribiert neue Videos und fasst sie mit einem LLM zusammen | Angular 21, FastAPI, faster-whisper | [Öffnen](https://pappletree.github.io/portfolio/transcript-analyzer/) |
| [Application Manager](projects/application-manager/README.md#deutsch) | Erstellt Bewerbungsunterlagen als PDF, komplett im Browser | Angular 21, PrimeNG, Dexie, pdfmake | [Öffnen](https://pappletree.github.io/portfolio/application-manager/) |

### Wie ich arbeite

1. **[Vorgehen](docs/01-process.md#deutsch)** – von der Idee zum gemergten Pull Request:
   Produkt-Brief, Architekturdokument, kleine Branches, CI als Schranke.
2. **[Architektur](docs/02-architecture.md#deutsch)** – MVVM in Angular mit Signals, in Schichten
   mit Ports und Adaptern; die Grenzen prüft der Linter.
3. **[Coding-Richtlinien](docs/03-coding-guidelines.md#deutsch)** – die Regeln, denen jede Zeile
   Code folgt, und warum.
4. **[Arbeit mit Coding Agents](docs/04-coding-agents.md#deutsch)** – wie ich KI-Agents anleite,
   begrenze und prüfe, damit der Code trotzdem nach mir aussieht.

### Kurz gesagt

- **Dieselbe Architektur in jeder App.** Domain, Application, Data, Core, UI und Features; wer
  ein Projekt kennt, findet sich in den anderen zurecht.
- **Wichtige Regeln prüfen Werkzeuge.** Schichtgrenzen sind ESLint-Regeln, Barrierefreiheit
  prüft axe in jedem E2E-Lauf, der Produktions-Build wird nach Code durchsucht, der nicht
  ausgeliefert werden darf.
- **Geschäftsregeln sind reine Funktionen mit Tests.** Kein Framework, kein I/O, leicht
  nachvollziehbar.
- **Barrierefrei und zweisprachig von Anfang an.** WCAG 2.1 AA im hellen und dunklen Modus,
  Deutsch und Englisch.
- **Agents setzen um, ich entscheide.** Architektur, Entscheidungen und Reviews bleiben bei mir;
  Agents arbeiten auf Branches, öffnen Draft-Pull-Requests und müssen die CI bestehen. Als
  Kontext nutzen sie mein Second Brain, eine Obsidian-Vault, die sie mitpflegen.

### Zu den Code-Auszügen

Die Auszüge stammen aus den privaten Repositories, teils gekürzt (markiert mit `// …`). Sie
zeigen den Code, wie er ist – keinen Code, der für diese Seite geschrieben wurde. Code und
Kommentare sind, wie in allen meinen Projekten, auf Englisch.

### Lizenz

Proprietär, alle Rechte vorbehalten: Lesen und Ausprobieren der Demos ist willkommen. Jede andere
Nutzung sowie Text und Data Mining und KI-Training sind ohne schriftliche Erlaubnis untersagt.
Siehe [LICENSE](LICENSE).
