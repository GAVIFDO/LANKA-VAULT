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

## Image Credits

All heritage photographs stored under `public/images/` were sourced from Wikimedia Commons and verified under their respective open licenses:

| Local File | Wikimedia Commons Title | Author | License | Source URL |
| --- | --- | --- | --- | --- |
| `sigiriya.jpg` | `File:Sigiriya (141688197).jpeg` | Wrobell | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Sigiriya_(141688197).jpeg |
| `anuradhapura.jpg` | `File:SL Anuradhapura asv2020-01 img11 Ruwanwelisaya Stupa.jpg` | A.Savin | FAL (Free Art License) | https://commons.wikimedia.org/wiki/File:SL_Anuradhapura_asv2020-01_img11_Ruwanwelisaya_Stupa.jpg |
| `kandy-perahera.jpg` | `File:Fire spirals was captured at Kandy Esala Perahera in Sri Lanka.jpg` | Sachin Kaveesha Fernando | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Fire_spirals_was_captured_at_Kandy_Esala_Perahera_in_Sri_Lanka.jpg |
| `galle-fort.jpg` | `File:SL Galle Fort asv2020-01 img24.jpg` | A.Savin | FAL (Free Art License) | https://commons.wikimedia.org/wiki/File:SL_Galle_Fort_asv2020-01_img24.jpg |
| `masks.jpg` | `File:Ambalangoda-mask1(js).jpg` | Jerzy Strzelecki | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Ambalangoda-mask1(js).jpg |
| `dumbara.jpg` | `File:நெசவு செய்யப்படும் துணியின் வடிவமைக்கக் காட்டும் அண்மைத் தோற்றம்.jpg` | SL Trades and Crafts Documentation Project (`Noolaham_TamilWiki`) | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:%E0%AE%A8%E0%AF%86%E0%AE%9A%E0%AE%B5%E0%AF%81_%E0%AE%9A%E0%AF%86%E0%AE%AF%E0%AF%8D%E0%AE%AF%E0%AE%AA%E0%AF%8D%E0%AE%AA%E0%AE%9F%E0%AF%81%E0%AE%AE%E0%AF%8D_%E0%AE%A4%E0%AF%81%E0%AE%A3%E0%AE%BF%E0%AE%AF%E0%AE%BF%E0%AE%A9%E0%AF%8D_%E0%AE%B5%E0%AE%9F%E0%AE%BF%E0%AE%B5%E0%AE%AE%E0%AF%88%E0%AE%95%E0%AF%8D%E0%AE%95%E0%AE%95%E0%AF%8D_%E0%AE%95%E0%AE%BE%E0%AE%9F%E0%AF%8D%E0%AE%9F%E0%AF%81%E0%AE%AE%E0%AF%8D_%E0%AE%85%E0%AE%A3%E0%AF%8D%E0%AE%AE%E0%AF%88%E0%AE%A4%E0%AF%8D_%E0%AE%A4%E0%AF%8B%E0%AE%B1%E0%AF%8D%E0%AE%B1%E0%AE%AE%E0%AF%8D.jpg |

## Creator

Designed & Developed by **Gaviru Fernando**.

- GitHub: https://github.com/GAVIFDO/LANKA-VAULT
- Email: `imgavirufdo@gmail.com`
- Instagram: https://www.instagram.com/gaviya_fdo/
- WhatsApp: https://wa.me/94719537757
