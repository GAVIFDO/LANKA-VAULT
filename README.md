# LANKA VAULT

Digital archive of Sri Lankan heritage.

LANKA VAULT documents Sri Lankan historic monuments, traditional crafts, folklore, annual festivals, historical eras, Sinhala cultural terms, and short community memories. It runs as a client-side React application and persists bookmarks, upvotes, submitted memories, and explorer progress in browser `localStorage`.

## Theme Alignment

- Surfaces: limestone ivory (`#F5F0E6`), warm sand (`#ECE4D4`), and volcanic basalt (`#1D1A16`) divided by `1px` stone rules (`#D8CEBD`, `#C9BBA4`).
- Text and accents: espresso ink (`#231F1A`), muted stone (`#6B6255`), terracotta (`#A84A2F`), antique brass (`#9A7B4F`, `#C9A875`), and darkened brass text (`#7C6037`) for small labels on light surfaces.
- Typography: `Cormorant Garamond` for display headings, `Inter` for body prose, `JetBrains Mono` for catalog numbers, dates, and coordinates, and `Noto Serif Sinhala` for Sinhala script.
- Layout: sharp rectangular plates, locked image aspect ratios (`4:5` hero, `16:10` chronicles and timeline, `4:3` crafts, `16:9` map placard), subtle scroll reveals, visible keyboard focus rings, and an ink-friendly black-on-white `@media print` sheet for craft entries.

## Features

- Navigation bar with reading progress line, section active underline, archive search button (`Ctrl+K`, `Cmd+K`, or `/`), `Saved (N)` drawer trigger, `Contribute` modal, and a bordered mobile dropdown menu.
- Archive catalog search modal filtering across all 21 Chronicles, Crafts, Folklore, 3D Atlas, and Timeline entries with `ArrowUp`/`ArrowDown`/`Enter`/`Escape` navigation, quick terms, empty state messaging, and direct section/modal/map routing.
- Asymmetrical hero displaying the Sigiriya Rock Fortress plate with scroll parallax, summary counts, and links to Chronicles and Timeline.
- Three-column archive pillars indexing historic monuments, traditional crafts, and folklore and festivals.
- Interactive 3D satellite terrain map (`maplibre-gl`) built with Esri World Imagery, Esri Reference Boundaries and Places, and AWS Terrarium DEM elevation tiles, featuring six location pins, `flyTo` transitions, 3D tilt toggle, auto orbit, reset view, and preview cards linking to chronicles, craft modals, and Google Maps.
- Four alternating heritage chronicle chapters (Sigiriya, Anuradhapura, Kandy Esala Perahera, Galle Dutch Fort) with `Historic Context` and `Preservation Notes` tabs, draggable archival vs. present-day comparison sliders on Sigiriya and Galle Fort, bookmarking, and Web Speech API audio narration.
- Filterable six-entry crafts and folklore gallery on a dark basalt band with a split-layout Story Reader Modal showing provenance, three-step traditional process, preservation status, audio guide narration, `Previous Plate`/`Next Plate` navigation (plus arrow keys), and a `Print Entry` button.
- Bilingual cultural glossary presenting eight Sinhala terms in `Noto Serif Sinhala` alongside transliterations, phonetic guides, concise English definitions, and pronunciation audio triggers.
- Five-era timeline (377 BCE to present) with era plates, coordinates card, and four-province site and festival index.
- Five-question heritage reading check with instant factual notes, score tally, and replay control.
- Community memory ledger with local submission, category filter tabs, upvotes, delete for user-added entries, and bookmarking.
- Saved Collection and Explorer Passport drawer switching between bookmarked plates and an exploration tracker with a `12`-plate brass progress bar, four rectangular collector stamps (`Stone Chronicler`, `Craft Archivist`, `Island Cartographer`, `Heritage Scholar`), and a `Reset Progress` control.
- Optional Firebase Auth and Cloud Firestore backend (`vaultProfiles` and `memories` collections) supporting email/password sign up, sign in, Google sign in, password reset emails, synced saved plates and Explorer Passport, live memory publishing/upvoting/deletion, and a `CURATOR` stamp badge for `imgavirufdo@gmail.com`, falling back cleanly to `localStorage` when `VITE_FIREBASE_*` keys are unset.
- Footer with WhatsApp, Gmail compose with copy-to-clipboard button, Instagram, quick anchor links, and Back to Top control.

## Tech Stack

- React 19 (`react`, `react-dom`)
- Vite 8 (`vite`, `@vitejs/plugin-react`)
- Tailwind CSS v4 (`tailwindcss`, `@tailwindcss/vite`)
- Framer Motion (`framer-motion`)
- MapLibre GL (`maplibre-gl`)
- Firebase (`firebase`)
- Lucide React (`lucide-react`)
- Oxlint (`oxlint`)

## File Guide

```text
index.html
package.json
vite.config.js
public/
  favicon.svg
  images/
    anuradhapura.jpg
    beeralu.jpg
    brass.jpg
    dumbara.jpg
    folklore.jpg
    galle-fort.jpg
    kandy-perahera.jpg
    laksha.jpg
    masks.jpg
    polonnaruwa.jpg
    sigiriya.jpg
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
  lib/
    firebase.js
  hooks/
    useAudioGuide.js
    useAuth.js
    useMemories.js
    useOverlay.js
    useScrollSpy.js
    useStorage.js
    useVaultProfile.js
  components/
    AuthModal.jsx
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

## Local Setup & Deployment

```bash
npm install
npm run dev
```

Scripts:

```bash
npm run lint
npm run build
npm run preview
```

Production builds output static files to `dist/` and deploy directly on Vercel with Vite auto-detection. To enable Firebase Auth and Cloud Firestore sync, add these environment variables in a local `.env` file (ignored by Git) or in Vercel project settings:

```text
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
```

## Image Credits

All photographs in `public/images/` come from Wikimedia Commons under open licenses:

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
