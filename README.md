# AI Prep

A 9-week, JD-driven roadmap to become a job-ready AI Engineer (interviews April–May 2027).

- **Plan**: 9 build weeks, then polish + apply and interview prep
- **Notes**: detailed Hinglish notes per week, readable in the browser, with an optional PDF download
- **Depth track**: everything from a broader 14-week curriculum that the core plan skips
- **For my mentor**: why this plan (market research), concept coverage, and a read-only progress snapshot link

Plain HTML/CSS/JS, no build step. Progress is stored in the browser (localStorage). Design inspired by the
[Education Academy](https://dribbble.com/shots/27363615-Education-Academy-Custom-Mobile-App-Design) concept by Ronas IT.

## Run locally

```bash
python -m http.server 5174
```

Open http://localhost:5174

## Structure

```
index.html          app shell
css/app.css         design system
js/plan.js          core 9-week plan data
js/legacy.js        older 14-week curriculum (feeds the Depth track)
js/app.js           routes, state, mentor share
notes/src/*.html    note sources (screen reader + print)
notes/*.pdf         PDF versions
ROADMAP.md          research summary behind the plan
```

## Updating notes

Edit `notes/src/weekN.html`, then regenerate the PDF:

```powershell
msedge --headless=new --no-pdf-header-footer --print-to-pdf=notes/Week-N-Notes.pdf notes/src/weekN.html
```
