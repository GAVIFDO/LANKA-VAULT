# LANKA VAULT

Preserving Sri Lanka's built and living heritage.

LANKA VAULT is a web archive covering Sri Lankan monuments, traditional crafts, historical eras, festivals, and short community notes. It runs as a client-side React application with browser `localStorage` persistence for bookmarks, upvotes, and submitted memories.

## Design System

- Surfaces: limestone ivory (`#F5F0E6`), pale sand (`#ECE4D4`), and volcanic basalt (`#1D1A16`) separated by `1px` stone rules (`#D8CEBD`).
- Text and accents: espresso ink (`#231F1A`), muted stone (`#6B6255`), terracotta (`#A84A2F`), and antique brass (`#9A7B4F`, `#C9A875`).
- Typography: `Cormorant Garamond` for display headings, `Inter` for body text, and `JetBrains Mono` for catalog numbers, dates, and GPS coordinates.
- Layout: sharp rectangular frames and hairline dividers with minimal hover and scroll transitions.

## Features

- Navigation bar with reading progress line, section active underline, archive catalog search (`Ctrl+K`, `Cmd+K`, or `/`), `Saved (N)` counter, and `Contribute` modal.
- Asymmetrical hero with a Sigiriya Rock Fortress plate, scroll parallax, and summary counts.
- Three-column archive pillars linking to monuments, crafts, and festivals.
- Interactive 3D satellite terrain map (`maplibre-gl`) using Esri World Imagery, Esri Reference Boundaries and Places, and AWS Terrarium DEM elevation tiles with six location pins, `flyTo` transitions, tilt toggle, auto orbit, reset view, and preview cards linking to chronicles, craft modals, and Google Maps.
- Four alternating heritage chronicle spreads (Sigiriya, Anuradhapura, Kandy Esala Perahera, Galle Dutch Fort) with Historic Context and Preservation Notes tabs, archival vs. present-day comparison sliders on Sigiriya and Galle Fort, and a Web Speech API audio guide.
- Filterable six-entry crafts and folklore gallery on a dark basalt band with a split-layout reading modal showing provenance, three-step process, preservation status, audio guide narration, previous/next plate navigation, and a print-ready placard layout.
- Bilingual cultural glossary pairing eight Sinhala script terms (`Noto Serif Sinhala`) with phonetic pronunciation, short gallery notes, and Web Speech API listening triggers.
- Five-era timeline (377 BCE to present) with coordinates card and four-region site and festival index.
- Five-question heritage reading check with instant factual notes, score tally, and replay.
- Community memory ledger with local submission, category filter tabs, upvotes, delete for user-added entries, and bookmarking synced to the Saved Collection / Explorer Passport drawer (progress bar and four collector stamps stored in `localStorage`).
- Footer with WhatsApp, Gmail compose with copy-to-clipboard button, Instagram, quick anchor links, and Back to Top control.

## Tech Stack

- React 19 (`react`, `react-dom`)
- Vite 8 (`vite`, `@vitejs/plugin-react`)
- Tailwind CSS v4 (`tailwindcss`, `@tailwindcss/vite`)
- Framer Motion (`framer-motion`)
- MapLibre GL (`maplibre-gl`)
- Lucide React (`lucide-react`)
- Oxlint (`oxlint`)

## Folder Structure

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
    laksha.jpg
    beeralu.jpg
    brass.jpg
    folklore.jpg
    polonnaruwa.jpg
src/
  App.jsx
  index.css
  main.jsx
  data/
    crafts.js
    glossary.js
    mapStyle.js
    memories.js
    nav.js
    quiz.js
    sites.js
    timeline.js
  hooks/
    useAudioGuide.js
    useOverlay.js
    usePassport.js
    useSaved.js
    useScrollSpy.js
    useStorage.js
  components/
    ChroniclesSection.jsx
    CraftsSection.jsx
    Footer.jsx
    GlossaryStrip.jsx
    HeritageMap.jsx
    Hero.jsx
    MemoryWall.jsx
    Navbar.jsx
    PillarsSection.jsx
    QuizCard.jsx
    SearchModal.jsx
    TimelineSection.jsx
    VaultModals.jsx
