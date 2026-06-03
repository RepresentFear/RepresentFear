# Charty — PRD

## Original problem statement
> build me a very beautiful website like these ones, the website is a info website that allows you to make graphs and charts and all that

User shared two design references: Wand.gg (bold neon poster) and OpenAI Codex (soft dreamy pastel).

## User choices (verbatim)
- Core: info site + interactive chart builder; CSV upload/paste data; preset/demo charts on info page
- No accounts. Just create, download/share, save locally in browser
- Design agent picks distinctive style blending both refs
- Sections: Hero + Chart Builder + Gallery/Examples + How it works + Pricing/CTA
- No AI features — manual chart creation only

## Tech / Architecture
- React (CRA) + Tailwind CSS + Recharts + Framer Motion + html-to-image + Sonner + lucide-react (icons used inline as SVG instead)
- localStorage key: `charty.savedCharts.v1`
- Backend untouched (boilerplate FastAPI). No backend APIs added — frontend is fully self-contained.
- Share-link encoding: base64(encodeURIComponent(JSON)) in `?d=` query param

## Visual Direction
- "Wand.gg UI floating on OpenAI Codex background"
- Pastel blurred-blob background with grain noise overlay
- Neo-brutalist foreground: 2px solid black borders, hard offset shadows, pill CTAs
- Display font: Outfit Black; body: Manrope; mono: JetBrains Mono
- Accents: chartreuse #ccff00, lilac #b28dff, sky #a8d0ff, peach #ffb8a8

## Implemented (Feb 2026)
- ✅ Home page with: Navbar, Hero (with floating chart cards), Marquee, ChartBuilder, Gallery (6 preset charts), HowItWorks, Pricing (3 tiers), Footer
- ✅ Interactive Chart Builder with live preview
  - Editable title
  - CSV/TSV textarea with auto-parse + sample data button
  - 6 chart types: bar, line, area, pie, donut, scatter
  - X/Y column chips, auto-pick numeric Y columns
  - 4 palettes: neon, pastel, mono, sunset
  - Grid + legend toggles
  - Save to localStorage, PNG download (html-to-image w/ skipFonts), Share-link copy
- ✅ /saved page — gallery of saved charts with delete; empty state
- ✅ Share-link prefill from `?d=` query param (ChartBuilder remounts via `key` prop)
- ✅ Sticky glass navbar, smooth-scroll anchor nav
- ✅ data-testid attributes on all interactive elements

## Backlog
- **P1**: SVG export, custom palette picker (per-series color), light/dark theme toggle
- **P1**: Drag-and-drop CSV file upload (currently only paste)
- **P2**: More chart types (stacked bar, radar, heatmap)
- **P2**: Chart annotations / text labels overlay
- **P2**: Cloud sync (would require auth)
- **P2**: Embed code / iframe sharing
