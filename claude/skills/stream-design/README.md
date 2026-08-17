# Verge-Inspired Design System

A loud, editorial, near-black design system inspired by The Verge's 2024 redesign. Built for tech-tabloid and magazine-style products that want hazard-tape accents, massive display type, and saturated color-block tiles over a pure `#131313` canvas.

> This system is **style-inspired**, not a clone. It borrows the editorial dark voice — massive display headlines, mono uppercase labels, pill-cornered color tiles, hazard-mint + ultraviolet accents — while using open-source fonts and a neutral, reusable component library.

---

## Sources

The system was built from a single authored reference document:

- `uploads/DESIGN.md` — a full 340-line style spec describing canvas, palette, type, components, layout, depth, do's/don'ts, and responsive behavior.

No live codebase, Figma URL, or slide template was provided. Everything here is derived from the written spec. If you have access to the original Figma or codebase and want tighter fidelity, re-attach and ask for a pass.

---

## Index

Root files:
- **`README.md`** — this file
- **`colors_and_type.css`** — all CSS variables (colors, type scale, spacing, radii, depth, motion) + semantic element styles (h1–h5, p, a, .kicker, .mono, .tag, etc.)
- **`SKILL.md`** — Claude Code-compatible skill entry point
- **`colors.json`** — machine-readable color token list

Folders:
- **`fonts/`** — (no custom files — uses Google Fonts via CDN; see "Font Substitutions" below)
- **`assets/`** — logos, iconography, reusable SVGs
- **`preview/`** — Design System tab cards (one HTML file per swatch/specimen/component cluster)
- **`ui_kits/`**
  - **`homepage/`** — an interactive StoryStream homepage recreation with header, hero masthead, feature tile, timeline feed, color-block accent tiles, and footer. `index.html` + component JSX files.

---

## Content Fundamentals

### Voice
Editorial tech-tabloid. Serious reporting in a loud wrapper. The voice is **knowing, slightly sardonic, and unafraid of a hot take** — the register of a staff writer who has seen three product keynotes this month and has opinions. Think "club night meets developer console meets congressional hearing."

### Copy rules
- **"You" and "we" sparingly** — this is reported voice, not conversational. Product copy (CTAs, nav) can be direct: "Subscribe," "Join the Stream." Editorial copy stays in third-person reporting.
- **Headlines are declarative**, often witty, never clickbait. Short punchy verbs. Examples of tone to match:
  - "Somebody wired a magazine to a chiptune soundboard."
  - "The developer console meets club night."
  - "Hazard tape, not brand color."
- **Kickers (the UPPERCASE eyebrow above every headline)** are category tags or beat labels — `REVIEW`, `PODCAST`, `TECH / AI`, `POLICY`. One to three words max. Never a teaser.
- **Timestamps are relative and mono**: `2H AGO`, `APR 22`, `5 MIN READ`. Always uppercase, always PolySans Mono.
- **Bylines are uppercase micro-caps**: `BY ELENA WONG`.
- **Decks (the line below a headline)** are a single sentence, 10–20 words, summary-plus-attitude.

### Casing
- **UPPERCASE** for kickers, tags, timestamps, button labels, nav items. Always paired with 1.1–1.9px letter-spacing.
- **Sentence case** for headlines and decks. Never Title Case.
- **lowercase** is reserved for body copy and links within running text.

### I vs. You
- First-person ("I") only in review decks and essays — explicit personal voice moments.
- "You" in CTAs and onboarding nudges. Sparingly elsewhere.
- "We" reserved for editor's notes or staff-signed content.

### Emoji
**Almost never.** Emoji break the hazard-tape aesthetic. The one exception is within user-generated content (comments, social embeds), where emoji may appear as-authored. Never use emoji as iconography, bullet points, or decoration.

### Unicode / typographic marks
- `→` (U+2192) for "see also" and "read more" arrows
- `—` em dashes (no spaces) for parenthetical breaks
- `·` middle dots for byline separators: `BY ELENA WONG · 2H AGO`