```

## Local Setup

```bash
npm install
npm run dev
```

Available scripts:

```bash
npm run lint
npm run build
npm run preview
```

## Image Credits

All photographs in `public/images/` were downloaded from Wikimedia Commons under open licenses:

| Local File | Wikimedia Commons Title | Author | License | Source URL |
| --- | --- | --- | --- | --- |
| `sigiriya.jpg` | `File:Sigiriya (141688197).jpeg` | Wrobell | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Sigiriya_(141688197).jpeg |
| `anuradhapura.jpg` | `File:SL Anuradhapura asv2020-01 img11 Ruwanwelisaya Stupa.jpg` | A.Savin | FAL (Free Art License) | https://commons.wikimedia.org/wiki/File:SL_Anuradhapura_asv2020-01_img11_Ruwanwelisaya_Stupa.jpg |
| `kandy-perahera.jpg` | `File:Fire spirals was captured at Kandy Esala Perahera in Sri Lanka.jpg` | Sachin Kaveesha Fernando | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Fire_spirals_was_captured_at_Kandy_Esala_Perahera_in_Sri_Lanka.jpg |
| `galle-fort.jpg` | `File:SL Galle Fort asv2020-01 img24.jpg` | A.Savin | FAL (Free Art License) | https://commons.wikimedia.org/wiki/File:SL_Galle_Fort_asv2020-01_img24.jpg |
| `masks.jpg` | `File:Ambalangoda-mask1(js).jpg` | Jerzy Strzelecki | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Ambalangoda-mask1(js).jpg |
| `dumbara.jpg` | `File:நெசவு செய்யப்படும் துணியின் வடிவமைக்கக் காட்டும் அண்மைத் தோற்றம்.jpg` | SL Trades and Crafts Documentation Project (`Noolaham_TamilWiki`) | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:%E0%AE%A8%E0%AF%86%E0%AE%9A%E0%AE%B5%E0%AF%81_%E0%AE%9A%E0%AF%86%E0%AE%AF%E0%AF%8D%E0%AE%AF%E0%AE%AA%E0%AF%8D%E0%AE%AA%E0%AE%9F%E0%AF%81%E0%AE%AE%E0%AF%8D_%E0%AE%A4%E0%AF%81%E0%AE%A3%E0%AE%BF%E0%AE%AF%E0%AE%BF%E0%AE%A9%E0%AF%8D_%E0%AE%B5%E0%AE%9F%E0%AE%BF%E0%AE%B5%E0%AE%AE%E0%AF%88%E0%AE%95%E0%AF%8D%E0%AE%95%E0%AE%95%E0%AF%8D_%E0%AE%95%E0%AE%BE%E0%AE%9F%E0%AF%8D%E0%AE%9F%E0%AF%81%E0%AE%AE%E0%AF%8D_%E0%AE%85%E0%AE%A3%E0%AF%8D%E0%AE%AE%E0%AF%88%E0%AE%A4%E0%AF%8D_%E0%AE%A4%E0%AF%8B%E0%AE%B1%E0%AF%8D%E0%AE%B1%E0%AE%AE%E0%AF%8D.jpg |
| `laksha.jpg` | `File:Laksha - ලාක්ෂා - Lacquerware.jpg` | Chandan.S | CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Laksha_-_%E0%B6%BD%E0%B7%8F%E0%B6%9A%E0%B7%8A%E0%B7%82%E0%B7%8F_-_Lacquerware.jpg |
| `beeralu.jpg` | `File:BLW Bobbin lace - detail.jpg` | Pawel Ficinski | CC BY 2.0 uk | https://commons.wikimedia.org/wiki/File:BLW_Bobbin_lace_-_detail.jpg |
| `brass.jpg` | `File:Hanging Lamps 1.JPG` | Tanuja R Y | CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Hanging_Lamps_1.JPG |
| `folklore.jpg` | `File:Dance-SriLanka3(js).jpg` | Jerzy Strzelecki | CC BY 3.0 | https://commons.wikimedia.org/wiki/File:Dance-SriLanka3(js).jpg |
| `polonnaruwa.jpg` | `File:Polonnaruwa Vatadage.jpg` | Simon Frost | CC BY-SA 2.0 | https://commons.wikimedia.org/wiki/File:Polonnaruwa_Vatadage.jpg |

## Creator

Designed and developed by Gaviru Fernando.

- GitHub: https://github.com/GAVIFDO/LANKA-VAULT
- Email: `imgavirufdo@gmail.com`
- Instagram: https://www.instagram.com/gaviya_fdo/
- WhatsApp: https://wa.me/94719537757
