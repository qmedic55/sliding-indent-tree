# Handoff: Eastbrook Collection Discovery — Deep-Hierarchy Tree Navigation

## Overview
This package contains design prototypes for an **academic library / archival "Collection Discovery" system** — a federated discovery UI in the genre of Ex Libris Primo / ProQuest Summon, but an original design (not a clone of any product). The headline problem these prototypes solve is **navigating a deeply nested archival hierarchy (up to 10 levels) inside a fixed-width sidebar without truncating long titles** — the "deep-tree × long-label trilemma."

There are two layers here:
1. **The full discovery app** (`Library Discovery.html`) — home, search results with facets + AI assistant, item detail, and a Collection Discovery module with three side-panel layout variants.
2. **The navigation R&D** (the `Sliding-Indent*`, `Scroll-as-Depth`, and `Deep Tree — 5 Visual Solutions` files) — focused explorations of how to show a 10-level tree with long labels. **The sliding-indent tree is the recommended direction.**

## About the Design Files
The files in this bundle are **design references created in HTML/React-via-Babel** — prototypes showing intended look and behavior, **not production code to copy directly**. They load React 18 + Babel from a CDN and use inline JSX for speed of iteration. The task is to **recreate these designs in the target codebase's existing environment** (e.g. a real React + bundler app, Vue, etc.) using its established component patterns, design-token system, and state management — or, if no front-end exists yet, to choose an appropriate framework (React recommended) and implement there. Do not ship the Babel-in-browser setup to production.

## Fidelity
**High-fidelity.** Final colors, typography, spacing, and interactions are specified below and present in the files. Recreate pixel-closely using the codebase's libraries. The one exception: cover/hero imagery is represented by CSS gradients as placeholders — replace with real assets.

---

## Design Tokens

### Color (the "Library" theme — default)
| Token | Hex | Use |
|---|---|---|
| `--paper` | `#f3eee2` | App background |
| `--paper-2` | `#e6dfc9` | Gutters, compressed panels, secondary surfaces |
| `--surface` | `#fbf8ef` | Cards, panels, sidebar background |
| `--ink` | `#1c1814` | Primary text, dark UI (rails, buttons) |
| `--ink-2` | `#3a342c` | Secondary text |
| `--muted` | `#6c655a` | Tertiary text, metadata, level tags |
| `--hairline` | `#d8cfba` | Standard borders/dividers |
| `--hairline-2` | `#c5b99c` | Stronger borders, indent guide rails |
| `--accent` | `#6a1f23` | Oxblood — active state, links, highlights |
| `--accent-ink` | `#fbf8ef` | Text on accent |
| `--accent-soft` | `#f0d8d4` | Active-row background wash |
| `--good` | `#2f5a3a` | Availability "on shelf / online" |
| `--warn` | `#8a4a1f` | "Checked out" |
| folder icon | `#9a6b35` | Closed/open folder glyph color |

Two alternate themes exist (toggleable): **Forest** (deep green accent `#1f3a2e`) and **Midnight** (navy paper `#0f1622`, gold accent `#d4a358`). Tokens are CSS custom properties on `:root`; theme switch overwrites them.

### Depth color ramp (used in some tree variants for per-level color)
`["#1f3a2e","#2c5544","#406b51","#5a7d3a","#8a7a1f","#8a4a1f","#8a2f1f","#6a1f23","#5a1f3a","#3a2b56"]` (L1→L10)

### Typography
- **Serif** — `"Newsreader"` (Google Fonts), weights 400/500/600. Used for titles, node names, headings, abstracts. Tracking `-0.005em` to `-0.015em` on large sizes.
- **Sans** — `"Geist"`, weights 400/500/600. Body, UI, labels.
- **Mono** — `"Geist Mono"`, weights 400/500. Call numbers, DOIs, level tags (`L7/10`), counts.
- **Small-caps label pattern**: Geist, 9–10.5px, `letter-spacing: 0.13em–0.14em`, `text-transform: uppercase`, weight 600, color `--muted`. Used pervasively as section/level eyebrows.

