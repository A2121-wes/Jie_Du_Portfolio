# CLAUDE.md

Guidance for Claude Code (and any future contributor) working in this repo.

## What this is

A single-page personal portfolio for **Jie Du** — a VS Code / code-editor themed,
fullscreen snap-scrolling timeline built from his resume and LinkedIn profile.

**Pure HTML + CSS + vanilla JavaScript. No frameworks, no build step, no package manager.**
Open `index.html` directly in a browser; that is the entire toolchain.

```bash
open index.html          # macOS
node --check script.js   # the only "test" — syntax check before opening
```

The one external dependency is the JetBrains Mono webfont from Google Fonts
(`index.html` `<head>`). Everything else is self-contained; the card noise texture is an
inline `data:` SVG with `feTurbulence`, the favicon is an inline SVG emoji.

## Files

| File | Role |
| --- | --- |
| `index.html` | Page skeleton only — boot screen, empty mount points, fixed chrome, modal, hover widget |
| `styles.css` | All styling; CSS custom properties at `:root` are the theme |
| `script.js` | Content data + theme registry + every behavior (render, boot, spine, snap, hover, modal) |

**All resume/profile content lives in `script.js`, not in `index.html`.**
`index.html` contains no timeline copy at all — the entry sections, the skills body, the
featured project and the project groups are injected into `#entries`, `#skillsBody`,
`#featuredMount` and `#projectGroups` on load.

## Page structure

The document holds **two views**, `.view-timeline` (the `.scroller`) and `.view-projects`,
crossfaded by `body[data-view]`. See "Views" below.

`.scroller` (`height: 100vh`, `overflow-y: scroll`, `scroll-snap-type: y mandatory`) wraps
`.track`, which holds, in order:

1. `#sec-intro` — the cold-boot terminal screen
2. `#entries` — one `.snap.entry` section per `TIMELINE` item, injected by JS
3. `#sec-skills` — `skills.json` card
4. `#sec-contact` — `contact.sh` terminal card
5. `#sec-projects` — `cd_projects.sh` call-to-action into the projects view

Every pane is `.snap { height: 100vh; scroll-snap-align: start }`. Fixed chrome sits outside
the scroller and is **shared by both views**: `.topbar` (`// timeline()` plus the `.tabstrip`
editor tabs), `.statusbar`, `.particles`, `.hover-card`, `.modal-backdrop`.

Because the status bar and the scene canvas are shared, `updateActive()` and the `scroll`
handler both bail out early when `currentView === "projects"` — otherwise `buildSpine()` on
`load`/resize, or a stray programmatic scroll, stamps timeline state over the projects page
while the user is looking at it. That was a real bug, twice.

### ⚠️ Do not put `scroll-behavior: smooth` on `.scroller`

This was a real bug. `scroll-behavior: smooth` on the same element as
`scroll-snap-type: y mandatory` makes the browser re-snap mid-animation and drag you back to
the first section — scrolling past the intro became impossible.

**`scrollTo({ behavior: "smooth" })` on `.scroller` fails for the same reason** — measured, in
Chrome: mandatory snapping cancels the animation every frame and the scroller never leaves its
starting offset, so the jump silently does nothing. All programmatic scrolling therefore goes
through `jumpTo(pane)` in `script.js`, which turns snapping off, eases `scrollTop` by hand over
`SNAP_MS`, and restores snapping on the pane boundary it lands on. Do not "simplify" it back
into a `scrollTo`.

`scroll-snap-stop: always` **is** on `.snap` — it is what stops a single wheel notch from
carrying the page past a pane, and what gives touch one-swipe-one-pane for free.

### The gesture pager

Snapping alone still lets a trackpad fling coast through several panes, because the browser
only picks a snap target once momentum dies. So `.scroller` takes over `wheel`
(`passive: false`): one gesture is one `jumpTo`, and `snapLock` swallows the entire inertia
tail until the scroller has been quiet for `SNAP_SETTLE`. Keys (PageUp/Down, arrows, Space)
page through the same path, one pane per press.

The pager is off — and never calls `preventDefault` — whenever `currentView === "projects"` or
the modal is open, so neither loses its own scrolling. Touch is deliberately left to the
browser: intercepting `touchmove` would trap any card that overflows its pane on a phone.
`jumpTo` also lands instantly when the tab is hidden, since rAF is frozen there and a stranded
tween would leave the scroller un-snapped.

### ⚠️ Keep `.modal-backdrop[hidden] { display: none; }`

Also a real bug, and a nastier one. `.modal-backdrop` sets `display: flex`, which
out-specifies the UA stylesheet's `[hidden] { display: none }`. Without the explicit
`[hidden]` rule the *closed* modal backdrop stays laid out as a full-viewport
`z-index: 70` sheet at `opacity: 0` — invisible, but it swallows every wheel, click and
hover event on the page. The symptom is "scrolling doesn't work at all"; the cards, the
boot skip-click and the buttons are dead too. Any new `[hidden]` element that also sets
`display` needs the same treatment.

