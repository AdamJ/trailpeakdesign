# Trail Peak Design System — Agent Context

This is a **CSS-only, no-build design system**. There is no package.json, no bundler, and no framework. All tokens live in a single CSS file. Agents working here are either authoring tokens/previews, updating documentation, or generating brand-compliant UI artifacts.

## Repository structure

```text
/
├── colors_and_type.css   ← single source of truth for all tokens
├── components.css        ← .tp-* component classes built only from tokens
├── fonts/                ← local variable TTF files (do not modify filenames)
├── assets/               ← logo mark only
├── preview/              ← one HTML file per token/component category
├── shadcn/               ← Tailwind v4 / OKLCH theme derived from tokens
├── social/               ← 1600×1200 OG share card templates
├── ui_kits/              ← click-thru HTML/JSX prototypes
│   ├── marketing_site/
│   └── ios_app/
├── scripts/              ← CI quality scripts (Node, no install required)
├── scraps/               ← reference imagery, not shipped
└── uploads/              ← original asset drop folder, not consumed directly
```

## Token source of truth

**`colors_and_type.css` is the only place tokens are defined.** The shadcn theme (`shadcn/theme.css`) is derived from it and documents the mapping — do not add new palette values there without also adding them to `colors_and_type.css` first.

Token categories and their locations within the file:

