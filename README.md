# LANKA VAULT

## AI Usage Disclosure

AI tools were used during development for generating documentation files (this README and the accompanying User Manual PDF), brainstorming structure and features, drafting and refining content and paragraph ideas, and assisting with code implementation and review. No AI-generated photography is used in this project: all 11 heritage photographs in `public/images/` are open-licensed photographs downloaded from Wikimedia Commons and credited in the Image Credits section below. The favicon (`public/favicon.svg`) and navbar arch mark are minimal geometric SVG line graphics.

## Overview

- Project Name: LANKA VAULT (Digital Archive of Sri Lankan Cultural Heritage)
- Live Site: https://lanka-vault.vercel.app/
- GitHub Repository: https://github.com/GAVIFDO/LANKA-VAULT

LANKA VAULT addresses the theme "Digital Preservation of Cultural Heritage" by gathering Sri Lankan historic monuments, traditional crafts, folklore, annual festivals, regional timelines, and bilingual terminology into a single structured web archive. Instead of presenting static entries, it pairs factual records and open-licensed photography with interactive reading, mapping, audio, search, and community contribution tools so younger readers and researchers can explore built and living traditions together.

## Features

- **3D Satellite Terrain Heritage Map**: Built with MapLibre GL JS using Esri World Imagery, Esri Reference Boundaries and Places, and AWS Terrarium DEM elevation tiles. Includes six pinned heritage sites, animated `flyTo` camera transitions, 3D tilt toggle, auto orbit, reset view, preview cards linking straight to chronicles, craft modals, or Google Maps, and a dismissible desktop/touch navigation hints bar.
- **Heritage Chronicles with Archival Comparison Slider**: Four alternating editorial spreads (Sigiriya Sky Palace, Sacred City of Anuradhapura, Kandy Esala Perahera, and Galle Dutch Fort) featuring `Historic Context` and `Preservation Notes` tabs, bookmarking, and draggable mouse/touch/keyboard comparison sliders on Sigiriya and Galle Fort contrasting a monochrome archival plate against the present-day photograph.
- **Living Crafts & Folklore Gallery with Printable Story Modal**: Filterable six-entry gallery on a contrasting dark basalt section. Selecting any plate opens a split-layout Story Reader Modal displaying district coordinates, history, a three-step traditional making process, preservation status, `Previous Plate`/`Next Plate` navigation (plus arrow keys), and a `Print Entry` button backed by `@media print` CSS for ink-friendly black-on-white museum placards.
- **Built-in Museum Audio Guide**: Uses the browser's Web Speech API (`speechSynthesis`) with no external audio files or API keys. Provides `Listen`, `Pause`/`Resume`, and `Stop` controls with subtle animated terracotta indicator bars across Chronicle chapters, Craft Story Reader Modals, and Cultural Glossary cards.
- **Archive Search (`Ctrl+K` / `Cmd+K` / `/`)**: Keyboard-accessible search modal filtering live across all 21 Chronicles, Crafts, Folklore, 3D Map sites, and Timeline eras by title, district, era, category, material, or keyword, with `ArrowUp`/`ArrowDown`/`Enter`/`Escape` navigation and direct jump routing.
- **Bilingual Sinhala / English Cultural Glossary**: Warm-sand index band displaying eight authentic Sri Lankan cultural terms in `Noto Serif Sinhala` script alongside transliterations, phonetic guides, concise definitions, and English audio pronunciation triggers.
- **Archival Timeline & Regional Index**: Interactive five-era ledger spanning 377 BCE to the present with era plates, coordinates, cultural highlights, and a four-province index of preserved sites and festivals.
- **Heritage Quiz**: Five-question reading check with instant factual notes, progress indicator, score tally, classification, and replay control.
- **Explorer Passport Stamps**: Tracked inside the Saved Collection drawer with a two-tab switcher (`Saved Plates` and `Explorer Passport`), a 12-plate brass progress bar, four rectangular collector stamps (`Stone Chronicler`, `Craft Archivist`, `Island Cartographer`, `Heritage Scholar`), and a `Reset Progress` option.
- **Firebase Auth & Cloud Firestore Memory Wall**: Supports Email/Password sign up, sign in, Google sign in, password reset emails, cloud-synced bookmarks and Explorer Passport (`vaultProfiles` collection), and a live Community Memory Wall (`memories` collection) with real-time upvoting, deletion for authors/curator, and a `CURATOR` stamp badge for `imgavirufdo@gmail.com`. Falls back gracefully to browser `localStorage` when `VITE_FIREBASE_*` keys are unset.
- **Design & Accessibility**: Warm limestone ivory (`#F5F0E6`), sand (`#ECE4D4`), volcanic basalt (`#1D1A16`), terracotta (`#A84A2F`), and antique brass (`#9A7B4F`, `#7C6037`) palette using `Cormorant Garamond`, `Inter`, `JetBrains Mono`, and `Noto Serif Sinhala`. Includes `Escape` closing and body scroll lock on all modals/drawers, visible `:focus-visible` outlines, lazy async image decoding below the fold, and responsive layouts across `390px` mobile and `1440px` desktop.

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS v4
- Framer Motion
- MapLibre GL JS
- Lucide React
- Firebase Authentication & Cloud Firestore
- Oxlint

## Project File Guide