## Editing content

`script.js` has two data arrays at the top. Changing the site = changing these.

**`TIMELINE`** — array of entry objects, rendered in array order, alternating
left/right by index parity:

```js
{
  theme:   "lidar",                // picks the pane's whole visual world (see below)
  file:    "ncalm_firmware.cpp",   // fake filename in the card title bar
  lang:    "c++",                  // uppercase tag on the right of the title bar
  when:    "May 2026 – Aug 2026 · Houston, TX",
  title:   "...",
  org:     "...",
  tags:    ["...", "..."],         // chips on the card; first 4 also appear in the hover widget
  peek:    "one sentence",         // card body + hover widget summary
  bullets: ["full resume bullets"],// numbered list inside the click-through modal
  footer:  "a line of themed code" // comment line at the bottom of the modal
}
```

Adding or removing an entry needs no other change — sections, spine nodes, observers, hover
and modal wiring are all derived from the array length at load.

**`SKILLS`** — `[key, [values]]` pairs rendered as a fake JSON object in the skills card.

### Per-entry themes

Every pane is its own visual world. A `theme` string on the entry becomes `data-theme` on the
`<section>`, and that single attribute drives four things:

| Theme | Entry | Accent | Full-viewport scene |
| --- | --- | --- | --- |
| `blueprint` | Purdue, HCC | `#4d9fff` | drafting grid; dimension lines and annotations draw themselves, hold, fade |
| `lidar` | NCALM | `#22d3ee` | rotating 3D terrain point cloud; a laser plane sweeps top→bottom revealing points |
| `fpga` | UCLA | `#c084fc` | routed PCB traces with current packets running along them, logic gates, fine grid |
| `military` | Army Reserve | `#8fbf3f` | radar sweep, drifting topographic contours, SIGNAL LOCK reticles, CRT scanlines |
| `service` | Volunteering | `#5ec98a` | expanding outreach ripples over a node network |
| `app` | Congressional App | `#ff8f6b` | parallax app cards drifting past a phone silhouette, warm glow |
| `ml` | Certifications | `#fbbf24` | activation wave sweeping a layered neural net |
| `data` | skills.json | `#00e5ff` | fine data grid + cascading index digits |
| `term` | contact.sh | `#00ff9f` | CRT session — self-typing log lines, phosphor roll, scanlines |

**The accent lives in two places and they must agree**: `THEME` in `script.js` (paints the
SVG — spine, nodes, connectors — plus the hover widget and modal) and
`.snap[data-theme="…"] { --accent }` in `styles.css` (paints card chrome and the HUD chip).
Adding a theme means adding both, or the card and its node disagree.

#### The scene canvas

Backgrounds are **canvas, not CSS**. One fixed full-viewport `<canvas class="scene">` at
`z-index: 0` sits behind the glyph layer (z 1) and the scroller (z 2), and paints whichever
scene the active section names. `styles.css` no longer draws any pane background — `.pane-bg`
survives only to carry `.hud`, the pulsing status chip (text from `THEME[t].hud`).

`SCENES` in `script.js` maps each theme to `{ init(w, h), draw(ctx, w, h, t, side) }`:

- `init` rebuilds state and is called on first paint and on every resize, never per frame.
- `draw` renders one frame. `t` is seconds on a monotonic clock that is **not** reset between
  scenes, so nothing jumps when you scroll back to a pane. `side` is the x fraction of the
  half the card does *not* occupy — the same idea `--fx-x` used to encode in CSS — so radar
  centres, phone frames and the like never sit behind the text.

**Scenes must never touch `ctx.globalAlpha`.** `paintScene()` sets it to that scene's
crossfade weight, and every colour inside a scene is an `rgba()` whose own alpha multiplies
into it. That is what lets two scenes render over each other during the `CROSSFADE` (0.75s)
without either blowing out. A shared near-black base is filled underneath both, so a
transition never brightens the page halfway through.

`setScene()` is called from `updateActive()`, alongside the `--spine-accent` assignment, so
the spine and the background recolour together. Only the active scene is drawn — nothing
off-screen animates — and the rAF loop **stops entirely** once a transition settles on "no
scene" (the intro, which is an opaque pane that would cover the canvas anyway). It also stops
on `visibilitychange` when the tab is hidden. Measured at 1710×895 DPR 2, every scene costs
under 1ms of JS per frame; the heaviest, `lidar` (~1900 points), is ~0.85ms.

The spine recolours to the active pane's accent as you scroll. That works because
`--spine-accent` is registered via `@property` as a `<color>`, so it interpolates instead of
snapping, and the `spinePulse` keyframes read it inside `drop-shadow()` — the entire glow
follows one variable.

