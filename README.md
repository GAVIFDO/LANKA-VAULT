# LANKA VAULT

**Keeping Lanka's stories alive for the next generation.**

LANKA VAULT is an interactive digital archive dedicated to documenting Sri Lanka's monuments, guild craft lineages, oral traditions, and historical eras. Designed as a dark museum-grade interface, it pairs smoked-glass optical depth with archival metadata, regional filtering, and local persistence.

## Visual System

- **Obsidian Canvas**: `#0A0A0B` matte stone backdrop layered with a `0.03` opacity SVG fractal noise overlay and slow-drifting ambient glow blobs.
- **Smoked Glass Surfaces**: `rgba(20, 20, 24, 0.48)` with `backdrop-filter: blur(20px) saturate(150%)`, `1px solid rgba(255, 255, 255, 0.09)` borders, and top inset highlights.
- **Typography**: `Space Grotesk` for display headings, `Inter` for body prose, and `JetBrains Mono` for catalog IDs, years, and GPS coordinates.
- **Color Accents**: `#F4F4F5` primary ink, `#8A8A93` muted copy, `#FF4D00` ember orange highlights, and `#D4A15A` antique brass gold for dates, coordinates, and archive catalog numbers.

## Features

- **Ambient Embers & Custom Cursor**: 3-layer drifting fire/oil-lamp canvas embers (`90` desktop, `40` mobile) with additive blending plus a desktop-only beveled metallic orange-and-obsidian cursor with fading spark trail.
- **Sticky Navigation & Progress**: Smoked-glass top bar with geometric lotus/arch emblem, Framer Motion gliding active pill (`layoutId="nav-active-pill"`), persistent Saved Collection counter, Submit Story modal, and a `2px` scroll-progress indicator.
- **Heritage Astrolabe Hero**: Centered editorial headline framed by concentric rotating SVG precision rings sharing the exact center point, symmetrical orbit pills, and a floating quick-launch dock.
- **Kinetic Marquee & 3D-Tilt Pillars**: Scroll-velocity-reactive dual-track marquee above three `preserve-3d` SpotlightCard archive pillars with mouse-tracking ember border glows and bookmarking.
- **Sticky Stacking Heritage Chronicles**: Four scroll-linked stacking dossiers (Sigiriya Sky Palace, Sacred City of Anuradhapura, Kandy Esala Perahera, Galle Dutch Fort) with custom SVG architectural plates, Historic Context / Preservation Notes toggles, and persistent bookmarks.
- **Living Crafts & Folklore Archive**: Category-filterable six-entry smoked-glass grid (Ambalangoda Kolam & Sanni Masks, Dumbara Rata Weaving, Kandyan Laksha, Beeralu Lace Making, Traditional Brass Casting, Mahasona & Yakkha Folklore) with a `createPortal` Story Reader Modal showing origin, history, 3-step process, and preservation status.
- **Interactive Heritage Timeline & Region Filter**: Five clickable eras from `377 BCE` to the present with animated monuments, breakthroughs, and coordinates cards, paired with a four-region atlas filter (`North Central`, `Central`, `Southern`, `Sabaragamuwa`).
- **Heritage Knowledge Check**: Compact five-question smoked-glass quiz featuring animated score tracking, instant cultural fact reveals, rank classification, and replay.
- **Community Memory Wall**: Separated by a cursor-tracking horizontal light-prism hairline divider, supporting category filtering, upvotes, local submission (`localStorage`), deletion for user-submitted notes, and direct access to the Saved Collection drawer.
- **Footer & Contact**: Smoked-glass contact pills for WhatsApp, Gmail compose with one-click copy feedback, and Instagram, alongside quick anchor links and smooth Back to Top navigation.

## Tech Stack

- **React 19** (`react`, `react-dom`)
- **Vite 8** (`vite`, `@vitejs/plugin-react`)
- **Tailwind CSS v4** (`tailwindcss`, `@tailwindcss/vite`)
- **Framer Motion** (`framer-motion`)
- **Lucide React** (`lucide-react`)
- **Oxlint** (`oxlint`)

## File Guide

```text
index.html
package.json
vite.config.js
public/
  favicon.svg
src/
  App.jsx
  index.css
  main.jsx
  data/
    archiveData.js
  components/
    AmbientCanvas.jsx
    ChroniclesSection.jsx
    CraftsSection.jsx
    Footer.jsx
    HeritageMotifs.jsx
    Hero.jsx
    MemoryWall.jsx
    Navbar.jsx
    PillarsSection.jsx
    QuizCard.jsx
    TechCursor.jsx
    TimelineSection.jsx
    VaultModals.jsx
```

## Local Setup

```bash
npm install
npm run dev
```

Build and lint commands:

```bash
npm run lint
npm run build
npm run preview
```

## Creator

Designed & Developed by **Gaviru Fernando**.

- GitHub: https://github.com/GAVIFDO/LANKA-VAULT
- Email: `imgavirufdo@gmail.com`
- Instagram: https://www.instagram.com/gaviya_fdo/
- WhatsApp: https://wa.me/94719537757
