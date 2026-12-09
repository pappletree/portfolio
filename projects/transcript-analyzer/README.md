# Transcript Analyzer

Watches public YouTube playlists, transcribes new videos locally (or takes their subtitles),
summarizes and tags them with an LLM and keeps transcript and summary as Markdown. An installable
Angular app manages playlists and settings, shows the archive and saves summaries as notes into a
folder on the user's device.

**Demo:** _coming soon_ – the app with a simulated server and sample videos.

<!-- Screenshots: add to ./screenshots and reference them here. -->

## Stack

| Area       | Choice                                                                 |
| ---------- | ---------------------------------------------------------------------- |
| Frontend   | Angular 21 (standalone, zoneless, signals, OnPush), PWA                |
| UI         | PrimeNG 21, Tailwind CSS 4, `marked` for Markdown                      |
| Backend    | FastAPI, APScheduler worker, yt-dlp, faster-whisper                    |
| AI         | Gemini (OpenAI possible); each user brings their own API key           |
| Storage    | Files per user on the server; notes via the File System Access API     |
| Deployment | One Docker image – the backend serves the app                          |
| Tests      | Vitest, Playwright with axe, pytest                                    |

## Highlights

- **A replaced UI, a kept pipeline.** The app started as a Streamlit prototype. I replaced the UI
  with Angular and a REST API but kept the proven Python modules for download, transcription and
  summarization untouched – the decision is recorded with its reason in the architecture doc.
- **Subtitles before Whisper.** Where a video has YouTube subtitles, they are used; local
  transcription is the fallback. That saves minutes of CPU per video on a small server.
- **One verdict on the pipeline.** A pure function turns worker activity, schedule, failures and
  connectivity into one status (`ok`, `working`, `attention`, `broken`, …) with a reason, shown
  on every page – the user never has to read logs.
- **Accounts with separated data.** Every user has their own folder; the storage module works on
  the current user only and fails instead of touching someone else's data when none is set.
- **Notes stay on the device.** The app writes Markdown notes into a folder the user picks (File
  System Access API); the server never gets access to a notes vault.

## Excerpt: matching AI tags without AI (Python)

The LLM tags every video without knowing earlier tags, which yields `smarthome` next to
`smart-home`. A small rule set merges them locally – deterministic, testable, free:

```python
"""Matching new tags against existing ones: same meaning, same spelling.

- Spelling: case, hyphens, underscores, `/` and umlauts do not count
  (`smart-home` = `smarthome`, `künstliche-intelligenz` = `kuenstliche-intelligenz`).
- Vendor in front: `adobe-lightroom` = `lightroom`, only for known vendors and only
  when at least 5 characters remain (`google-home` is not `home`).
- Singular/plural: an ending `en`, `e`, `n` or `s` does not count when at least 4
  characters remain.
- Typos: long tags (8 characters and more) that differ in one letter and have the same
  digits (`ligthroom` = `lightroom`, but `python2` != `python3`).

More general parts of a tag are deliberately not merged (`assistant` is not
`home-assistant`, `learning` is not `machine-learning`).
"""


def _typo(a: str, b: str) -> bool:
    """Only for long tags with the same digits (versions are different things)."""
    a, b = "".join(_words(a)), "".join(_words(b))
    if min(len(a), len(b)) < MIN_TYPO_LENGTH or re.findall(r"\d", a) != re.findall(r"\d", b):
        return False
    return _one_letter_apart(a, b)


def same_meaning(a: str, b: str) -> bool:
    return a == b or bool(_keys(a) & _keys(b)) or _typo(a, b)


def match_existing(tags: list[str], existing: list[str]) -> list[str]:
    """Replaces every tag by an existing one of the same meaning, without duplicates.

    An existing tag stays as it is, otherwise the most used match wins. Earlier tags of
    `tags` count as existing for the later ones (`lightroom` and `adobe-lightroom` in one
    answer give one tag).
    """
    counts = Counter(existing)
    result: list[str] = []
    for tag in tags:
        if tag not in counts:
            matches = [known for known in counts if same_meaning(tag, known)]
            tag = max(matches, key=counts.__getitem__) if matches else tag
        counts[tag] += 1
        if tag not in result:
            result.append(tag)
    return result
```

## Excerpt: a status as a type, not as a string

The pipeline verdict in the frontend domain. Union types make every state and reason explicit
instead of free text:

```ts
/**
 * How long a scheduled check may be late before it counts as overdue. The scheduler starts a
 * check on time; minutes later it is stuck or not running.
 */
export const CHECK_GRACE_MS = 10 * 60_000;

/**
 * One verdict on the pipeline: all is well, it is working right now, it needs the user, it is
 * broken (server gone, scheduler stuck, check interrupted), or it is unknown because the videos
 * and failures could not be loaded while the worker itself rests.
 */
export type PipelineHealth =
  | 'ok'
  | 'working'
  | 'attention'
  | 'broken'
  | 'unknown'
  | 'setup'
  | 'waiting'
  | 'paused';

export interface HealthVerdict {
  health: PipelineHealth;
  reason: HealthReason;
  /** Videos the reason is about (`failed`, `no_summary`), otherwise 0. */
  count: number;
}
```

## Architecture decisions (excerpt)

| Area          | Choice                                    | Why                                                                                     |
| ------------- | ----------------------------------------- | --------------------------------------------------------------------------------------- |
| Backend       | FastAPI over the existing Python modules  | yt-dlp and faster-whisper are Python libraries; the pipeline and prompts stay untouched |
| Deployment    | One container, the backend serves the app | One port, no CORS, little memory on a small server                                      |
| Local storage | Appearance and language only              | No offline data: the archive needs the server anyway                                    |
| Notes         | Saved by the app on the device            | The server gets no access to any vault; each device picks its own folder                |
| Login         | Signed session cookie, scrypt hashes      | No new dependency (Python standard library)                                             |
