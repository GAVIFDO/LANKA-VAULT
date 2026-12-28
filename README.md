# LANKA VAULT

**Keeping Lanka's stories alive for the next generation.**

LANKA VAULT is an interactive digital archive dedicated to documenting Sri Lanka's monuments, guild craft lineages, oral traditions, and historical eras. Designed as an architectural museum monograph, it pairs warm limestone ivory, pale sand, and deep volcanic basalt surfaces with editorial serif typography, archival metadata, and local persistence.

## Visual System

- **Limestone & Basalt Palette**: `#F5F0E6` ivory canvas, `#ECE4D4` secondary sand surface, and `#1D1A16` volcanic basalt contrast chapters framed by crisp `1px solid #D8CEBD` architectural rules.
- **Typography**: `Cormorant Garamond` (regular & italic) for display headings and wordmark, `Inter` for body copy, and `JetBrains Mono` for catalog IDs, years, and GPS coordinates.
- **Color Accents**: `#231F1A` primary ink, `#6B6255` muted stone captions, `#A84A2F` Sigiriya clay terracotta accent, and `#9A7B4F` antique temple brass metadata.

## Features

- **Editorial Header & Progress**: Single-row museum navbar with minimal geometric arch mark, spaced uppercase navigation with animated terracotta underline (`layoutId="nav-active-underline"`), persistent Saved counter, Contribute button, and a `1.5px` solid terracotta reading line.
- **Architectural Hero**: Asymmetrical two-column exhibition hero featuring Cormorant Garamond serif headline, sharp rectangular CTAs, tall scroll-parallax Sigiriya gallery plate with offset `1px` frame, and bottom 3-column architectural stats strip.
- **Editorial Marquee & Exhibition Pillars**: Quiet sand-toned index band above three flat, sharp-edged exhibition cards separated by `1px` vertical dividers with real Wikimedia Commons thumbnails and bookmarking.
- **Sticky Stacking Heritage Chronicles**: Volcanic basalt contrast chapter presenting four scroll-linked archival plates (Sigiriya Sky Palace, Sacred City of Anuradhapura, Kandy Esala Perahera, Galle Dutch Fort) with Historic Context / Preservation Notes underline toggles and persistent bookmarks.
- **Living Crafts & Folklore Archive**: Category-filterable six-entry limestone grid (Ambalangoda Kolam & Sanni Masks, Dumbara Rata Weaving, Kandyan Laksha, Beeralu Lace Making, Traditional Brass Casting, Mahasona & Yakkha Folklore) with a `createPortal` Story Reader Modal showing provenance, three-stage process, and preservation status.
- **Interactive Heritage Timeline & Region Filter**: Five clickable eras from `377 BCE` to the present with animated monuments, breakthroughs, and coordinates cards, paired with a four-region atlas filter (`North Central`, `Central`, `Southern`, `Sabaragamuwa`).
- **Archive Reading Check**: Compact five-question knowledge check featuring progress bar, score tracking, instant archival facts, rank classification, and replay.
- **Community Memory Wall**: Local-storage-backed oral archive supporting category underline filters, upvotes, user submission and deletion, and direct access to the Saved Collection drawer.
- **Basalt Footer & Contact**: Sharp-edged contact links for WhatsApp, Gmail compose with one-click copy feedback, and Instagram, alongside quick archive links and smooth Back to Top navigation.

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
  images/
    sigiriya.jpg
    anuradhapura.jpg
    kandy-perahera.jpg
    galle-fort.jpg
    masks.jpg
    dumbara.jpg
src/
  App.jsx
  index.css
  main.jsx
  data/
    crafts.js
    memories.js
    nav.js
    quiz.js
    sites.js
    timeline.js
  hooks/
    useSaved.js
    useScrollSpy.js
    useStorage.js
  components/
    ChroniclesSection.jsx
    CraftsSection.jsx
    Footer.jsx
    HeritageMap.jsx
    HeritageMotifs.jsx
    Hero.jsx
    MemoryWall.jsx
    Navbar.jsx
    PillarsSection.jsx
    QuizCard.jsx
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
