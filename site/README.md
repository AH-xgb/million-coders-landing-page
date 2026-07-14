# Million Coders — functional static site

Working version of the platform, built July 2026 from the approved `.dc.html` mockups
(which stay in the parent folder as design reference — don't delete them).

## How to run
Open `site/index.html` in a browser. That's it — no build step, no server.
Works from `file://`; all links are relative, so it can later be hosted at any URL,
including a subpath of another site's domain.

Internet is needed for: Google Fonts, and the first use of the Python judge
(Pyodide loads ~10 MB from jsDelivr, then it's browser-cached).

## What actually works
- **Register / Sign in** — tiered by grade (Gr1–2 picture code, Gr3–6 username+PIN,
  Gr7–9 email+password). Accounts live in `localStorage` (`mc-accounts`).
- **Dashboard** — real stats (XP, streak, solved, badges), live countdown to the
  Aug 8 qualifier, qualification checklist computed from progress.
- **Training** — track catalog → quest path. Modules unlock in order; lesson quick-check
  gates the "next" button; finishing a lesson gives +10 XP. Only Python L1 has content;
  other tracks show "coming soon" (C/C++ unlocks after Python L1 is 100%).
- **Problems** — filters, lock rules tied to training progress.
  - *Code judge* (`judge.html`): Python runs **in the browser** via Pyodide; Run uses the
    sample, Submit runs all hidden tests; verdict + rule-based coach line (no AI API).
  - *Block puzzle* (`puzzle.html`): custom maze engine, stars by block count,
    voice-over via browser SpeechSynthesis.
  - *Quiz* (`quiz.html`): MCQ, full score marks it solved.
- **Calendar** — real month grid (navigable), events from `data.js`,
  working "Add to Google Calendar" links and `.ics` downloads.
- **Bilingual EN/AR with RTL** everywhere — toggle stores `mc-lang` and reloads.

## Architecture (for the future backend swap)
```
assets/js/app.js    MC namespace: lang, accounts, session, progress, XP, header.
                    ALL storage goes through here → swap these functions for API
                    calls (Supabase etc.) and the pages don't change.
assets/js/data.js   MC_DATA: tracks/lessons/problems/events + MC_HELP queries.
                    This is what a CMS replaces. Plain JS (not fetch'd JSON) so
                    file:// works.
assets/js/judge.js  MCJudge: Pyodide wrapper. Replace with a Judge0 API call when
                    submissions must be trusted (see ../Technical Plan.dc.html).
assets/css/mc.css   Design system from the mockups (colors, pills, cards).
```
localStorage keys: `mc-lang`, `mc-accounts`, `mc-session`, `mc-progress-<userId>`.

## Honest limitations (say these out loud when demoing)
- Auth is **not secure**: passwords/PINs sit in plain text in the browser's
  localStorage. Fine for a demo on one machine; a real backend must replace it
  before any real child data is involved.
- Data is per-browser: clearing site data deletes accounts and progress.
- Client-side judging is cheatable (open devtools) — fine for practice,
  not for the qualification rounds.
- Videos, PDFs, live-meet links and the self-test are placeholders.

## TODO (next sessions)
1. Manual browser pass on all pages, both languages (logic is Node-tested,
   Pyodide judging in a real browser is not yet verified).
2. Proctored Exam page (mockup exists) — not ported yet.
3. Real images for home hero/prizes (placeholder tiles marked with dashed borders).
4. Decide hosting (GitHub Pages was discussed) + git init.
5. Backend phase: Supabase (accounts, progress, submissions) per Technical Plan.

## Open decisions (raised 2026-07-14, not yet decided)
- **Scratch integration**: real scratch-gui (self-hosted, open source) vs. TurboWarp
  embeds vs. keeping the custom maze. Auto-judging Scratch = static .sb3 checks
  (easy, works client-side) or Whisker test framework (github.com/se2p/whisker,
  needs a server). Submissions need the backend phase either way.
- **Arduino wiring/sim**: Wokwi supports iframe embedding of projects
  (github.com/wokwi/wokwi-embed-example); Tinkercad Circuits has /embed/ URLs for
  sharing circuits. circuito.io has no embed API — it's an authoring tool for
  generating wiring diagrams/images, useful for making exercise pictures only.
