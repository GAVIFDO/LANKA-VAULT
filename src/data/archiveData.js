export const NAV_LINKS = [
  { id: 'overview', label: 'Overview', href: '#overview' },
  { id: 'chronicles', label: 'Chronicles', href: '#chronicles' },
  { id: 'crafts', label: 'Crafts', href: '#crafts' },
  { id: 'timeline', label: 'Timeline', href: '#timeline' },
  { id: 'archive', label: 'Archive', href: '#archive' },
]

export const ORBIT_PILLS = [
  {
    id: 'monuments',
    index: '01',
    label: 'MONUMENTS',
    side: 'left',
    slot: 'top',
    href: '#chronicles',
    accent: 'ember',
  },
  {
    id: 'crafts',
    index: '02',
    label: 'CRAFTS',
    side: 'left',
    slot: 'bottom',
    href: '#crafts',
    accent: 'brass',
  },
  {
    id: 'folklore',
    index: '03',
    label: 'FOLKLORE',
    side: 'right',
    slot: 'top',
    href: '#archive',
    accent: 'brass',
  },
  {
    id: 'festivals',
    index: '04',
    label: 'FESTIVALS',
    side: 'right',
    slot: 'bottom',
    href: '#timeline',
    accent: 'ember',
  },
]

export const DOCK_LINKS = [
  {
    id: 'chronicles',
    label: 'Chronicles',
    href: '#chronicles',
    meta: '01',
  },
  {
    id: 'crafts',
    label: 'Living Crafts',
    href: '#crafts',
    meta: '02',
  },
  {
    id: 'timeline',
    label: 'Interactive Timeline',
    href: '#timeline',
    meta: '03',
  },
]

export const MARQUEE_TEXT =
  'SIGIRIYA · ANURADHAPURA · KANDY PERAHERA · AMBALANGODA MASKS · DUMBARA WEAVING · GALLE FORT · '

export const ARCHIVE_PILLARS = [
  {
    id: 'chronicles',
    catalogId: 'LV-MON-001',
    era: '477 CE — 1663 CE',
    coordinates: '07.9570° N, 80.7603° E',
    title: 'Historic Monuments',
    subtitle: 'Stone citadels, stupas & coastal bastions',
    description:
      'High-resolution architectural dossiers cataloging rock fortresses, hydraulic kingdoms, terraced monasteries, and coral-stone fortifications carved across nine provinces.',
    tags: ['Sigiriya', 'Anuradhapura', 'Galle Fort'],
    recordCount: '142 Records',
    icon: 'landmark',
  },
  {
    id: 'crafts',
    catalogId: 'LV-CRF-002',
    era: '15th C. — PRESENT',
    coordinates: '06.2355° N, 80.0538° E',
    title: 'Traditional Crafts',
    subtitle: 'Guild lineages, looms & timber carving',
    description:
      'Material studies preserving natural pigment formulas, handloom motifs, brass casting methods, and ceremonial mask-carving workshops passed through island families.',
    tags: ['Ambalangoda Masks', 'Dumbara Weaving', 'Lacquerwork'],
    recordCount: '96 Records',
    icon: 'sparkles',
  },
  {
    id: 'timeline',
    catalogId: 'LV-FLK-003',
    era: '300 BCE — LIVING',
    coordinates: '07.2936° N, 80.6413° E',
    title: 'Folklore & Festivals',
    subtitle: 'Processions, ritual drums & oral verse',
    description:
      'Chronological soundscapes and field notes tracing Esala Perahera pageantry, Kolam dance drama, healing chants, and seasonal harvest legends spoken in Sinhala and Tamil.',
    tags: ['Kandy Perahera', 'Kolam Rituals', 'Folk Verse'],
    recordCount: '118 Records',
    icon: 'flame',
  },
]
