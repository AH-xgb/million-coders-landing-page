# Million Coders — Django-ready templates

Static HTML versions of every page, generated 2026-07-14 from the working `site/`
prototype. **All client-side auth / progress / localStorage JS has been stripped.**
What's left is pure markup with sample content (a signed-in demo student,
"Youssef, grade 8"), ready to be turned into Django templates.

The `site/` folder stays untouched — it's the working reference for how each page
should *behave* (its `assets/js/app.js` documents every rule: XP amounts, module
unlocking, badge conditions, streaks).

## Files
| File | Page / state |
|---|---|
| `index.html` | public home |
| `404.html` | error page (Django picks up `templates/404.html` automatically when `DEBUG=False`) |
| `signin.html` | grade picker step |
| `signin-step-pictures.html` / `-pin.html` / `-email.html` | the three sign-in forms |
| `register.html` | grade picker step |
| `register-form-young.html` / `-mid.html` / `-older.html` | the three register forms |
| `register-done.html` | success state |
| `dashboard.html` | stats, badges, countdown, checklist |
| `training.html` | track catalog |
| `track.html` | one track's quest path (Python L1) |
| `lesson.html` | lesson + quick-check quiz |
| `problems.html` | problem list with filters |
| `judge.html` | code judge (statement + editor panes) |
| `puzzle.html` | block-puzzle maze |
| `quiz.html` | MCQ quiz |
| `calendar.html` | month grid + upcoming events |
| `assets/css/mc.css` | the whole design system — move to Django static files |
| `assets/js/judge.js` | Pyodide judge runner — the ONE piece of client JS worth keeping if you want in-browser Run (Submit should go to the server in Django) |

## How to wire into Django (suggested)
1. `python manage.py startapp core`, put these files in `core/templates/`,
   `mc.css` in `core/static/css/`.
2. Factor the repeated header/footer into `base.html` + `{% block content %}` —
   every app page shares the same `<header class="mc-hdr">`.
3. Replace sample values with context variables. The obvious models, matching
   `site/assets/js/data.js` (your content seed data) and the Technical Plan:
   `Student` (custom user: grade, tier, avatar, picture-code/PIN/password),
   `Track → Module → Lesson (quiz JSON)`, `Problem (kind, tests JSON, maze JSON)`,
   `Submission`, `Event`, plus computed XP/badges/streak.
4. Bilingual: the prototype re-rendered per language from JS dictionaries; in
   Django use `{% trans %}`/model fields `title_en` + `title_ar`, and set
   `dir="rtl" lang="ar"` on `<html>` when Arabic is active.
5. Interactivity that must come back as small page-scoped JS (copy logic from
   `site/`): problems filters, quiz answer picking, PIN box auto-focus, maze
   engine (`site/puzzle.html`), judge Run button (`assets/js/judge.js`).
6. Auth notes: the three tiers map to one custom User model with a `tier` field;
   picture-code and PIN are just alternative credential fields — hash them like
   passwords (`make_password`), never store plain text (the prototype did, that
   was demo-only).

## Known limitations of the generated files
- Markup is on long single lines (it came from JS-rendered strings) — run your
  editor's HTML formatter once before editing seriously.
- `judge.html`'s textarea is empty (starter code was set via JS) and hidden
  blocks (verdict, coach) were stripped with their content — see `site/judge.html`
  for their markup.
- Dashboard countdown numbers are frozen at generation time.
