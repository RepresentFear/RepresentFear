# Charty — PRD

## Original problem statement
> build me a very beautiful website like these ones, the website is a info website that allows you to make graphs and charts and all that

User shared two design references: Wand.gg (bold neon poster) and OpenAI Codex (soft dreamy pastel).

## User choices (verbatim)
- Core: info site + interactive chart builder; CSV upload/paste data; preset/demo charts on info page
- No accounts. Just create, download/share, save locally in browser
- Design agent picks distinctive style blending both refs
- Sections: Hero + Chart Builder + Gallery/Examples + How it works + Pricing/CTA
- Iteration 2: ALL features, MAXIMUM animation (subtle + playful + hero morphing chart), interactive gallery, custom cursor

## Tech / Architecture
- React (CRA) + Tailwind CSS + Recharts + Framer Motion + html-to-image + Sonner
- localStorage keys: `charty.savedCharts.v1`, `charty.theme`
- Backend untouched (boilerplate FastAPI). All client-side.
- Share-link encoding: `?d=` base64(encodeURIComponent(JSON))
- Theme: `html.dark` class + CSS variable + class-selector overrides for brutalist surfaces
- Custom cursor: `.cur-dot` + `.cur-ring` with `mix-blend-mode: difference`, `.is-hot` on links/buttons/.magnet

## Visual Direction
- "Wand.gg UI floating on OpenAI Codex background"
- Pastel blurred-blob background with grain noise overlay (auto-dims in dark mode)
- Neo-brutalist foreground: 2px solid borders, hard offset shadows, pill CTAs
- Display font: Outfit Black; body: Manrope; mono: JetBrains Mono
- Accents: chartreuse #ccff00, lilac #b28dff, sky #a8d0ff, peach #ffb8a8

## Implemented

### Iteration 1 (Feb 2026)
- Home page with: Navbar, Hero (with floating chart cards), Marquee, ChartBuilder, Gallery (6 preset charts), HowItWorks, Pricing (3 tiers), Footer
- Interactive Chart Builder: editable title, CSV textarea + sample button, 6 chart types (bar/line/area/pie/donut/scatter), X/Y chips, 4 palettes, grid/legend toggles, save (localStorage), PNG download, share-link copy
- `/saved` page with gallery + delete; empty state
- Share-link prefill via `?d=` query param

### Iteration 2 (Feb 2026) — More features + Maximum animation
- **Custom cursor** with hot/text/normal states (mix-blend-mode: difference)
- **Light/Dark theme toggle** in navbar; persists in localStorage; charts inherit color via `currentColor`
- **Morphing hero chart** — auto-cycles through 6 chart types with clickable dots
- **Surprise Me** button — randomized dataset + style
- **Drag-and-drop CSV** upload + Browse button
- **Editable data table** view (toggle CSV ↔ table; per-cell editing, add/remove rows)
- **More chart types**: H-Bar (horizontal bar) + Radar; **Stacked** toggle for bar/hbar/area
- **Per-series color picker** (override palette) + reset button
- **SVG export** (toSvg) in addition to PNG
- **Stats panel** below preview: Total / Avg / Min / Max / Median
- **Interactive Gallery** — clicking any card loads chart into builder + scroll
- **Scroll-reveal animations** on Gallery / HowItWorks / Pricing cards (Framer Motion `whileInView`)
- **Magnetic hover** class + brutalist press; pulse-ring on hero badge; wiggle on "without"; spin-slow on Surprise icon; count-up on stat cards

## Backlog
- **P1**: Embed code / iframe sharing; "Send to Slack/Email" virality feature
- **P2**: Cloud sync (requires auth)
- **P2**: Refactor ChartBuilder.jsx (763 lines) into sub-components: DataPanel, StylePanel, ExportPanel, StatsPanel
- **P2**: True median for even-length arrays
- **P2**: More palettes (user-defined); save palette presets
- **P2**: Chart annotations / overlays
- **P3**: Mobile gestures (pinch-zoom on chart)
