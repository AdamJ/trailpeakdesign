# Trail Peak Design System

[Latest release](https://github.com/AdamJ/trailpeakdesign/releases/latest) — versions are build ids (`YYYY.MM.DD-N`), set when a release is tagged.

An outdoor-themed design system for portfolio, marketing and app surfaces by Adam Jolicoeur. Clean, editorial layouts with a warm earthen palette, subtle animations, and a quiet reverence for type.

> **Tagline vibe:** "Follow the trail. Setup camp. Ship the work."

## Who / what it covers

Trail Peak supports a small family of surfaces built and maintained by Adam Jolicoeur (AdamJolicoeur.com):

- **Portfolio & marketing site** — long-form case studies, blog, and links.
  - [marketing](/ui_kits/marketing_site/index.html)
  - [previews](/PREVIEWS.md)
- **Companion iOS apps** — Time Tracker Pro, The Magic Collection, etc. Same color / type foundations, native controls.
  - [iOS](/ui_kits/ios_app/index.html)
  - SwiftUI package: [BrimfieldUI](https://github.com/AdamJ/brimfield-ui) generates its core colors from `tokens.json`
- **Social / share cards** — 1600×1200 posters using display type and product screenshots.
- **Shadcn/ui apps** — Tailwind v4 web apps built on shadcn/ui components.
  - [theme](/shadcn/theme.css) · [docs](/shadcn/README.md) · [preview](/preview/shadcn-theme.html)

## Index

- `colors_and_type.css` — all tokens (colors, type, spacing, radii, shadows, easing)
- `fonts/` — Playfair Display, Inter, Fira Code, Pirata One (all local TTF, variable where applicable)
- `assets/` — logo, icons, placeholder imagery
- `preview/` — per-token preview cards (rendered in the Design System tab)
- `ui_kits/marketing_site/` — click-thru recreation of the portfolio / marketing site
- `shadcn/` — shadcn/ui theme (Tailwind v4 / OKLCH) generated from these tokens, with an accessibility-checked token mapping
- `SKILL.md` — agent entry point

## Sources

- **Figma** — _Trail Peak Design Library_ (mounted virtual FS). Pages: Cover, Badge, Buttons, Cards, Code, Divider, Footer, Icons, Link, List, Navigation, Page, Sections, Texts, Social.
- **GitHub** — `AdamJ/trailpeakdesign` (private; App install was prompted but not completed this session — I worked from Figma + uploaded assets).
- **Uploads** — `uploads/Jolicoeur_Icon-App-iTunes.png` (the triangular mark, now at `assets/logo-app-icon.png`).

The Figma pseudocode was the source of truth for colors, type, spacing, and component structure. Phosphor (the "v7-icon free" family) is the icon set used in Figma — I reference it from the Phosphor CDN rather than re-drawing SVGs.

---

## Content fundamentals

**Voice: grounded, practical, a little wry.** Writes like someone who has packed the bag, set the tent, and shipped the thing. Short clauses. Occasional dry metaphors borrowed from the outdoors. Not precious.

- **Pronouns:** "I" when it's Adam's work, "you" to the reader. Avoid corporate "we" unless describing a team.
- **Casing:** Sentence case for UI ("Read more", "Get in touch"). Title Case for proper nouns and product names only.
- **Emoji:** None in product UI. Occasional in casual writing or social posts, but the design system itself is emoji-free.
- **Punctuation:** Em dashes are encouraged. Oxford commas always. Avoid exclamation marks.
- **Numbers:** Spell out one-to-nine in prose; figures for 10+ and for stats.
- **Links:** Verbs, not "click here" — "_Read the case study_", "_Download the PDF_".
- **Headlines:** Serif, declarative, short — "Design for the field." "Built for long seasons." Not hype-laden.
- **Microcopy examples:**
  - Primary CTA: _Start a project_, _Read the case study_, _See the work_
  - Empty state: _Nothing here yet — pitch your first note above._
  - Error: _That didn't take. Try again in a moment._

---

## Visual foundations

**Palette — earth and trail.**
Every screen sits on a cream (`#F5F1E8 / earth-sand`) with deeper browns for text and borders and a single burnt-orange accent (`#D35F3D / trail-clay`) for interaction. Green (`#5A6B4F / trail-moss`) is a secondary accent reserved for subdued navigation elements, code outlines, and secondary-button shadows. Black is avoided — the darkest ink is `#2D1F12 / earth-soil`, a near-black brown that feels warmer on cream.

**Error / destructive — `trail-rust`.**
`#8F1D15 / trail-rust` (lightened to `#F08876` in dark mode) is the system's error/destructive color: brick red, in the same warm-red family as trail-clay/trail-ember but desaturated and dark enough to pass WCAG AA on cream (7.91:1), dune (6.58:1), and tan (4.59:1), and with cream/soil text on it. Bound to `--danger` / `--danger-foreground`. Use for destructive buttons, form-field errors, and inline error text.

**Dark mode.**
Add `class="dark"` to `<html>` (or any ancestor) to flip the semantic tokens (`--fg-*`, `--bg-*`, `--border*`, `--danger*`) to their dark-mode values, defined in the `.dark` block of `colors_and_type.css`. Two neutrals exist solely for dark surfaces:

- `earth-mist` (`#C8BDB2`) — `--fg-muted` in dark mode (8.64:1 on earth-soil, 6.28:1 on earth-bark, 4.84:1 on earth-bark-raise).
- `earth-bark-raise` (`#5E4432`) — `--bg-3` and `--border` in dark mode; a half-step lighter than `earth-bark` for visible elevation without a new hue.

`--bg-grouped` is the backdrop behind grouped lists, where rows sit on `--bg-page` (the iOS inset-grouped pattern). It is dune in light mode and `rgb(60, 42, 28)` in dark mode, the midpoint of soil and bark, so rows separate from the backdrop by one quiet step (1.20:1 light, 1.17:1 dark) instead of the stronger jump to `--bg-3`. The dark value is a literal on the semantic token rather than a new palette color. Muted text clears 4.5:1 on it in both themes, so section headers and footers can use `--fg-muted`.

**Status, priority, and project colors.**
Task-tracking apps (TaskStat and the rest of the BrimfieldUI family) need more hues than an earth palette offers, so this layer is the one place cool colors appear. It has four parts, and none of them carries meaning by color alone.

- `--accent-select` is a blue selection accent for task apps (selected chips, progress substrates, highlighted rows), with `--accent-select-wash` behind it and `--accent-select-foreground` on a filled chip. Primary actions stay ember and checked controls stay `--accent-control`.
- `--signal-*` marks status (`todo`, `in-progress`, `done`, `blocked`) and deadline health (`overdue`, `due-today`, `due-soon`, `later`). Neutral states reuse `--fg-muted` and `--fg-secondary`, blocked is ember in light mode, and overdue is `--danger`. Each tint is AA text on `--bg-page`, `--bg-secondary`, and `--bg-grouped` in both themes, and `--signal-foreground` labels a filled pill.
- `--priority-*` is a single-hue brown ramp (`low`, `medium`, `high`, `urgent`) for a four-segment meter on `--priority-track`. It is non-text only and always sits next to a text label.
- `--project-*` gives six identity hues (`azure`, `teal`, `violet`, `rose`, `amber`, `moss`), each with a `-wash` substrate that keeps primary and secondary text above 4.5:1.

Specimens live in `preview/colors-status.html`.

Brand accents (`trail-clay`, `trail-ember`, `trail-moss`) stay constant across themes. This mirrors the dark theme already shipped in `shadcn/theme.css`.

**Contrast pairings (WCAG 2.2 AA).**
Every semantic text pair is checked at 4.5:1 and every focus, border, and control pair at 3:1, in both themes, by `scripts/check-token-contrast.mjs`. Accent text has a home surface. `--accent-strong` (`#A73F22 / trail-ember`) is body-text safe on `--bg-page` (5.52:1) and `--bg-secondary` (4.59:1) in light mode, and it is also the light focus ring (3.20:1 even on `--bg-3`). `--accent-alt-text` resolves to `trail-sage` (`#88AB96`) in dark mode, which reads at 6.31:1 on soil and 4.59:1 on bark. `--bg-3` is a chip and code surface for `--fg-primary` and `--fg-secondary` only: muted, accent, and dark-mode danger text all drop below 4.5:1 on it.

**Backgrounds.**

- Primary: flat cream (`--bg-page`), never pure white.
- Secondary pages and hero moments: vertical gradient `earth-sand → earth-dune` (top-to-bottom).
- Dark examples: solid `earth-soil`, with cream text on top.
- No noise / grain applied globally. No photographic hero backgrounds.
- Imagery, when present, is warm-toned (sunrise / dusk / campfire casts) — never cool or b&w.

**Typography.**

- **Display** — `Pirata One` at 80–96px for oversized poster moments (social cards, landing hero headlines). Letter-spacing +2px.
- **Serif** — `Playfair Display` (SemiBold, Bold) for H1–H3. Warm, editorial.
- **Sans** — `Inter` 400/600/700 for body, H4–H6, UI.
- **Code** — `Fira Code` 400 for inline and block code.

**Spacing.** 4px base. Most used: 4, 8, 12, 16, 20, 24, 32, 48, 80. Generous vertical rhythm — sections breathe, lists don't cram.

**Borders.** Everything uses a 1px `earth-bark` hairline; dashed purple borders in Figma are layout-only (never render). Cards and inputs have crisp 1px strokes; buttons use a 4px stroke.

**Corner radii.**

- Buttons `12px` (`--radius-md`)
- Cards & surfaces `20px` (`--radius-xl`)
- Small chips/code `8px` (`--radius-sm`)
- Badges `pill / 9999px` (`--radius-pill`)
- Fine detail elements `4px` (`--radius-xs`)

**Shadow system — offset "sticker" drops, not blur.**
The signature visual move: flat, offset box-shadows that look like stacked paper. Two variants:

- `4px 4px 0 0 earth-bark` — resting buttons / small cards
- `8px 8px 0 0 rgba(45,31,18,0.25)` — default card resting
- `12px 12px 0 0 rgba(45,31,18,0.25)` — card hover (shadow _grows_ instead of lifts)
- Layered band + bark rim (`.tp-card--layered`, `--showcase`, `--image`): `6px 6px 0 0 band, 6px 6px 0 5px bark`, growing to 12px on hover. Band is moss-deep (layered), clay (showcase) or a soft soil tint (image)

Never use blurry elevation shadows — they fight the paper-sticker aesthetic.

**Hover / press states.**

- **Hover:** accent color swaps (primary button keeps fill and text (a dune tint on ember falls below 4.5:1), the shadow collapses and the button moves 2px; secondary button swaps `sand → tan`; nav link takes a `--bg-secondary` tint and the current link carries an `--accent-control` bar; card grows its shadow by 4px).
- **Press:** shadow collapses to `2px 2px 0 0` — the surface "settles into the paper".
- Never opacity-fade; always a deliberate color or offset change.

**Checkbox and radio.** `.tp-check` draws its own 20px control so every state matches across browsers: a 1px `--input-border` box (circle for radio) with the same 2px offset drop as inputs, filled with `--accent-control` when checked or indeterminate (ember in light, clay in dark) and marked in `--accent-foreground`. Hover tints the border to `--accent-control`, keyboard focus uses the global `--focus-ring` outline, an invalid control takes a `--danger` border and drop, and a disabled row dims to 60% like a disabled button. Group related rows in a `fieldset.tp-check-group` with a `legend` (`role="radiogroup"` for radios). Every boundary and mark clears 3:1 in both themes (dark checkmark on clay is the tightest pair at 3.40:1), the label keeps the row at least 24px tall, and Windows High Contrast falls back to the native control. On iOS the same control sits in a 44pt row; see `ui_kits/ios_app/controls.jsx`.

**Badge.** `.tp-badge` is a non-interactive pill label: 12px semibold, 1px border, `--radius-pill`. Default is `--fg-primary` on `--bg-secondary`; `--accent` (ember), `--alt` (moss), and `--danger` are filled with light text that clears 4.5:1 in both themes, and `--outline` is transparent with `--fg-secondary` text. Pair status color with a word or an icon, never color alone.

**Grouped list.** The iOS Projects and Settings pattern. `.tp-grouped` paints `--bg-grouped` behind one or more `section.tp-list`, each holding an optional heading, a `ul` of rows on `--bg-page` with inset `--border-subtle` separators, and an optional `p` footer. A `.tp-list-row` is at least 44px tall and has slots in a fixed order: `.tp-list-icon` (28px tile), `.tp-list-label` (title, with an optional `small` subtitle), `.tp-list-detail` (trailing value), then a `ph-caret-right` chevron or a `.tp-switch`. Rows built on `a` or `button` get a `--bg-secondary` hover and an inset focus ring.

**Switch and segmented control.** `.tp-switch` is a native `input type="checkbox" role="switch"`, so Space toggles it and assistive tech announces on and off. The 48×28 track uses the `.tp-check` recipe (1px `--input-border`, 2px offset drop) and fills with `--accent-control` when on; the thumb slides, so state never depends on color. `.tp-segmented` is a `fieldset` of radio segments: Tab enters the group and the arrow keys move the choice. The selected segment is `--accent-strong` with `--accent-foreground` text (5.52:1 in both themes) and a 1px `--input-border` thumb outline, which carries the 3:1 state boundary in dark mode where ember on bark is only 1.87:1. Use it for a value choice such as Day, Week, or Month; for switching between views, use tabs.

**Navigation.** `.tp-navbar` is the top bar: brand link, a `nav` list where `aria-current="page"` marks the current link with weight and a 3px `--accent-control` bar, and optional trailing actions. `.tp-appnav` is the app-sections nav. Inside a `.tp-app` layout it is a bottom tab bar below 768px and becomes an iPadOS-style sidebar on `--bg-grouped` from 768px, with the same markup. The current item goes to `--fg-primary`, semibold, and a filled icon, plus the `--accent-control` bar; other items are `--fg-muted`. Ember text is light-mode only, so the tint never carries the label.

**Motion.** Short, unhurried. 120–360ms with `cubic-bezier(.22, .61, .36, 1)`. Fade + small translate, no bounces. The experience should feel like pages in a field notebook — turned, not flipped.

**Transparency / blur.** Only on `btn-outline` — `backdrop-filter: blur(24px)` for a light, tactile outline pill. Otherwise opaque.

**Layout rules.**

- Desktop canvas 1728px wide in Figma; design against 1200px content width with 160px side gutters on landing pages.
- Centered, single-column hero with caption + display type + primary card.
- Footer is full-width on `earth-soil`.

---

## Iconography

- **System:** [Phosphor Icons](https://phosphoricons.com/) — the Figma library's "v7-icon (free)" component is the Phosphor set. Preferred weights: **Regular** for reading/UI, **Fill** for solid emphasis (badges, nav accents).
- **Delivery:** CDN — `<script src="https://unpkg.com/@phosphor-icons/web"></script>`, then `<i class="ph ph-compass"></i>` or `<i class="ph-fill ph-tent"></i>`.
  - If substitution flagged: the Figma set is custom-named (`Name=tent`, `Name=compass`, `Name=map`, `Name=fire`, `Name=user`, `Name=arrow-*`) but the glyphs match Phosphor 1:1.
- **Logo / brand mark:** `assets/logo-app-icon.png` — the triangular monogram. Use at ≥48px.
- **Unicode chars:** avoid. Prefer Phosphor glyphs for caret, arrow, check, close.
- **Emoji:** not used in product UI.
- **Size scale:** 16, 20 (default), 24, 32, 48. Stroke color always matches text.

---

## Repository index

```text
/
├── README.md                        ← you are here
├── CLAUDE.md                        ← agent context (conventions, tokens, CI)
├── PREVIEWS.md                      ← preview index
├── SKILL.md                         ← Agent Skills entry (user-invocable)
├── colors_and_type.css              ← tokens + semantic type classes
├── components.css                   ← .tp-* component classes (button, link, badge, card variants, form controls)
├── assets/
│   └── logo-app-icon.png            ← triangular monogram
├── preview/                         ← design-system token previews
│   ├── preview.html                 ← index
│   ├── colors-primary.html          ← earth / trail swatches
│   ├── colors-neutral.html
│   ├── colors-semantic.html
│   ├── type-display.html
│   ├── type-headings.html
│   ├── type-body.html
│   ├── type-code.html
│   ├── spacing-scale.html
│   ├── radii.html
│   ├── shadows.html
│   ├── buttons.html
│   ├── badges.html
│   ├── card.html
│   ├── checkbox-radio.html
│   ├── form-fields.html
│   ├── navigation.html
│   ├── footer.html
│   ├── icons.html
│   └── logo.html
├── social/                          ← 1600×1200 share / OG cards
│   └── index.html                   ← brand, app, and case-study card templates
├── shadcn/
│   ├── README.md                    ← token mapping + accessibility notes
│   └── theme.css                    ← shadcn/ui theme (Tailwind v4 / OKLCH)
├── scraps/                          ← reference imagery (not shipped)
│   └── ios-controls.jpg             ← iOS native control reference
├── uploads/                         ← original drop folder for uploaded assets (source files; not consumed by the design system directly)
└── ui_kits/
    ├── marketing_site/
    │   ├── README.md
    │   └── index.html               ← click-thru of the portfolio site (JSX inline)
    └── ios_app/
        ├── README.md
        ├── index.html               ← click-thru of Time Tracker Pro
        ├── ios-frame.jsx            ← device bezel, status bar, keyboard
        ├── screens.jsx              ← Projects, Timer, New Entry, Reports, Settings
        └── controls.jsx             ← native iOS control showcase
```

## Caveats & substitutions

- **Pirata One, Playfair Display, Inter, Fira Code** — all loaded locally from `fonts/` (variable fonts where available).
- **Icon font** substituted to Phosphor CDN (same family as the Figma "v7-icon free" component).
