# Sliding-Indent Tree

An interactive prototype for navigating a **deep (10-level) archival hierarchy** in a
narrow sidebar without truncating long titles.

The core idea: as you go deeper, the **ancestors slide left and compress** instead of
pushing the content off-screen, so the currently-open level always keeps full text
width — while sibling groups stay visually nested and legible.

## Live demo

👉 **https://qmedic55.github.io/sliding-indent-tree/**

The landing page is the main demo (*Sliding-Indent Tree — with Siblings*). The
**More prototypes →** link (top-right) opens a [gallery](gallery.html) of every
alternate approach: scroll-as-depth navigation, single-path sliding indent, the
"5 visual solutions" decision aid, the full *Library Discovery* app, and more.

## Run it locally

The prototypes use React + Babel from a CDN and load their components via in-browser
Babel, so they must be served over HTTP (not opened as `file://`):

```bash
python3 -m http.server 8000
# then open http://localhost:8000/
```

No build step and no dependencies to install. (If you just want one file you can open
directly from disk, use `Sliding-Indent Tree (standalone).html` — every dependency is
inlined into it.)

## What's in here

| File | What it is |
| --- | --- |
| `index.html` | The live demo — *Sliding-Indent Tree, with siblings* |
| `gallery.html` | Launcher linking every prototype |
| `sliding-siblings.jsx` | The demo's React component (self-contained) |
| `Sliding-Indent Tree (standalone).html` | Same demo, fully inlined into one offline file |
| `*.html` / `*.jsx` / `*.js` | The other prototypes and their components |
| `uploads/`, `*.png` | Image assets used by the prototypes |
| `DESIGN_NOTES.md` | Full design spec: tokens, the 10-level mock data, state model, a11y notes |

## Note

These files are **design references** — React via in-browser Babel + CDN, which is
great for prototyping but not how you'd ship it. In a production app, recreate the
components in your real environment and design system. See `DESIGN_NOTES.md` for the
full spec.

---

Designed in [Claude](https://claude.ai). Assembled and deployed with Claude Code.