### Spacing & sizing
- Sidebar (finding-aid panel) width: **380px** (varies 360–380 across files; standardize to 380).
- App content max-width: **1248px**, centered, with ~96px page gutters on the discovery lobby/screens.
- Tree row height: **30px** (32px in one variant).
- Row vertical rhythm uses 6–9px padding; section padding 10–14px.
- No rounded corners on data surfaces (cards, panels, rows) — square is intentional. Pills/badges may be square or fully round (`border-radius: 999px`) depending on context.

---

## The Core Problem (read this first)
In a fixed ~380px sidebar you cannot simultaneously: (1) show depth via classic indentation, (2) show full long labels, and (3) stay narrow. Past ~4 levels, indentation eats all horizontal room and long archival titles truncate. Every viable solution either stops spending width on depth, spends vertical space, or moves full text out of the tree. The **sliding-indent** approach (below) is the recommended resolution.

---

## Screens / Views

### A. Sliding-Indent Tree — RECOMMENDED navigator
**Files:** `Sliding-Indent Tree.html` + `sliding-indent.jsx` (single path), and `Sliding-Indent Tree — with Siblings.html` + `sliding-siblings.jsx` (full breadth — **use this one as the reference**).

**Purpose:** Browse a 10-level archival finding aid in a narrow sidebar while keeping long titles readable.

**Layout:** Two-pane. Left = 380px finding-aid sidebar (`--surface` bg, right border `--hairline`). Right = reading pane (`--paper-2` bg) that always shows the **full** title of the selected node (this is the always-correct fallback for any text that still truncates in the tree). Top app bar 52px (`--paper`, bottom `--hairline`) with an "E" logo tile (26px, `--ink` bg, serif).

**The mechanic (this is the whole point):**
- The tree shows the chosen lineage from root to the currently-open depth, with each on-path node's siblings listed at that level (classic tree order: a node, then its expanded subtree, then its siblings).
- **Indent is dynamic, not fixed.** Define an indent "window" `WINDOW = 2` (the deepest 2–3 levels). For levels within the window of the deepest-open level, indent per level = **22px** (`INDENT`). For ancestor levels above the window, indent per level compresses to **9px** (`COMPRESSED`) — never 0, so sibling groups stay visibly nested.
- Net effect: as you open deeper, **ancestors slide left and align toward the gutter**, freeing horizontal room so the deepest (newly opened) level always keeps the same generous text width. Collapsing reverses it 1:1.
- `x(depth) = GUTTER(12px) + Σ indentUnit(k)` for k=0..depth-1, where `indentUnit(k) = (openMax - k) <= WINDOW ? 22 : 9`.
- **Animate only `padding-left`** with `transition: padding-left .32s cubic-bezier(.4,0,.2,1)`. Do NOT animate vertical position (`top`) — an earlier version did and it produced flying-row artifacts during rapid depth changes. Rows reflow in normal document order; only their left inset transitions.
- **Faint vertical depth rails**: for each open path level draw a 1px `--hairline-2` line at that level's x+18, opacity 0.5, transitioned on `left`. Helps read structure when compressed.

**Row anatomy (30px tall):**
- Left inset = computed `x(depth)`.
- Disclosure triangle: 9px SVG caret, `--muted`, rotates 90° when open (`transition: transform .2s`). Opacity drops to ~0.3 for compressed ancestors. Leaves show none.
- Icon: folder closed (`#9a6b35`), folder open (`#9a6b35`), or document (`--muted`) for leaf (Component level). 13px.
- Label: Geist 12.5px. Active node weight 600 + color `--accent`; on-path ancestors weight 500; siblings weight 400. `white-space: nowrap; overflow: hidden; text-overflow: ellipsis`.
- Right-aligned level tag: Geist Mono 8.5px, `--hairline-2` (or `--accent` when active), e.g. "Subfile".
- Active row: `--accent-soft` background, 2px left border `--accent`. Frontier (next-level, not-yet-opened) children render at ~0.92 opacity.