### Vibe, in five words
**Loud. Editorial. Rounded. Hazardous. Paced.**

### Specific copy examples
- Subscribe CTA: **"SUBSCRIBE"** (mono, uppercase, on jelly mint pill)
- Newsletter CTA: **"JOIN THE STREAM"** (mono, uppercase, on outlined mint pill)
- Story kicker: **"TECH / AI"** or **"REVIEW"**
- Timestamp: **"2H AGO"** or **"APR 22, 2026"**
- Section header: **"STORYSTREAM"** or **"THE LATEST"**
- Read more affordance: **"READ MORE →"** (mono, uppercase, mint)

---

## Visual Foundations

### Palette
Three registers:
1. **Canvas** — `#131313` near-black with just enough warmth to feel like a newsprint negative, and `#2d2d2d` surface slate as the secondary card.
2. **Hazards** — `#3cffd0` jelly mint and `#5200ff` verge ultraviolet. These are *hazard tape*, never background wash. Used for CTAs, 1px borders, active states, and saturated full-bleed tiles.
3. **Story-tile palette** — mint, ultraviolet, yellow (`#ffe24c`), pink (`#ff4fa1`), orange (`#ff7a29`), electric blue (`#2b5bff`), and full white. These appear as fully saturated, full-bleed editorial tiles in the feed.

Black (`#000000`, absolute) appears only as text on mint/yellow/white tiles — the only non-canvas surface that carries pure black.

### Typography
- **Display** — Archivo Black (Manuka substitute) at 60/90/107px, weight 900, line-height 0.92, 1.07px letter-spacing. Never below 60px. Never in UI.
- **Workhorse sans** — Space Grotesk (PolySans substitute), weights 300/400/500/700.
- **Mono uniform** — Space Mono (PolySans Mono substitute). Exclusively UPPERCASE. For timestamps, kickers, tags, button labels.
- **Print-voice serif** — Newsreader (FK Roman substitute). Reserved for review decks, critic pulls, essay pulls. Never UI.
- **Whisper vs. shout** — The signature move: a thin-weight (300) Space Grotesk at 19–20px with 1.9px tracking, UPPERCASE, sits above a 107px Archivo Black display. Fashion-magazine whisper over tabloid shout.

### Spacing
Base unit **8px**. Scale: 1, 2, 4, 5, 6, 8, 9, 10, 12, 14, 15, 16, 20, 24, 25, 32, 40, 48, 64. Micro values (2–10) live inside buttons and tight label clusters; editorial grid uses 20–64.

### Backgrounds & imagery
- **No gradients. Anywhere.** The hazard-tape aesthetic would dissolve if anything faded.
- **No light mode.** Canvas is always `#131313`.
- **Color-block tiles** replace gradient washes. When a story needs elevation, it becomes a saturated fill.
- **Imagery** is warm-to-neutral, editorial-photographic — no grain, no duotone, no heavy filter. Images sit inside a 1px `#313131` or `#ffffff` hairline frame with 3–4px nested radius. No zoom/scale on hover.
- **Full-bleed** only within color-block tiles — images run to the padded edge of the saturated fill.
- **No patterns, textures, or hand-drawn illustration** as background. The canvas stays pure near-black.

### Animation
- **Motion is color, not geometry.** Hover states shift color (white → deep link blue); they do not scale, lift, or translate.
- **Timing**: 150ms `ease` for color-only transitions (links, borders), 180ms for button state changes.
- **No bounce, spring, or staggered entry.** The page is flat and frontal; motion is editorial, not playful.
- **No parallax, no scroll-linked animation, no page-transition reveals.**

### Hover states
- **Links** — color shifts to `#3860be` deep link blue, regardless of base color. Never underlined on hover — it's a color-only response.
- **Buttons** — primary (jelly mint) inverts to `rgba(255, 255, 255, 0.2)` translucent white with a 1px `#c2c2c2` ring. Secondary slate matches. Tertiary outlined mint inverts to mint fill with black text.
- **Cards / story tiles** — headline text color shifts white → `#3860be`. No lift, no scale, no shadow growth.