| Category              | CSS custom properties                                                                                                                                |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand palette         | `--earth-*`, `--trail-*`, `--ink-*`, `--paper-*`                                                                                                     |
| Shadows               | `--shadow-*`, `--overlay-*`                                                                                                                          |
| Semantic colors       | `--fg-*`, `--bg-*`, `--accent*`, `--border*`, `--danger*`, `--focus-ring`, `--accent-foreground`, `--shadow-ink`, `--input-border`, `--input-shadow` |
| Status colors         | `--accent-select*`, `--signal-*`, `--priority-*`, `--project-*` (task-tracking layer from BrimfieldUI's TaskStat)                                    |
| Typography families   | `--font-sans`, `--font-serif`, `--font-display`, `--font-code`                                                                                       |
| Type scale            | `--fs-12` through `--fs-96`                                                                                                                          |
| Spacing               | `--space-1` through `--space-20` (4px base)                                                                                                          |
| Radii                 | `--radius-xs` through `--radius-pill`                                                                                                                |
| Motion                | `--ease-trail`, `--dur-fast`, `--dur-med`, `--dur-slow`                                                                                              |
| Semantic text aliases | `--text-primary`, `--text-secondary`, `--text-muted`                                                                                                 |

Dark mode is a `.dark` class block in `colors_and_type.css` — it remaps semantic tokens only, never palette tokens.

## Design constraints (enforce these in every artifact)

- **No blurred shadows.** All `box-shadow` values are offset-only: `X Y 0 0 color`. The CI token check will fail PRs that introduce a non-zero blur value.
- **No hardcoded colors.** Use `var(--token)` from `colors_and_type.css`. Suppress a known exception with `/* design-allow */` on that line.
- **No pure black or white** on brand surfaces. Darkest ink is `--earth-soil` (`rgb(45,31,18)`); lightest surface is `--earth-sand` (`rgb(245,241,232)`). Documented exceptions: `--ink-pure` / `--paper-pure` remain defined for legacy use (`preview/colors-neutral.html`, `preview/colors-primary.html`, `preview/logo.html`, `ui_kits/marketing_site/index.html`); do not use them in new work. Also, `ui_kits/ios_app/ios-frame.jsx` uses literal black/white to mimic iOS device chrome.
- **Borders are 1px** (`--border` or `--border-subtle`) on every surface except buttons. Buttons (primary, secondary, danger, social, icon) use a 4px border; see Components.
- **Radii** (code uses `--radius-sm`): buttons → `--radius-md` (12px); cards/surfaces → `--radius-xl` (20px); grouped lists and segmented controls → `--radius-md` (12px); chips/code/list icon tiles → `--radius-sm` (8px); badges and switches → `--radius-pill` (9999px); fine detail → `--radius-xs` (4px).
- **Icons:** Phosphor Icons via CDN (`https://unpkg.com/@phosphor-icons/web`). No inline SVGs, no Unicode substitutes. Documented exception: `ui_kits/ios_app/ios-frame.jsx` draws iOS status-bar glyphs inline.
- **Blur:** only `backdrop-filter` on `.tp-btn--outline`, and the blurred/inset shadows in `ui_kits/ios_app/ios-frame.jsx` that mimic the device bezel. Nothing else.
- **Contrast pairing rules (AA, verified for both themes):**
  - `--bg-3` carries `--fg-primary` and `--fg-secondary` text only. In light mode `--fg-muted` is 3.26:1 and `--accent-alt-text` is 3.52:1 on it; in dark mode `--danger` is 3.61:1 and `--accent-alt-text` is 3.46:1.
  - `--accent` (clay) is for fills, large text and non-text only (3.40:1 on sand, 2.83:1 on dune). Use `--accent-strong` for body text (5.52:1 on sand, 4.59:1 on dune). Clay large text belongs on `--bg-page` only.
  - `--accent-strong` (ember) is light-mode text only: it is 2.57:1 on soil, so checked controls use `--accent-control` (ember in light, clay in dark).
  - 12–14px accent-alt text uses `--accent-alt-text`, not `--accent-alt`. Dark `--accent-alt` (moss) is 2.77:1 on soil: fill only.
  - `--fg-inverse` on `--bg-dark` is a light-mode pairing. In dark mode both resolve to soil (1:1); use `--fg-primary` on `--bg-dark` there.
  - Dark `--focus-ring` (clay) is 3.02:1 on `--bg-secondary` and 2.33:1 on `--bg-3`. Keep focusable controls off `--bg-3` in dark mode.
  - Dark `--border` (1.78:1 on soil) is decorative. Do not use it as the only boundary of an input.
  - `--accent-select` (blue) is the selection and emphasis accent for task apps: selected chips, progress, and highlighted rows. It is AA text on `--bg-page`, `--bg-secondary`, `--bg-grouped` and `--accent-select-wash` in both themes, and `--accent-select-foreground` labels a filled chip. It never replaces `--accent-strong` for primary actions or `--accent-control` for checked controls.
  - `--signal-*` and `--project-*` tints are AA text on `--bg-page`, `--bg-secondary` and `--bg-grouped` in both themes, not on `--bg-3`. A filled status pill uses `--signal-foreground` (sand in light, soil in dark). Status color never stands alone: pair it with a Phosphor glyph and a text label.
  - `--priority-*` is a non-text ramp for a four-segment meter over `--priority-track` (3:1 against the track and the surface). Always show the priority label as text; do not set priority text in these colors.
  - `--project-*` tints mark a project (stripe, icon, label); `--project-*-wash` is a substrate for `--fg-primary` and `--fg-secondary` text and the matching tint. Do not put `--fg-muted` on a wash.
  - Grouped lists put rows on `--bg-page` over `--bg-grouped`, never over `--bg-3`. Every text role, including `--fg-muted`, passes on `--bg-grouped` in both themes. Its dark value is a literal `rgb(60, 42, 28)` on the semantic token; do not promote it to a palette color.
- **Focus and motion:** a global `:focus-visible` ring uses `--focus-ring`; do not set `outline: none` without a replacement. `colors_and_type.css` includes a `prefers-reduced-motion` block.
- **Fonts:** always loaded from `fonts/` locally via the `@font-face` blocks in `colors_and_type.css`. Do not add a Google Fonts `@import`.

## Components

`components.css` is the source of truth for component styles; `components.json` and the table below are generated from it (`node scripts/build-components-json.mjs`). Load it after `colors_and_type.css`. Do not re-implement these in product CSS; extend the classes. Specimens: `preview/components.html`.

<!-- components:start -->
| Class                                                                                         | Use                                                                                                                                                                                                                                         |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.tp-page`                                                                                    | On the body element: page background, text color, sans font                                                                                                                                                                                 |
| `.tp-container` + `--narrow`                                                                  | 1200px centered column with --space-6 gutters; --narrow is 720px for form pages                                                                                                                                                             |
| `.tp-stack`                                                                                   | Vertical layout with --space-4 gap                                                                                                                                                                                                          |
| `.tp-row`                                                                                     | Wrapping horizontal layout with --space-4 gap                                                                                                                                                                                               |
| `.tp-btn` + `--danger`, `--icon`, `--outline`, `--primary`, `--secondary`, `--sm`, `--social` | Buttons: 4px border and offset shadow; hover and press collapse the shadow and move 2px. Variants: primary, secondary, danger, outline, icon, social; --sm is the 14px size. .is-hover forces the hover look for specimens                  |
| `.tp-link`                                                                                    | Standalone text link (Figma btn-link): moss-deep underline; hover shifts to --fg-secondary                                                                                                                                                  |
| `.tp-badges`                                                                                  | List of badges: wrapping row with --space-1 gap, no bullets                                                                                                                                                                                 |
| `.tp-card` + `--callout`, `--compact`, `--image`, `--layered`, `--sand`, `--showcase`         | Surface: 1px border, --radius-xl, 8px offset shadow (12px on hover); pair with .tp-stack for content. Direct-child header/footer get dividers. Variants: compact, sand, callout, layered, showcase, image                                   |
| `.tp-card-media`                                                                              | Media frame holding one img, picture or video. As a card's first child it bleeds to the edges with a 1px divider                                                                                                                            |
| `.tp-card-columns`                                                                            | Two-column row inside a card; collapses to one column under ~12rem per column                                                                                                                                                               |
| `.tp-heading-icon`                                                                            | Heading with a leading Phosphor icon, e.g. h3.tp-h4.tp-heading-icon                                                                                                                                                                         |
| `.tp-field`                                                                                   | Wraps a label and one control; .tp-hint for helper text, .tp-error for the error message                                                                                                                                                    |
| `.tp-hint`                                                                                    | Helper text below a control                                                                                                                                                                                                                 |
| `.tp-input`                                                                                   | Text input, textarea, select; aria-invalid="true" shows the error state                                                                                                                                                                     |
| `.tp-error`                                                                                   | Error message inside a .tp-field; role="alert", leads with a ph-warning-circle icon                                                                                                                                                         |
| `.tp-check`                                                                                   | Checkbox or radio wrapped in its label: 20px custom control, checked fill --accent-control, :indeterminate dash, aria-invalid="true" error, :disabled. .is-hover and .is-focus force those looks for specimens                              |
| `.tp-check-group`                                                                             | Fieldset that groups related .tp-check rows under a legend; role="radiogroup" for radios; aria-invalid="true" plus a .tp-error shows a group error                                                                                          |
| `.tp-badge` + `--accent`, `--alt`, `--danger`, `--outline`                                    | Non-interactive status label: pill, 1px border, 12px semibold. Variants: accent, alt (moss), outline, danger. Optional leading Phosphor icon; never the only cue for status                                                                 |
| `.tp-grouped`                                                                                 | Grouped-list backdrop (iOS inset grouped): --bg-grouped fill behind one or more .tp-list sections                                                                                                                                           |
| `.tp-list`                                                                                    | One grouped-list section: an optional heading, a ul of .tp-list-row items on --bg-page, and an optional p footer                                                                                                                            |
| `.tp-list-icon` + `--accent`                                                                  | Leading 28px icon tile in a .tp-list-row; holds one Phosphor icon on --accent-alt (moss) unless the row sets another fill                                                                                                                   |
| `.tp-list-row` + `--danger`                                                                   | Row inside a .tp-list ul: 44px minimum, slots in order .tp-list-icon, .tp-list-label, .tp-list-detail, then a trailing ph-caret-right or .tp-switch. On an a or button it gets hover and focus                                              |
| `.tp-list-label`                                                                              | Title column of a .tp-list-row; grows to fill. An optional small inside is the subtitle                                                                                                                                                     |
| `.tp-list-detail`                                                                             | Trailing value in a .tp-list-row (for example a rate or count), before the chevron                                                                                                                                                          |
| `.tp-switch`                                                                                  | On or off setting: input type=checkbox role=switch with a visible label; 48x28 track, --accent-control when on. Space toggles. .is-hover and .is-focus force those looks for specimens                                                      |
| `.tp-segmented`                                                                               | Single choice among 2 to 5 short options: a fieldset of label+radio segments; arrow keys move the choice. Selected segment is --accent-strong with a bordered thumb. For switching views, use tabs instead                                  |
| `.tp-navbar`                                                                                  | Top bar: header with a brand link, a nav ul of links (aria-current="page" marks the current one with an --accent-control bar), and optional trailing actions. Links scroll sideways on narrow screens                                       |
| `.tp-app`                                                                                     | App layout for .tp-appnav: content above a bottom tab bar on compact widths, sidebar beside content from 768px. Put .tp-appnav first and the content element second                                                                         |
| `.tp-appnav` + `--sidebar`, `--tabbar`                                                        | App sections nav: a nav with a ul of icon+label links, aria-current="page" on the current one. Inside .tp-app: tab bar below 768px, sidebar from 768px. --tabbar keeps the tab bar; --sidebar gives a standalone nav the sidebar from 768px |
<!-- components:end -->

Markup rules:

- Zip consumers: `preview/`, `ui_kits/`, `scripts/`, `PREVIEWS.md` and `scraps/` exist only in the repo; the release zip holds `colors_and_type.css`, `components.css`, `tokens.json`, `llms.txt`, `fonts/` (keep it beside the CSS), `assets/`, `shadcn/` and the docs.
- Put `.tp-error` inside its `.tp-field`. Wrap each `.tp-check` input in the `<label class="tp-check">`. Stack several `.tp-card`s in a `.tp-stack`; the card title is a `.tp-h4` inside the card.
- Checkbox and radio: `<label class="tp-check"><input type="checkbox"> Label</label>`. Group rows in `<fieldset class="tp-check-group">` with a `<legend>`; add `role="radiogroup"` for radios. Indeterminate has no attribute, so set `input.indeterminate = true` from script. A single invalid checkbox takes `aria-invalid="true"` and `aria-describedby`; a radio group puts both on the fieldset and the `.tp-error` inside it. Specimens: `preview/checkbox-radio.html`.
- Badge: `<span class="tp-badge tp-badge--alt"><i class="ph ph-check" aria-hidden="true"></i>Shipped</span>`. Badges are not interactive; do not put them in a button or link as the only label. Group several in a `<ul class="tp-badges">` of `<li class="tp-badge">`. Specimens: `preview/badges.html`.
- Grouped list: `.tp-grouped` > `section.tp-list` > optional heading, `ul` (rows), optional `p` footer. A row is either `li.tp-list-row` (static or with a switch) or `li > a.tp-list-row` / `li > button.tp-list-row` (navigates or acts). Slot order: `.tp-list-icon` (`aria-hidden="true"`), `.tp-list-label` (optional `small` subtitle), `.tp-list-detail`, then `<i class="ph ph-caret-right" aria-hidden="true">` or a `.tp-switch`. For a switch row, make `.tp-list-label` a `label` pointing at the switch. Name a headless section with `aria-label`. Specimens: `preview/list-rows.html`.
- Switch: `<input class="tp-switch" type="checkbox" role="switch">` with a visible label (wrapping `label` or `for`). Do not use it for a choice that needs a Save button; that is a checkbox.
- Segmented control: `<fieldset class="tp-segmented"><legend>Range</legend><label><input type="radio" name="range"> Day</label>…</fieldset>`. The legend is visually hidden but required. Two to five short options. Specimens: `preview/switch-segmented.html`.
- Navigation: `<header class="tp-navbar"><a href="/">brand</a><nav aria-label="Primary"><ul><li><a aria-current="page">…` for the top bar. App sections: `<div class="tp-app"><nav class="tp-appnav" aria-label="Sections"><ul><li><a aria-current="page"><i class="ph-fill ph-folder-open" aria-hidden="true"></i>Projects</a>…</ul></nav><main>…</main></div>`. Swap the current item's icon to `ph-fill`. These are links, not ARIA tabs. Specimens: `preview/navigation.html`.
- iOS: BrimfieldUI applies these as styles on native controls (`Toggle` with `.toggleStyle(.brimfield)`, `Picker` with `.pickerStyle(.segmented)` plus `.brimfieldSegmentedAppearance()`, `TabView` and `NavigationSplitView` with `.brimfieldNavigationAppearance()`), and ships `BrimfieldBadge` and `BrimfieldListRow` as views.
- Card root is an `<article class="tp-card tp-stack">`. Regions are direct children in source order: optional `.tp-card-media`, a `<header>` (title, gets a bottom divider), content, a `<footer>` (top divider, actions). Do not wrap them in extra divs.
- Media cards (`--showcase`, `--image`, or any card whose first child is `.tp-card-media`): the media region bleeds to the card edges; give its `<img>` an `alt` (or `alt=""` if decorative).
- Callout: `<figure class="tp-card tp-card--callout"><i class="ph ph-quotes" aria-hidden="true"></i><blockquote><p>…</p></blockquote><figcaption>Name<br>Role</figcaption></figure>`.
- `.tp-card--glass` does not exist: the Figma "Simple / Glass" variant uses blur, which the system disallows.
- Native `<select>` uses the browser arrow and popup; `color-scheme` follows the theme class.
- Theme persistence, a `change` listener for "System", and a pre-paint script to avoid a flash are left to the app.
- `.tp-btn--secondary` uses palette tokens in light mode and semantic tokens in `.dark` on purpose; extend it with the same pair.
- Error field: `aria-invalid="true"` and `aria-describedby` pointing at the `.tp-error` id; the message has `role="alert"` and starts with `<i class="ph ph-warning-circle" aria-hidden="true"></i>`.
- Primary text uses `--accent-foreground` (stays light in dark mode; `--fg-inverse` flips to soil and fails on ember).
- Offset shadows and button borders use `--shadow-ink` (bark in light, bark-raise in dark). Control borders use `--input-border` (dark `--border` is too faint); the control's offset shadow is `--input-shadow`.
- Do not place `--danger` text on `--bg-3` in dark mode. Put error fields on `--bg-page` or `--bg-secondary`.
- Headings on form pages: `.tp-h3` for the page title and `.tp-h4` for card sections; `.tp-h1` (48px) is for marketing pages.
- Global element styles: `p`, `small`, `code`, `pre` are styled by `colors_and_type.css` without a class.
- Phosphor loads from unpkg; pin a version, for example `https://unpkg.com/@phosphor-icons/web@2.1.1`, and add `integrity` and `crossorigin="anonymous"` if your CSP needs it (no hash is maintained here).
- Theme switching: toggle `class="dark"` on `<html>`. The system does not follow `prefers-color-scheme` on its own. For Light / Dark / System: `document.documentElement.classList.toggle("dark", choice === "dark" || (choice === "system" && matchMedia("(prefers-color-scheme: dark)").matches))`.
- Radius naming: in `shadcn/theme.css`, `--radius-md` is 14px (Tailwind scale from `--radius: 1rem`). In `colors_and_type.css`, `--radius-md` is 12px. Do not mix the two files in one stylesheet.

## Naming rules

- Palette tokens: `--earth-*` (neutrals, browns) and `--trail-*` (accents), named by material/hue. Lightened/darkened variants are `-light` / `-deep` suffixes; `--earth-mist` and `--earth-bark-raise` are existing exceptions, do not add more one-off modifiers.
- Semantic tokens are named by role: `--fg-*`, `--bg-*`, `--accent*`, `--border*`, `--danger*`, `--focus-*`, and the status layer `--signal-*`, `--priority-*`, `--project-*`. Status colors with no palette match are literals on the semantic token in both `:root` and `.dark`; do not promote them to palette colors. Tokens that alias another semantic token (`--signal-todo` and friends) are repeated in `.dark` so they resolve correctly when `.dark` sits below `:root`. New background tiers extend the existing set; `--bg-3` is the legacy numeric name, prefer descriptive names for new tokens.
- `--text-*` are aliases of `--fg-*`. Prefer `--fg-*` in new work.
- Scale tokens are value-named (`--fs-16`, `--space-4`).
- Renaming or removing a token is breaking: use a `BREAKING:` commit subject (see `CONTRIBUTING.md`).

## Machine-readable layer

- `tokens.json` is generated: run `node scripts/build-tokens-json.mjs` after any token change and commit the result.
- `tokens.json` is also the iOS source. [BrimfieldUI](https://github.com/AdamJ/brimfield-ui), the SwiftUI package for the iOS apps, maps its core colorsets to Trail Peak tokens in its `trailpeak-tokens.json` and regenerates them with `scripts/sync-trailpeak-tokens.py`. Its CI fails when the colorsets drift from Trail Peak. Renaming a mapped token (`--accent-strong`, `--accent-control`, `--focus-ring`, `--input-border`, `--border-subtle`, `--fg-*`, `--bg-*`, `--accent-alt-text`, `--accent-foreground`, `--danger*`, `--accent-select*`, `--signal-*`, `--priority-*`, `--project-*`, and the `--earth-*` palette entries it references) breaks that sync, so update the mapping in the same change. A value change only needs the sync script run in BrimfieldUI.
- `components.json` and the class table in the Components section are generated from `components.css`: run `node scripts/build-components-json.mjs` after editing it. The script also lints (no hardcoded colors, no undefined tokens, every base class needs a `/** @use ... */` comment); CI fails if the generated files are stale.
- `llms.txt` is the agent index; keep it in sync when files are added or renamed.
- `scripts/check-token-contrast.mjs` checks semantic contrast in both themes. `scripts/scan-token-adoption.mjs <dir>` reports token vs hardcoded color use in a consumer project.

## Preview files

Every token category and component has a corresponding `preview/*.html` file. When adding a new preview page:

1. Create `preview/your-page.html` — link to `../colors_and_type.css` with a relative path.
2. Add it to `PREVIEWS.md` under the appropriate section.
3. Add its URL to `.pa11yci.json`.

The `check-previews-index.mjs` CI script will fail if a preview file exists but is not listed in `PREVIEWS.md`.

## CI workflows

| Workflow                  | Trigger                                                | What it checks                                                                                                                                   |
| ------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `accessibility-check.yml` | Every PR                                               | pa11y-ci against WCAG2AA on all pages in `.pa11yci.json`                                                                                         |
| `design-tokens-check.yml` | Every PR                                               | `scripts/check-design-tokens.mjs` — flags hardcoded hex/rgb colors and blurred shadows in added lines                                            |
| `html-validate.yml`       | Every PR                                               | html-validate with recommended rules                                                                                                             |
| `markdown-lint.yml`       | Every PR                                               | markdownlint-cli2 + cspell + PREVIEWS.md sync check                                                                                              |
| `release.yml`             | Tag push `20*` or manual dispatch                      | Builds `trail-peak-<tag>.zip` (tokens CSS, `tokens.json`, fonts, assets, shadcn theme, docs) and publishes a GitHub Release with generated notes |

The four PR workflows run on every PR with no path filter: the ruleset requires them, and a path-filtered check that never runs blocks merging forever. There is no version-bump workflow: `main` is protected, so versions are not committed back. A version is a build id (`YYYY.MM.DD-N`, `N` = commit count on `main`) set by the Git tag when a release is cut; see `CONTRIBUTING.md`.

## Documentation rules

All three files must be updated together when content changes:

- **`README.md`** — brand context, visual foundations, component guidelines, iconography. Audience: designers and consumers of the system.
- **`CLAUDE.md`** — agent conventions, token structure, CI behavior, design constraints. Audience: future agent instances.
- **`CHANGELOG.md`** — frozen history up to `2026.06.24-11`. Newer changes live in the GitHub Release notes, generated from PR titles and commit subjects. Prefix token renames/removals with `BREAKING:`.

When adding a new preview page, also update `PREVIEWS.md` and `.pa11yci.json`.
When changing a token name or value, update `shadcn/theme.css` and `shadcn/README.md` if the token appears there.