**Interactions:**
- Click an ancestor row → jump to that depth (`setOpenMax(depth)`), collapsing everything deeper.
- Click the highlighted/path child in the frontier → drill one level deeper.
- Stepper in the panel header ("− up" / "down ↓") changes depth by ±1. (In production, wire depth to expand/collapse on row click and to scroll; see "Scroll-as-Depth" variant for the scroll-driven feel.)
- Header shows `Depth L{n} / 10` as a `--accent` small-caps label.
- Reading pane updates to the selected node's level tag + full serif title (23px).

**The 10-level mock hierarchy (use verbatim for parity):**
Fonds → Series → Subseries → Group → Subgroup → File → Subfile → Item group → Item → Component, with this chosen path and siblings:
- **Fonds:** "Mira K. Adesanya Coastal Adaptation Photographic Archive" — sibs: Field Studies and On-Site Documentation*, Press & Media Coverage, Maps Plans & Surveys, Oral Histories
- **Series:** "Field Studies and On-Site Documentation" — sibs: Europe — Low Countries*, North America — Gulf & Eastern Seaboard, West Africa, Asia-Pacific Deltas
- **Subseries:** "Europe — Low Countries" — sibs: Netherlands*, Belgium, Luxembourg
- **Group:** "Netherlands" — sibs: Rotterdam Metropolitan Region*, Amsterdam, Nijmegen, Dordrecht
- **Subgroup:** "Rotterdam Metropolitan Region" — sibs: Maeslantkering Storm Surge Barrier*, Boompjes Embankment, Katendrecht Walkway
- **File:** "Maeslantkering Storm Surge Barrier" — sibs: 1998 Commissioning and Acceptance Testing*, 2014 Decadal Stress Test, 2021 Structural Inspection
- **Subfile:** "1998 Commissioning and Acceptance Testing" — sibs: Roll 14 — Second Full-Closure Stress Test*, Roll 15 — Public Observation Crowd, Contact Sheet A
- **Item group:** "Roll 14 — Second Full-Closure Stress Test" — sibs: Frame 21 — Northern Gate Approach, Frame 22 — Northern Gate Sealing Sequence*, Frame 23 — Barrier Fully Sealed
- **Item:** "Frame 22 — Northern Gate Sealing Sequence" — sibs: Recto — Silver gelatin print full frame, Verso — Engineer's annotation in pencil*, Conservation note — surface abrasion, Rights & reproduction statement
- **Component (leaf):** "Verso — Engineer's annotation in pencil"
(`*` = the node on the drilled path.)

**Known tradeoff to preserve:** the Fonds title is longer than the panel even at the gutter, so it still ellipsizes — the reading pane carries full text. Acceptable and expected. From L2 down, everything fits.

### B. Scroll-as-Depth Tree (alternate interaction)
**Files:** `Scroll-as-Depth Navigation.html` + `scroll-depth.jsx`.
Same classic tree, but **wheel/scroll drives depth**: scrolling down opens the next folder on the path (folders are NOT pre-expanded — they open progressively), scrolling up collapses. The open folder is kept pinned in view (auto-translate so it never drifts off-screen). Includes a subtle horizontal ease (~8px/level) so deep labels gain a little room, and a depth pill `L{n}/10` + progress rail. Wheel-driven: accumulate `deltaY`, clamp to `[0,(N-1)*STEP]`, `depth = round(accum/STEP)`, `STEP≈96px`. Use this if you want the "depth is physical / one-level-per-scroll" feel rather than click-to-expand.

### C. Deep-Tree Solution Set (decision aid — not for production)
**Files:** `Deep Tree — 5 Visual Solutions.html` + `tree-solutions.jsx` (+ `design-canvas.jsx`).
A side-by-side canvas of five approaches to the trilemma, each annotated with how it wins: (1) Ratcheting re-root, (2) Miller columns, (3) Capped indent + middle-truncation, (4) Focused-row-wraps-to-2-lines, (5) Indent-free outline (depth via colored spine + Ln chip). Use this to understand the design rationale and as a menu if sliding-indent doesn't fit. Each is a 460×660 artboard.