### Press / active states
- **Primary** — background `rgba(140, 140, 140, 0.87)`, opacity `0.5`, hover ring becomes `#8c8c8c`. No scale-down.
- **Link pressed** — stays at deep link blue.
- **No ripple, no tactile shrink.**

### Borders
- **1px hairline everywhere.** Borders carry the work shadows would do in a Material system.
- **Palette of hairlines**: `#ffffff` (quiet card outline), `#313131` (image frame), `#3cffd0` (active button), `#5200ff` (alternate/promotional), `#3d00bf` (StoryStream vertical rail).
- **Never 2px or thicker** for container borders — only `#3cffd0` inner focus rings on inputs reach 2px total weight, and only via nested inner rings.

### Shadows / elevation
- **None, in the traditional sense.** No `box-shadow` except:
  - `0 0 0 1px rgba(0,0,0,0.33)` — atmospheric ring for stacked cards (the single faint "shadow-like" moment)
  - `inset 0 -1px 0 0 <color>` — active tab / nav-link underline
- **No glows, no ambient shadows, no elevation tiers.** Color saturation is elevation.

### Protection / overlays
- **No protection gradients.** When text sits over an image, the image lives inside a color-block tile and the text is placed against the tile's padded margin — not floated on top of imagery with a scrim.
- **No blur, no frosted glass, no backdrop-filter.** The system is flat and opaque.

### Transparency
- Only in two places: hover states (`rgba(255,255,255,0.2)`) and the faint atmospheric ring (`rgba(0,0,0,0.33)`). Never for background washes or card tints.

### Corner radii (eight-step scale)
- **2px** inputs, typewriter tags
- **3px** inline images
- **4px** nested card images, small button variants
- **20px** standard pill cards, color-block tiles
- **24px** feature tiles, primary buttons
- **30px** large promotional buttons
- **40px** outlined CTA pills (the loudest)
- **50%** avatar circles, icon buttons

Eight discrete radius values is a lot. The rhythm between 2px typewriter tags, 20px pill cards, and 40px outlined buttons creates a nested scale where every component announces its hierarchy through its corners.

### Cards
- **Default story tile** — `#131313` fill + 1px `#ffffff` hairline + 20px radius + 24–32px padding. Hover shifts the headline color only.
- **Feature tile** — saturated accent fill (mint/UV/yellow/pink/orange/electric blue/white), 24px radius, 32–48px padding, no border, inverted text color (`#000000` on mint/yellow/white; `#ffffff` on UV/pink/orange/electric blue).
- **Never a drop shadow. Never a gradient fill. Never a square corner.**

### Layout rules
- **Max container** ~1280–1300px.
- **Container padding** 48px desktop / 24px mobile.
- **Section padding** 32–64px vertical between major sections.
- **StoryStream items** use a tighter 12–16px gap — they're a timeline, not a grid.
- **12-column grid** underlying, but color-block tiles frequently span 2–3 columns on a whim. The feed is intentionally freeform within the grid.
- **Fixed elements** — only the top nav is sticky on scroll. Nothing else floats. No floating action buttons, no chat bubbles, no cookie drawer.

---

## Iconography

### Approach
The Verge's visual voice privileges **type and color blocks over icons**. Iconography is minimal and functional — not decorative. Icons appear in:
- **Top nav** — search magnifier, hamburger (mobile), subscribe envelope
- **Social share row** — platform icons (X, Facebook, LinkedIn, RSS)
- **Media cues** — play triangle on video tiles, headphones on podcast tiles
- **Arrows** — right/up-right arrows for "read more," "new tab"

That's roughly the entire icon vocabulary. There is no full icon system, no in-article icon bullets, no illustrated empty states.

