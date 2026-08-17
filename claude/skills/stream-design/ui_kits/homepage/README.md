# Homepage UI Kit — STREAM

An interactive recreation of the near-black editorial homepage pattern from the Verge-inspired design system.

## Components

- **`TopNav.jsx`** — Sticky nav with wordmark, mono uppercase links (with mint active underline), search, and mint subscribe CTA
- **`Masthead.jsx`** — Hero-scale wordmark with "fashion whisper" above + purple-rule date rail
- **`FeatureTile.jsx`** — Saturated color-block top story with Archivo Black display headline
- **`StoryStream.jsx`** — Vertical-rail timeline feed with mono timestamps; items can be dark-hairline or saturated fills
- **`TileGrid.jsx`** — 3-column color-block tile grid with freeform spans
- **`Newsletter.jsx`** — Outlined UV card with email input + outlined mint CTA
- **`Footer.jsx`** — Four-column mono link footer

## Run

Open `index.html`. All components are registered on `window` so later scripts can use them directly.

## Conventions followed

- No light mode, no gradients
- 1px hairlines only, no box-shadows for elevation
- Every radius lands on the 2/3/4/20/24/30/40/50% scale
- Mono is always UPPERCASE; Archivo Black (Manuka substitute) only at 60px+
- Hover shifts text color to `#3860be` — no lift, no scale
