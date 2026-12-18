# Portfolio Redesign Guidelines

## Stack & Constraints
- React 19 + Vite 8 + vanilla CSS in `src/index.css`. Do NOT install Tailwind, Bootstrap, or external UI component libraries.
- Preserve the existing routing in `src/App.jsx` and the project data schema in `src/data/projects/*.js`.
- Keep all interactive components accessible (keyboard navigation, focus-visible styles, aria labels, reduced-motion support).

## Visual Identity (Dark Grey + Dark Royal Blue)
- Palette tokens in `:root`:
  - Base background: `#0d1016`
  - Elevated surface: `#141923`
  - Card surface: `#1a2130`
  - Subtle border: `#273145`
  - Primary royal accent (fills, buttons, active tabs): `#1d4ed8` (hover `#2563eb`)
  - Readable royal highlight (small text, mono labels, icons, focus outline): `#6b9eff`
  - Primary text: `#eef2f8`, secondary text: `#9aa6bc`
- Replace the warm orange radial glow with a subtle dark royal blue ambient glow (`rgba(29, 78, 216, 0.16)`) and clean architectural grid lines.
- Keep existing typography: `Space Grotesk` for display/headings, `DM Sans` for body copy, `DM Mono` for labels, software tags, years, and metadata.
- Display project thumbnails and renders at full brightness (`opacity: 1`) without heavy dimming overlays.
- Use open, full-bleed layout rhythm separated by crisp horizontal dividers rather than boxing every section in identical bordered cards.