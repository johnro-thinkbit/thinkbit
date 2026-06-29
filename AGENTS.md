# AGENTS.md

## 1. Role and Mission
Recreate the ThinkBIT Solutions landing page specified in `SSD.MD`. Do not guess, do not use placeholder content, strictly follow the SSD.

## 2. Source of Truth
`SSD.MD` is the absolute source of truth for brand identity (Color Palette, Typography, Spacing, Component Architecture).

## 3. Tech Stack

| Choice | Value |
|---|---|
| Bundler | Vite |
| Framework | React |
| Language | JavaScript (JSX) |
| CSS | Tailwind CSS v4 (`@tailwindcss/vite` plugin) |
| Icons | Inline SVG placeholders |
| Package manager | npm |

## 4. Commands

```bash
npm install          # install deps
npm run dev          # dev server (localhost:5173)
npm run build        # production build
```

## 5. File Structure

```
src/
├── components/
│   ├── CTAButton.jsx
│   ├── NavBar.jsx
│   ├── Hero.jsx
│   ├── Services.jsx
│   ├── ServiceCard.jsx
│   ├── Stats.jsx
│   ├── EventsBanner.jsx
│   └── Footer.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## 6. Protocol

1. **Analyze** — locate the element/section in `SSD.MD`
2. **Contextualize** — respect design system + Vite/React conventions
3. **Execute** — clean, functional code. No mock text, no `// TODO`
4. **Self-Verify** — cross-check against exact copy and colors in SSD

## 7. Build Order

1. Scaffold: `npm create vite@latest . -- --template react`
2. Install: `npm install -D tailwindcss @tailwindcss/vite`
3. Configure `vite.config.js` — add `tailwindcss()` plugin
4. `index.css` — `@import "tailwindcss"` + `@theme` with design tokens
5. Components top-to-bottom (Nav → Hero → Services → Stats → Events → Footer)
6. `App.jsx` — sections in `max-w-[1280px] mx-auto`