```text
.gitignore                         Excludes node_modules, dist, .env, .env.*, and local files from Git
.oxlintrc.json                     Oxlint rules configuration
index.html                         HTML entry point, Google Fonts links, SEO/OpenGraph metadata, and title
package.json                       Project metadata, dependencies, and npm scripts
package-lock.json                  Locked npm dependency tree
vite.config.js                     Vite, React, Tailwind plugin, and manual chunk splitting setup
public/
  favicon.svg                      Minimal geometric double-arch SVG site favicon
  images/
    anuradhapura.jpg               Ruwanwelisaya Stupa photograph (Wikimedia Commons)
    beeralu.jpg                    Bobbin lace detail photograph (Wikimedia Commons)
    brass.jpg                      Hanging brass oil lamps photograph (Wikimedia Commons)
    dumbara.jpg                    Traditional handloom weaving photograph (Wikimedia Commons)
    folklore.jpg                   Traditional Sri Lankan dancers and drummers photo (Wikimedia Commons)
    galle-fort.jpg                 Galle Dutch Fort Lighthouse photograph (Wikimedia Commons)
    kandy-perahera.jpg             Kandy Esala Perahera fire dancers photograph (Wikimedia Commons)
    laksha.jpg                     Kandyan lacquered vessel photograph (Wikimedia Commons)
    masks.jpg                      Ambalangoda Kolam and Sanni masks photograph (Wikimedia Commons)
    polonnaruwa.jpg                Polonnaruwa Vatadage photograph (Wikimedia Commons)
    sigiriya.jpg                   Sigiriya Rock Fortress photograph (Wikimedia Commons)
src/
  main.jsx                         Mounts the React root and loads global styles
  index.css                        Design tokens, semantic classes, MapLibre overrides, audio bar and print CSS
  App.jsx                          Top-level layout, shared state, keyboard shortcuts, and section/modal wiring
  lib/
    firebase.js                    Conditional Firebase App, Auth, GoogleAuthProvider, and Firestore initialization
  data/
    crafts.js                      Six crafts and folklore entries, filter tabs, and status styles
    glossary.js                    Eight bilingual Sinhala/English terms with phonetic guides and definitions
    mapStyle.js                    MapLibre GL raster satellite, reference overlay, and AWS Terrarium DEM style
    memories.js                    Filter categories and default seed memories for offline/empty state
    nav.js                         Navbar links, footer links, hero stats, pillars, marquee text, and contact URLs
    quiz.js                        Five-question heritage quiz data and score rank helper
    sites.js                       Chronicle chapter records, 3D map coordinates, and coordinate formatter
    timeline.js                    Five historical eras (377 BCE to present) and four-province regional index
  hooks/
    useAudioGuide.js               Reusable Web Speech API narration hook with pause/resume/stop and cleanup
    useAuth.js                     Firebase Auth state, email/password, Google popup, password reset, and sign-out
    useMemories.js                 Firestore realtime memories listener with CRUD, upvoting, and local fallback
    useOverlay.js                  Shared Escape-key dismissal and ref-counted body scroll lock for overlays
    useScrollSpy.js                Tracks active viewport section and performs smooth anchor scrolling
    useStorage.js                  Validated JSON read/write wrapper around browser localStorage
    useVaultProfile.js             Unified saved plates and Explorer Passport state synced to Firestore/localStorage
  components/
    AuthModal.jsx                  Monograph sign in, sign up, Google login, reset password, and account modal
    ChroniclesSection.jsx          Alternating heritage chapters, context/preservation tabs, slider, and audio guide
    CraftsSection.jsx              Filterable basalt gallery grid and printable Story Reader Modal with plate paging
    Footer.jsx                     Basalt footer with WhatsApp, Gmail compose + copy, Instagram, links, and Back to Top
    GlossaryStrip.jsx              Warm-sand bilingual Sinhala/English glossary grid with pronunciation audio buttons
    HeritageMap.jsx                Interactive 3D terrain atlas with pins, flyTo camera, placard, and control hints
    Hero.jsx                       Asymmetrical editorial hero with parallax Sigiriya plate and archive counts
    MemoryWall.jsx                 Community guestbook with filtering, publishing, upvoting, deletion, and CURATOR badge
    Navbar.jsx                     Header with scroll line, active link underline, search, saved, auth, and mobile menu
    PillarsSection.jsx             Quiet horizontal index ticker and three-column curatorial pillars grid
    QuizCard.jsx                   Printed-card heritage quiz with progress bar, historical facts, and replay
    SearchModal.jsx                Keyboard-navigable Ctrl+K archive search modal across all sections
    TimelineSection.jsx            Horizontal/vertical five-era timeline panel and provincial index tabs
    VaultModals.jsx                Saved Collection / Explorer Passport drawer and Contribute Record modal
```

## Image Credits

All 11 photographs in `public/images/` were downloaded from Wikimedia Commons under open licenses:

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

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. (Optional) Create a `.env` file in the project root with your Firebase project values to enable cloud authentication and Firestore sync. If omitted, the application runs automatically using browser `localStorage`:

```text
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

3. Start the development server:

```bash
npm run dev
```

4. Run the linter and create a production build:

```bash
npm run lint
npm run build
```

5. Preview the production bundle locally:

```bash
npm run preview
```

## Creator

Designed & Developed by Gaviru Fernando (Grade 13, Ananda College).

- GitHub: https://github.com/GAVIFDO/LANKA-VAULT
- Email: `imgavirufdo@gmail.com`
- Instagram: https://www.instagram.com/gaviya_fdo/
- WhatsApp: https://wa.me/94719537757
