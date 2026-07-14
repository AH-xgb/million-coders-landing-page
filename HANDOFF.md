# Million Coders — handoff notes (July 2026)

> **UPDATE 2026-07-14:** the mockups below are now IMPLEMENTED as a functional static
> site in `site/` (plain HTML/JS, localStorage, in-browser Python judge via Pyodide).
> Read `site/README.md` first — it has the architecture, what works, and the TODO list.
> The `.dc.html` files remain the design reference; new page designs still start there.
>
> **UPDATE 2026-07-14 (later):** Ala decided to build the real app with **Django**.
> `django-templates/` now holds script-free static HTML of every page/state, generated
> from `site/` (see its README for the wiring guide). `site/` stays as the behavioral
> reference and demo. A styled `site/404.html` exists; bad lesson/problem ids route to it.

An ATAST program (Tunisia). Kids coding platform + national challenge, grades 1–9, 4 leagues:
Explorers Gr1–2 · Builders Gr3–4 · Creators Gr5–6 · Champions Gr7–9. Initial participation free.
Leagues are NOT caged to one language (Scratch, Python-blocks/low-level Python, Python, Web, C/C++, Arduino sims).

## Brand / design system (established, follow it)
- Fonts: 'Baloo 2' + 'Baloo Bhaijaan 2' (display), 'Nunito' + 'Cairo' (body). Google Fonts.
- Colors: bg #f2fbfb, ink #123a3f, teal #0fa3a3 (dark #0a6f6f), card border #d5efef, teal tint #e6f6f6,
  **orange accent (user-chosen): #FFAB4D bg / #BF5D00 text / #d98a2b shadow / #ffe9d1 tint**, dark section #123a3f.
- Style: rounded 20–26px cards, 2–2.5px borders, pill buttons with hard offset shadows (box-shadow: 0 4-5px 0 <dark>),
  playful rotations, emoji ok (kid brand). Logo = teal rotated "M" tile + "An ATAST program" tagline underneath.
- ATAST mentions sprinkled: nav tagline, hero "⚡ An ATAST original" badge, sponsor badge, footer.
- Bilingual EN/AR everywhere: each DC has lang state read from localStorage 'mc-lang', toggle button,
  t-dict in renderVals, applyLang() sets document.documentElement.dir/lang (RTL). Follow this exact pattern.
- Auth is student-only (NO parent/school accounts): Gr1–2 picture code, Gr3–6 username+PIN, Gr7–9 email+password.
  PDFs however do include parent guides for lower leagues + platform usage guides (Module 0).

## Files done
- Million Coders Wireframes.dc.html — canvas: turn 1 (home 1a–1d, sign-in 1e–1g), turn 2 (training/problems 2a–2g).
  Tweaks: accentPalette, showNotes. User picked 1a (home) + 1e (sign-in). Mods: 2b catalog = hub main page,
  cards open a 2a-style track path; 2e (code judge) and 2f (block puzzle) coexist per league/language.
- Million Coders Home.dc.html — hi-fi, bilingual, seriousTone tweak, image-slots for mascot/prizes (empty — ask user for real images).
- Million Coders Sign In.dc.html — hi-fi grade-picker flow, bilingual, interactive.
- Million Coders Register.dc.html — hi-fi, tiered forms (avatar+3 secret pictures / PIN / email), done state, bilingual.
- Million Coders Training.dc.html — hi-fi hub: catalog of track cards → in-page track quest-path view (Module list,
  gated, self-test), live-meeting banner, bilingual. Persona: Youssef, Champions Gr8, 320 XP, fox avatar.
- Million Coders Lesson.dc.html — hi-fi: video placeholder, PDF/transcript/parent-guide chips, interactive MCQ
  quick-check that gates the "next" button, module sidebar, bilingual.
- Technical Plan.dc.html — plan only, NOT to be implemented. Covers: stack (Next.js+Postgres+CMS), Judge0 judging,
  Blockly+custom canvas robot vis, Wokwi for Arduino, video via Bunny/Vimeo, live meets (Meet for Gr7–9,
  one-way embedded stream + moderated Q&A for Gr1–6), PDFs incl. parent guides, calendar w/ ICS,
  qualification = hybrid funnel (eligibility gate → online qualifier round → onsite finals; leaderboard = tie-breaker only;
  Gr1–2 get a self-paced "challenge week"). User was undecided leaderboard vs olympiad — hybrid was recommended.
- image-slot.js, support.js (older runtime version, deliberately kept — do not delete).

## Remaining tasks (user asked, not yet done)
1. Hi-fi **Problems list** page (filters by language chips + difficulty stars, mixed judge/blocks/MCQ items,
   locked items tied to training progress, self-test banner) — wireframe 2d.
2. Hi-fi **Problem view — code judge** (statement EN/AR, hints, editor pane, Run/Submit, verdict + AI coach line) — 2e.
   Links from Problems list for older leagues.
3. Hi-fi **Problem view — block puzzle** (maze grid, block palette, run/reset, stars; voice-over note; persona should
   be a young kid, e.g. Lina Gr2) — 2f. Links from Problems list for young leagues.
4. Hi-fi **Dashboard** (stats strip, live session card, continue-lesson card, self-test unlocked, badges,
   selection-round countdown) — 2g.
5. Hi-fi **Calendar** page (NEW — month grid + upcoming list: live meets by league/region, quiz/self-test windows,
   selection rounds, finals; "Add to Google Calendar"/ICS buttons).
6. Cross-link nav on all app pages: Dashboard / Training / Problems / Calendar (pattern already in Training.dc.html —
   copy its header verbatim, highlight current page pill).
7. After pages exist: verify all with ready_for_verification.

## Notes
- App-page nav header pattern + persona chips (⚡ 320 XP, 🦊 avatar) live in Million Coders Training.dc.html — reuse.
- User edits things directly in the editor (e.g. changed banner to orange) — always grep current file state before editing.
- Wireframes remain the ideation canvas: new explorations go as a new top <section> turn (id t3, options 3a, 3b…).