### D. Full Discovery App (context)
**Files:** `Library Discovery.html` + `app.jsx`, `components.jsx`, `screens.jsx`, `screens-collections.jsx`, `data.js`, `data-collections.js`, `tweaks-panel.jsx`.
The surrounding product the navigator lives in:
- **Home** — federated search bar with live suggestions, "library at a glance" stats, collection tiles, recently-catalogued grid.
- **Search results** — left facet rail (resource type, availability, year, subject, language), active-filter chips, "did you mean," term highlighting, list/card layouts, sort, pagination, and an **AI Research Assistant** side panel (calls `window.claude.complete`, contextualized on top results, suggested follow-ups).
- **Item detail** — tabbed (overview / citations / related / bibliographic), abstract in serif, an SVG **citation graph** (cites ← center → cited-by), shelf map for physical items, online-access list for digital, subject-librarian card.
- **Collection Discovery** — a lobby of three "prototype collections," each opening into one of three side-panel layouts for coexisting hierarchy + facets: **V1** three columns (Hierarchy 224 / Refine 224 / content; each panel independently collapsible to a 44px rail; results grid reflows 4→5→6 cols as panels collapse), **V2** slim 52px activity rail that toggles one 248px panel between Hierarchy and Filters, **V4** one 280px column with [Hierarchy | Filters] tabs. Deep-link via `?start=<collection-id>` (`coastal-adaptation`, `wexler-maps`, `faculty-papers`).

---

## Interactions & Behavior (cross-cutting)
- **Transitions:** indent slide `.32s cubic-bezier(.4,0,.2,1)`; chevron rotate `.2s`; panel collapse uses width transition on the grid column. Respect `prefers-reduced-motion` in production.
- **Hover/active/focus:** rows get `--accent-soft` wash on active; add a hover wash (e.g. `--paper-2`) and real keyboard focus rings in production (the prototypes use `cursor: default` and omit focus styling — **add proper a11y**: roving-tabindex tree, arrow-key up/down to move, left/right to collapse/expand, `aria-expanded`, `aria-level`, `role="tree"/"treeitem"`, and `title` tooltips on truncated labels).
- **Reading pane** always reflects the selected node and always shows untruncated text.

## State Management
- `openMax` (int 0–9): deepest currently-open level. Drives indent compression and which rows render.
- `selected` node id / path: the active row; drives the reading pane.
- Per-variant: `v2Mode` ('tree'|'filter'), `v4Tab` ('tree'|'filter'), `v1HCollapsed`/`v1FCollapsed` (booleans), facet selections (`{groupId: string[]}`), `layout` ('grid'|'list'), wheel `accum` for scroll-depth.
- In a real app: hierarchy + items come from an API (archival finding aids are often EAD/XML or ArchivesSpace JSON). Model nodes as `{id, level, title, childIds[], itemCount}` and lazy-load children.

## Assets
- **Fonts:** Newsreader, Geist, Geist Mono (Google Fonts). Swap to your app's equivalents if it has a type system; otherwise import these.
- **Icons:** inline stroke SVGs (folder, folder-open, document, caret, filter, chevrons, search, bookmark, info). Replace with your icon library (1.4 stroke weight, ~13–16px).
- **Imagery:** all covers/heroes are CSS gradient placeholders — replace with real catalog images.
- No third-party UI framework is used; styling is inline-style objects + CSS custom properties.

## Files
- `Sliding-Indent Tree — with Siblings.html`, `sliding-siblings.jsx` — **primary navigator reference**
- `Sliding-Indent Tree.html`, `sliding-indent.jsx` — single-path version of the same mechanic
- `Scroll-as-Depth Navigation.html`, `scroll-depth.jsx` — scroll-driven alternate
- `Deep Tree — 5 Visual Solutions.html`, `tree-solutions.jsx`, `design-canvas.jsx` — rationale / option set
- `Library Discovery.html`, `app.jsx`, `components.jsx`, `screens.jsx`, `screens-collections.jsx`, `data.js`, `data-collections.js`, `tweaks-panel.jsx` — full surrounding app
- `index.html` — links to each prototype in this bundle