## Views — timeline ⇄ projects

One document, two `.view` siblings crossfaded by `body[data-view]`. Entry points into the
projects view: the `projects/` editor tab in the header, and the `#sec-projects` call-to-action
pane at the end of the timeline. Back out via the `← timeline` tab, `cd ..` in the page footer,
Escape, or the browser Back button.

**The hash is the router.** `#projects` means the projects view, anything else means the
timeline; `applyView()` is driven by `hashchange` and is idempotent. That makes the page
deep-linkable and makes browser Back do the obvious thing.

### ⚠️ The inactive view is never `display: none`

`.view-timeline` stays laid out while the projects page is up — hidden with
`opacity` + `visibility` + `pointer-events` only. That is what preserves `scroller.scrollTop`
for free, with no save/restore bookkeeping: the timeline comes back exactly where you left it.
`visibility: hidden` also removes it from hit-testing, so this cannot repeat the
invisible-modal-backdrop bug. Note the `transition-delay` on the hidden rule — `visibility`
must flip only *after* the fade finishes, or the outgoing view vanishes instantly.

Two related traps that were already hit:

- `body.at-intro` hides `.topbar`. That rule is scoped to
  `body[data-view="timeline"].at-intro` — on the projects page the topbar carries the only way
  back, so it must survive even when the timeline behind it is parked on the intro.
- `history.scrollRestoration` is set to `"manual"`. On `"auto"` the browser restores a scroll
  offset *after* `applyView()` runs and drops you halfway down the projects page.

### Projects page content

`FEATURED` is one standout project rendered above the groups by its own template — it spans
more than one group, so it belongs to none of them. `PROJECTS` is the groups, each
`{ id, label, theme, note, kind?, blurb?, items[] }`, rendered in array order.

`status` on a card drives its whole visual treatment, so done/ongoing/planned is readable
before you read a word:

| `status` | Treatment |
| --- | --- |
| `complete` | plain card chrome |
| `active` | lit accent border, accent-tinted title bar, pulsing dot, slow glow |
| `planned` | dashed border, ghosted back to `opacity: .66` |

`kind: "current"` puts the blinking live dot on the group header; `kind: "planned"` dashes the
group rule. Group `--accent` comes from `data-theme`, which is why the theme rules in
`styles.css` are keyed off `[data-theme]` alone rather than `.snap[data-theme]`.

`links` is `[{ label, href }]` and renders only when non-empty. **Only `FEATURED` has a link**
— no public URLs were supplied for anything else. Add them to the data and they appear in the
card footer; nothing else needs touching.

Counts are derived, never written by hand: the group badges come from `items.length`, and both
the status bar and the `ls -la` line on the call-to-action pane come from `projectCount`
(`PROJECTS` total **+ 1** for `FEATURED`).

### Source-of-truth notes for the content

Content came from two documents the user supplied — a résumé PDF and a LinkedIn profile
export. **Those source files have since been deleted from the repo** (they were never used at
runtime); `script.js` is now the only record. Where the two disagreed, **LinkedIn's dates were
used**:

- NCALM / University of Houston — resume said "May 2026 – Present", LinkedIn said
  "May 2026 – August 2026 (4 months)". Site shows `May 2026 – Aug 2026` and labels the role
  an REU. **This is flagged for the user and may need flipping back to "Present."**
- Purdue — LinkedIn's `April 2026 – May 2029` is used over the resume's bare "Expected May 2029".
- Headline `Purdue ECE & UH REUs`, `Katy, Texas, United States`, and the Top Skills
  (C, C++, Active DoD Secret Clearance) come from LinkedIn only.

## Behaviors in `script.js`

Roughly in file order:

- **Boot sequence** (`runBoot`/`finishBoot`) — types the `BOOT` lines character by
  character with 16–50ms jitter, a blinking `_` on the line being typed, then fades in
  `#bootCard` (name, one-liner, three buttons). Click anywhere or press Enter/Space/Esc to
  skip; `prefers-reduced-motion` renders the finished state instantly.
- **Neon spine** (`buildSpine`/`placeNodes`/`drawSpine`) — one SVG cosine path across the
  full track width, midline at the true horizontal centre. It deliberately **starts at
  `firstEntry.offsetTop + 40`, not y=0**, so the intro boot screen has no line through it;
  `drawSpine` measures scroll progress from that same offset.

  The wave has a **period of two panes, phased on entry 0's card centre**. That is what
  makes the zig-zag work: cards alternate left/right by index parity, and the phase puts
  the spine entirely in the *opposite* half from whichever card owns the pane. The card and
  the line can therefore never collide, however wide the card gets, and the connector always
  reaches across the middle. If you change the phase, re-check the card/line clearance.

  Five stacked paths render it as glowing fiber rather than a flat stroke: `.spine-base`
  (dim full-length track), then `.spine-glow` / `.spine-lit` / `.spine-core` which share one
  `stroke-dashoffset` reveal, plus `.spine-pulse` — light packets whose dash period is one
  pane, animated exactly one period so the loop is seamless, and clipped by
  `#spineReveal` so none appear ahead of the drawn-in line.