### What's included here
This repo ships **no custom icon font or sprite**. Instead, we substitute **[Lucide](https://lucide.dev/)** via CDN — a 1.5–2px stroke line set that matches the system's hairline-over-color aesthetic.

CDN usage:
```html
<script src="https://unpkg.com/lucide@latest"></script>
<i data-lucide="search"></i>
<script>lucide.createIcons();</script>
```

Recommended Lucide icons for this system:
- `search` — top nav search
- `menu` — mobile hamburger
- `mail` — subscribe
- `play` — video tile affordance
- `headphones` — podcast tile affordance
- `arrow-up-right` — external link / "read more"
- `arrow-right` — inline "read more"
- `rss` — feed
- `x`, `facebook`, `linkedin`, `instagram` — social
- `chevron-down` — dropdown
- `x` — close

### SVGs in `assets/`
- `assets/wordmark.svg` — a "THE STREAM" wordmark styled in Archivo Black at hero scale, drawn as SVG so it's resolution-independent and can be embedded as a masthead logo
- `assets/logo-mark.svg` — a compact square mark for favicons and nav collapses

### Emoji
Not used. See Content Fundamentals.

### Unicode as iconography
- `→` (U+2192) for inline "read more"
- `↗` (U+2197) for external links
- `—` em dashes for editorial separators
- `·` middle dots for byline separators

---

## Font Substitutions

This system was specified against four proprietary foundry faces. Because font files were not provided, we substitute with Google Fonts:

| Original (spec) | Substitute (Google Fonts) | Foundry of original | Notes |
|---|---|---|---|
| **Manuka 900** (Klim Type Foundry) | **Archivo Black** | Klim | Line-height bumped from 0.80 → 0.92 for Archivo Black's looser vertical metrics |
| **PolySans 300/400/500/700** (PanGram Pangram) | **Space Grotesk 300/400/500/600/700** | PanGram Pangram | Metrics are close; token sizes work unchanged |
| **PolySans Mono 500/600** | **Space Mono 400/700** | PanGram Pangram | Close metrics; mono weight 600 rendered as Space Mono 700 |
| **FK Roman Standard 400** (Florian Karsten) | **Newsreader** | Florian Karsten | Newsreader's variable opsz makes it a solid print-voice substitute |

**If you want exact fidelity, please ship the real font files** (licensed copies of Manuka, PolySans, PolySans Mono, FK Roman Standard) and drop them in `fonts/`. Then replace the `@import` line in `colors_and_type.css` with `@font-face` declarations. The rest of the system will pick them up automatically via the `--font-*` variables.

---

## Using this system

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <link rel="stylesheet" href="colors_and_type.css" />
</head>
<body>
  <p class="whisper">Fashion whisper</p>
  <h1>The 107px shout</h1>
  <button class="btn btn-primary mono-btn">Subscribe</button>
</body>
</html>
```

Button and tile classes live in the UI kit (`ui_kits/homepage/`). For a full reference of components, open `preview/` — each HTML file there is a live, minimal specimen.

---

## Caveats & Next Steps

- **Font substitutions are approximate.** Archivo Black is the most visible substitution — its counters are more open than Manuka's, and display type will feel a bit less athletic. Space Grotesk is close to PolySans. Space Mono is the weakest match — PolySans Mono is a more geometric face with distinct idiosyncrasies.
- **No product screenshots** were provided. The StoryStream homepage recreation in `ui_kits/homepage/` is built purely from the written spec — names, bylines, headlines are invented. Feel free to swap in real editorial content.
- **Iconography is sparse** because the spec barely mentions it. If your product is icon-heavier, bring in a Lucide set and document it here.
- **No slide template.** `slides/` does not exist. If you want a deck template in this aesthetic, ask for it and I'll build `slides/{TitleSlide, ComparisonSlide, QuoteSlide, ...}`.

Want changes? Open any card in the Design System tab, drop in-line comments on specific swatches, and I'll iterate.
