# Charty — PRD

## Original problem statement
> build me a very beautiful website like these ones, the website is a info website that allows you to make graphs and charts and all that

User shared two design references: Wand.gg (bold neon poster) and OpenAI Codex (soft dreamy pastel).

## Tech / Architecture
- React (CRA) + Tailwind + Recharts + Framer Motion + html-to-image + Sonner
- LocalStorage keys: `charty.savedCharts.v1`, `charty.theme`, `charty.palettes.v1`
- Backend untouched (boilerplate FastAPI). Fully client-side.
- Share-link: `?d=base64(encodeURIComponent(JSON))`
- Embed: standalone `/embed?d=...` route with no app chrome
- Theme: `html.dark` class + CSS overrides
- Custom cursor: `.cur-dot` + `.cur-ring` with mix-blend-mode

## Visual Direction
- "Wand.gg UI floating on OpenAI Codex background"
- Display font Outfit Black, body Manrope, mono JetBrains Mono
- Pastel blurred-blob background + grain noise; neo-brutalist foreground
- Accents: chartreuse #ccff00, lilac #b28dff, sky #a8d0ff, peach #ffb8a8

## Implemented

### Iter 1 (Feb 2026) — MVP
Home (Navbar, Hero, Marquee, Builder, Gallery, How-it-Works, Pricing, Footer) + `/saved` page. Builder: title, CSV textarea, 6 chart types, X/Y chips, 4 palettes, grid/legend, save/PNG/share.

### Iter 2 (Feb 2026) — All features + max animation
- Light/dark theme toggle (persists)
- Custom cursor with hot/text states (mix-blend-mode difference)
- Morphing hero chart cycling 6 types
- Surprise Me, drag-drop CSV upload, editable data table
- H-Bar + Radar; Stacked toggle for bar/hbar/area
- Per-series color picker
- SVG export
- Stats panel (Total/Avg/Min/Max/Median)
- Interactive Gallery (click → loads into builder)
- Scroll-reveal staggers, magnetic hovers, pulse-ring, wiggle, spin-slow, count-up animations

### Iter 3 (Feb 2026) — Embed + Refactor + UX polish
- **Embed dialog**: size presets (Small/Med/Large/Custom), live iframe preview, copy iframe code, copy direct URL
- **Standalone `/embed` route**: chrome-free chart view with title + "Made with Charty" backlink; uses CSS grid for definite chart height
- **AppChrome wrapper**: hides blob-bg/grain/cursor/toaster when on `/embed`
- **ChartBuilder refactored** (763 → ~210 lines) into:
  - `builder/DataPanel.jsx` — title, CSV/table tabs, dropzone, file upload, sample
  - `builder/StylePanel.jsx` — chart type, X/Y, palettes (incl. user-defined), custom colors, toggles
  - `builder/ExportPanel.jsx` — Share/Save/SVG/PNG/Embed buttons
  - `builder/StatsPanel.jsx` — animated stat cards
  - `builder/EmbedDialog.jsx` — embed modal
- **User-defined palette presets**: "Save as palette" captures current resolved colors → 6-color palette saved to `charty.palettes.v1`. Appears alongside built-ins with × delete
- **True median for even-length datasets**: avg of middle two
- `paletteColors` array now flows into save/share/embed payloads so user palettes work everywhere (`ChartRenderer` uses `config.paletteColors` override)
- Embed iframe live-renders inside the dialog (recharts needs grid-row 1fr + minHeight 0)

## Backlog
- **P1**: "Share to X/Twitter" one-tap (downloads PNG + opens tweet composer with title)
- **P2**: User can edit a saved palette's colors after creation
- **P2**: Annotations/text overlays on charts
- **P3**: Mobile gestures (pinch-zoom on chart)
- **P3**: Notion-style oEmbed metadata for richer link unfurling