- **Nodes** — one `<g class="node">` per entry at the wave's exact x for that card's vertical
  centre: a ring, a dot, and an expanding `.node-wave` halo that only animates while
  `.active`. `#spineConnectors` holds the hairline from each card's inner edge out to its
  node. `placeNodes()` rebuilds both from scratch, so it re-applies `.active` via
  `lightNode(activeIndex)` at the end — without that, any resize leaves every node unlit.
- **`revealIO`** (IntersectionObserver, 0.35, rooted on `.scroller`) adds `.visible` to slide
  cards in from their own side.
- **`updateActive()`** picks the pane whose centre is nearest the viewport centre, straight
  from `scrollTop` — it sets the status-bar label, lights the node and connector, and toggles
  `body.at-intro`. It is **deliberately not an IntersectionObserver**: on a long jump
  (`scrollTo`, "run timeline", PageUp/Down) several panes cross the threshold in one batch and
  the records do not arrive in scroll order, which used to leave the label and the lit node
  pointing at unrelated sections.
- **`body.at-intro`** — hides `.particles` and `.topbar` so the boot screen stays bare.
  Set immediately on load, then maintained by `activeIO`.
- **Hover widget** — cursor-following VS Code-style hover card; 150ms delay, edge-aware
  positioning, border tinted by category. Hidden entirely under 900px.
- **Modal** — click or Enter/Space on a card opens the full bullets. Closed by ×, the red
  traffic light, backdrop click, or Escape.
- **Particles** — ~26 (14 on mobile) drifting code glyphs, randomized size/duration/drift via
  inline custom properties, animated by the CSS `drift` keyframe. Purely decorative.
- Rebuilds (`buildSpine`) are debounced on `resize` and re-run on `load`.

## Conventions

- Everything user-facing goes through `esc()` before hitting `innerHTML`.
- Section banners in all three files use the `/* ── Name ─── */` box-drawing style; keep it.
- The *chrome* is VS Code Dark+ (`#1e1e1e` bg, `#ce9178` strings, `#c586c0` keywords,
  `#dcdcaa` functions, `#6a9955` comments, `#4ec9b0` types, `#9cdcfe` variables).
  The boot screen is its own palette: `--boot-bg: #0d0d0d`, `--boot-fg: #00ff9f`.
  Neon accent is `--neon: #00e5ff`.
- Never hardcode a color that already exists as a custom property.
- Responsive breakpoints are 900px (spine moves to the left edge, cards go full width and
  slide up instead of sideways, connectors and hover widget off) and 520px (type scales down,
  buttons stack).
- `--card-w` in `:root` is the one place card width is set. Its second term,
  `calc(50vw - 92px)`, is a hard geometric ceiling, not a style choice — with the spine down
  the true centre a card can only fill its own half minus the connector's room.
- `prefers-reduced-motion` is respected — keep new animations inside that guard.
- Cards are keyboard-accessible (`tabindex="0"`, `role="button"`, Enter/Space). Preserve this.

## History of this build

1. Vertical scrolling timeline with a wavy center line, line-number gutter, VS Code tab bar.
2. Full redesign to fullscreen snap panes: gutter removed, thicker pulsing neon spine,
   category colors, scanline/noise card texture, drifting code symbols, status bar.
3. LinkedIn profile merged into the content data.
4. Snap-scroll bug fixed (see the warning above) and the intro replaced with the cold-boot
   terminal sequence.
5. The invisible-modal-backdrop bug found and fixed (see the second warning above), which had
   been killing all scrolling and clicking. Timeline then rebuilt as the current
   zig-zag: big alternating cards, centred fiber-optic spine with travelling light packets,
   ring nodes and card→node connectors.
6. Volunteering entry added from the source documents, and every pane given its own theme — accent,
   background texture and one signature animated effect each.
7. Those CSS pane effects replaced by the canvas scene engine: one fixed full-viewport canvas
   painting a distinct immersive environment per section, crossfading with the spine accent.
   `styles.css` stopped painting backgrounds entirely; `.pane-bg` now only carries the HUD.
8. Projects view added as a second `.view` in the same document, with the header editor tabs,
   the `#sec-projects` call-to-action pane, and a `projects` theme/scene. The timeline itself
   was left untouched.
9. `async_lidar.v` promoted to a featured card above the groups; the `purdue_ece/` and
   `lidar_classifier.py` placeholder cards removed. **Only real, shipped work belongs on the
   projects page** — do not invent projects to fill a group out.
