export const NAV_LINKS = [
  { id: 'overview', label: 'Overview', href: '#overview' },
  { id: 'atlas', label: 'Atlas', href: '#atlas' },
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
    image: '/images/anuradhapura.jpg',
    imageAlt: 'Ruwanwelisaya Stupa in Anuradhapura',
    targetSection: 'chronicles',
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
    image: '/images/masks.jpg',
    imageAlt: 'Traditional carved wooden masks of Ambalangoda',
    targetSection: 'crafts',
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
    image: '/images/kandy-perahera.jpg',
    imageAlt: 'Fire dancers during Kandy Esala Perahera',
    targetSection: 'timeline',
  },
]

export const CHRONICLES = [
  {
    id: 'chr-sigiriya',
    number: '01',
    catalogId: 'LV-CHR-001',
    title: 'Sigiriya Sky Palace',
    subtitle: 'Fortress citadel rising 200m above dry-zone plains',
    era: '477 CE',
    district: 'Matale District',
    coordinates: '7.9570 N, 80.7603 E',
    image: '/images/sigiriya.jpg',
    imageAlt: 'Sigiriya Rock Fortress rising above symmetrical water gardens in Matale District, Sri Lanka',
    motif: 'sigiriya',
    facts: ['477 CE', 'MATALE DISTRICT', '7.9570 N, 80.7603 E', 'UNESCO 1982'],
    historicContext:
      'Commissioned by King Kashyapa I, Sigiriya crowned a sheer granite magma plug with royal terraces, symmetrical water gardens, glazed lime-plaster Mirror Wall verse, and cloud-borne frescoes. Subterranean hydraulic conduits still feed fountains during monsoon rains, pairing monumental defense with refined urban geometry.',
    preservationNotes:
      'Conservation teams monitor pigment micro-flaking on the western cliff frescoes through non-contact multispectral imaging, stabilize ancient brick retaining courses against root intrusion, and regulate peak stairway footfall to protect the Mirror Wall inscriptions from humidity erosion.',
    metricLabel: 'Elevation',
    metricValue: '349 m MSL',
    targetSection: 'chronicles',
  },
  {
    id: 'chr-anuradhapura',
    number: '02',
    catalogId: 'LV-CHR-002',
    title: 'Sacred City of Anuradhapura',
    subtitle: 'Hydraulic civilization of colossal stupas & reservoirs',
    era: '4th Century BCE',
    district: 'Anuradhapura District',
    coordinates: '8.3500 N, 80.3880 E',
    image: '/images/anuradhapura.jpg',
    imageAlt: 'Ruwanwelisaya Stupa and carved elephant wall in Anuradhapura, Sri Lanka',
    motif: 'anuradhapura',
    facts: ['4TH C. BCE', 'HYDRAULIC TANKS', '8.3500 N, 80.3880 E', 'WORLD HERITAGE'],
    historicContext:
      'Sri Lanka’s earliest royal capital endured for more than a millennium as a monastic and engineering metropolis. Vast man-made reservoirs such as Tisa Wewa and Basawakkulama linked with silt traps and bisokotuwa valve pits sustained paddy agriculture alongside brick dagobas rivaling the scale of Giza.',
    preservationNotes:
      'Archaeological surveys map buried monastic compounds via ground-penetrating radar while traditional tank restoration strengthens breached earthen bunds. Lime-mortar conservation preserves the hemispherical domes of Ruwanwelisaya, Jetavanaramaya, and Abhayagiriya using period-accurate clay bricks.',
    metricLabel: 'Span',
    metricValue: '1,300+ Yrs',
    targetSection: 'chronicles',
  },
  {
    id: 'chr-perahera',
    number: '03',
    catalogId: 'LV-CHR-003',
    title: 'Kandy Esala Perahera',
    subtitle: 'Living torchlit pageant honoring the Sacred Tooth Relic',
    era: 'Living Procession',
    district: 'Kandy District',
    coordinates: '7.2936 N, 80.6413 E',
    image: '/images/kandy-perahera.jpg',
    imageAlt: 'Fire dancers spinning luminous flame spirals during the Kandy Esala Perahera in Sri Lanka',
    motif: 'perahera',
    facts: ['LIVING RITUAL', 'VES DANCERS', '7.2936 N, 80.6413 E', 'NILAME ATTIRE'],
    historicContext:
      'Held each lunar month of Esala, the nocturnal procession unites the Sri Dalada Maligawa and four guardian devales across Kandy’s hill streets. Whip-crackers announce blazing coppara torches, Geta Bera drummers lock into complex rhythmic cycles, silver-crowned Ves dancers spin beneath ceremonial Nilame robes, and caparisoned tuskers lead the casket.',
    preservationNotes:
      'Archival safeguarding records endangered drum rhythms, silver headdress smithing techniques, and hand-embroidered Nilame silk tailoring alongside oral lineage trees. Community guilds train younger apprentices year-round so choreography and ritual protocol remain unbroken rather than staged solely as spectacle.',
    metricLabel: 'Procession',
    metricValue: '10 Nights',
    targetSection: 'chronicles',
  },
  {
    id: 'chr-galle',
    number: '04',
    catalogId: 'LV-CHR-004',
    title: 'Galle Dutch Fort',
    subtitle: 'Coral-stone coastal ramparts guarding maritime trade',
    era: '16th–17th Century',
    district: 'Galle District',
    coordinates: '6.0269 N, 80.2170 E',
    image: '/images/galle-fort.jpg',
    imageAlt: 'Galle Dutch Fort Lighthouse framed by coconut palms in Sri Lanka',
    motif: 'galle',
    facts: ['16TH–17TH C.', 'COASTAL RAMPARTS', '6.0269 N, 80.2170 E', 'MARITIME HUB'],
    historicContext:
      'Originally fortified by the Portuguese in 1588 and massively expanded in granite and coral by the Dutch East India Company from 1663, Galle Fort fused European bastion geometry with South Asian monsoon drainage. Its gridded lanes sheltered spice merchants, shipwrights, limestone townhouses, and tidal sewer sluices.',
    preservationNotes:
      'Heritage zoning balances a living residential community inside the walls with strict restoration guidance on lime-plaster roofs, timber colonnades, and original Dutch drainage vaults. Seawall reinforcement monitors salt-spray crystallization along Flag Rock and Utrecht Bastion against rising Indian Ocean swells.',
    metricLabel: 'Footprint',
    metricValue: '52 Hectares',
    targetSection: 'chronicles',
  },
]

export const CRAFT_CATEGORIES = [
  'All',
  'Crafts',
  'Folklore',
  'Performing Arts',
  'Heritage Sites',
]

export const CRAFTS_ARCHIVE = [
  {
    id: 'crf-masks',
    catalogId: 'LV-ARC-101',
    title: 'Ambalangoda Kolam & Sanni Masks',
    subtitle: 'Carved kaduru timber faces of satire & healing',
    category: 'Performing Arts',
    filters: ['Performing Arts', 'Crafts', 'Heritage Sites'],
    district: 'Ambalangoda, Galle',
    coordinates: '06.2355° N, 80.0538° E',
    status: 'Protected',
    image: '/images/masks.jpg',
    imageAlt: 'Traditional carved Kolam and Sanni wooden masks from Ambalangoda, Sri Lanka',
    motif: 'masks',
    era: '18th C. — Living',
    history:
      'Born along Sri Lanka’s southern coast, Ambalangoda’s master carvers shape lightweight kaduru wood into expressive Kolam theater personas and eighteen classical Sanni masks used in night-long Daha Ata Sanniya healing rituals that blend folk comedy, drumming, and psychological catharsis.',
    steps: [
      {
        step: '01',
        title: 'Seasoning Kaduru Timber',
        detail:
          'Soft Vel-Kaduru logs from marshland trees are felled, split, and smoked over low hearth fires for weeks until insect-resistant and featherlight for dancers.',
      },
      {
        step: '02',
        title: 'Chisel & Expression Carving',
        detail:
          'Artisans hollow the interior to fit the performer’s brow before carving flared nostrils, tiered cobra hoods, and bold fangs dictated by ancestral verse proportions.',
      },
      {
        step: '03',
        title: 'Mineral Pigment & Lacquer Seal',
        detail:
          'Natural ochres, charcoal soot, cinnabar reds, and lime whites are layered with fine brushes and sealed under dummala tree resin for luminous firelit sheen.',
      },
    ],
    targetSection: 'crafts',
  },
  {
    id: 'crf-dumbara',
    catalogId: 'LV-ARC-102',
    title: 'Dumbara Rata Weaving',
    subtitle: 'Geometric cotton looms from the Knuckles foothills',
    category: 'Crafts',
    filters: ['Crafts', 'Heritage Sites'],
    district: 'Pathadumbara, Kandy',
    coordinates: '07.3195° N, 80.6922° E',
    status: 'Endangered',
    image: '/images/dumbara.jpg',
    imageAlt: 'Close-up of colorful geometric threads stretched across a traditional Sri Lankan wooden handloom',
    motif: 'dumbara',
    era: '16th C. — Present',
    history:
      'Once reserved for Kandyan royal courts and ceremonial temple hangings, Dumbara Rata textiles are woven exclusively with hand-manipulated wooden pick-up sticks instead of jacquard punch cards, producing crisp stepped motifs of swans, trees, lotus wheels, and guardian lions.',
    steps: [
      {
        step: '01',
        title: 'Hana Fiber & Cotton Dyeing',
        detail:
          'Threads of unbleached cotton or wild agave hana fiber are steeped in decoctions of tree bark, jackwood shavings, and indigo leaves for muted earthy tones.',
      },
      {
        step: '02',
        title: 'Geometric Warp Tensioning',
        detail:
          'Weavers string taut monochrome warps onto a timber pit loom, spacing every thread precisely by eye to lock the symmetry of the finished band.',
      },
      {
        step: '03',
        title: 'Hand-Picked Motif Insertion',
        detail:
          'Using a slender kadiya picking stick, supplementary weft threads are woven across individual warp groups line by line to build relief-like geometric icons.',
      },
    ],
    targetSection: 'crafts',
  },
  {
    id: 'crf-laksha',
    catalogId: 'LV-ARC-103',
    title: 'Kandyan Laksha (Lacquerware)',
    subtitle: 'Fingernail-drawn lac threads gleaming over lathe wood',
    category: 'Crafts',
    filters: ['Crafts'],
    district: 'Hapuvida, Matale',
    coordinates: '07.4675° N, 80.6234° E',
    status: 'Endangered',
    motif: 'laksha',
    era: '14th C. — Present',
    history:
      'Centuries-old workshops in Hapuvida preserve two distinct Kandyan Laksha methods: lathe-turned banding (pattal) and delicate fingernail inlay (niyapotha weda). Crimson, saffron, obsidian black, and emerald resin from the keppetiya lac insect transform ceremonial staffs, bowls, and sesatha fans into jewel-like relics.',
    steps: [
      {
        step: '01',
        title: 'Harvesting & Refining Resin',
        detail:
          'Raw stick-lac collected from rain-tree twigs is washed, warmed over glowing coals, and pounded with natural mineral pigments into pliable glossy ribbons.',
      },
      {
        step: '02',
        title: 'Lathe Bonding & Heat Polish',
        detail:
          'As a seasoned timber vessel spins on a bow lathe, artisans press lac sticks against the surface so friction heat fuses flawless concentric bands.',
      },
      {
        step: '03',
        title: 'Niyapotha Filigree Detailing',
        detail:
          'Heated hair-thin threads of yellow and gold lac are laid directly across warm black bases and nipped cleanly with a sharp thumbnail to draw liyawela vines.',
      },
    ],
    targetSection: 'crafts',
  },
  {
    id: 'crf-beeralu',
    catalogId: 'LV-ARC-104',
    title: 'Beeralu Lace Making',
    subtitle: 'Rhythmic coastal bobbin lace woven by hand',
    category: 'Crafts',
    filters: ['Crafts'],
    district: 'Weligama, Matara',
    coordinates: '05.9750° N, 80.4297° E',
    status: 'Thriving',
    motif: 'beeralu',
    era: '16th C. — Living',
    history:
      'Introduced through early Indian Ocean maritime contact and adapted over generations by women across Weligama and Galle, Beeralu bobbin lace transforms fine cotton thread into airy floral scallops echoing island seashells, jasmine blossoms, and rippling southern tides.',
    steps: [
      {
        step: '01',
        title: 'Pinning the Parchment Grid',
        detail:
          'A pricked paper pattern is mounted across a firm cylindrical kapok pillow while dozens of turned wooden bobbins (beeralu) are wound evenly with cotton thread.',
      },
      {
        step: '02',
        title: 'Crossing & Twisting Bobbins',
        detail:
          'Moving pairs swiftly in rhythmic arcs, makers twist and cross threads around brass guide pins, creating unmistakable soft wooden clinks along coastal verandahs.',
      },
      {
        step: '03',
        title: 'Release & Edge Finishing',
        detail:
          'Once a lace length completes its repeat, pins are shifted forward carefully to preserve open tension before laundering and pressing the delicate trim.',
      },
    ],
    targetSection: 'crafts',
  },
  {
    id: 'crf-brass',
    catalogId: 'LV-ARC-105',
    title: 'Traditional Brass Casting',
    subtitle: 'Lost-wax oil lamps, trays & temple bells',
    category: 'Crafts',
    filters: ['Crafts', 'Heritage Sites'],
    district: 'Pilimatalawa, Kandy',
    coordinates: '07.2662° N, 80.5625° E',
    status: 'Thriving',
    motif: 'brass',
    era: '15th C. — Living',
    history:
      'Along the historic foundry road of Pilimatalawa, metalworking guilds cast Sri Lanka’s iconic hanging oil lamps (pahana), ceremonial trays, temple finials, and bell-metal vessels using lost-wax molding unchanged for half a millennium, pairing tactile weight with engraved lotus scrollwork.',
    steps: [
      {
        step: '01',
        title: 'Beeswax Model Sculpting',
        detail:
          'Artisans hand-roll pure beeswax into roosters, lotus petals, and lamp stems over a clay core before incising fine borders with heated iron styluses.',
      },
      {
        step: '02',
        title: 'Clay Investment & Pour',
        detail:
          'Repeated slips of river clay and rice husk encase the model. Firing melts out the wax, leaving a hollow chamber filled instantly with molten copper-zinc alloy.',
      },
      {
        step: '03',
        title: 'Chiseling & Mirror Burnish',
        detail:
          'After cooling, the clay shell is cracked open, casting sprues are filed flush, and deep chasing chisels sharpen the brass surface to a warm antique luster.',
      },
    ],
    targetSection: 'crafts',
  },
  {
    id: 'crf-mahasona',
    catalogId: 'LV-ARC-106',
    title: 'Mahasona & Yakkha Folklore',
    subtitle: 'Mythic nocturnal guardians & Thovil oral verse',
    category: 'Folklore',
    filters: ['Folklore', 'Performing Arts'],
    district: 'Southern & Sabaragamuwa',
    coordinates: '06.0535° N, 80.2210° E',
    status: 'Protected',
    motif: 'folklore',
    era: 'Ancient Oral Canon',
    history:
      'Rooted in pre-Buddhist island cosmology, Sri Lanka’s Yakkha ballads portray Mahasona—the towering cemetery spirit crowned with a bear’s head—as a figure woven into Mahason Samayama healing ceremonies, warning communities against solitude at dusk while turning fear into shared rhythm and dramatic verse.',
    steps: [
      {
        step: '01',
        title: 'Gathering the Village Arena',
        detail:
          'Woven coconut-leaf arches (vidiya) enclose a lantern-lit courtyard where families gather from sunset until dawn, grounding the ritual in collective presence.',
      },
      {
        step: '02',
        title: 'Invocation & Yak Bera Cycles',
        detail:
          'Low-country drum ensembles escalate through accelerating tala cycles as the edura chants rhythmic kavi poetry narrating Mahasona’s legendary origins and duel with Gotaimbara.',
      },
      {
        step: '03',
        title: 'Symbolic Release at Dawn',
        detail:
          'Before first light, masked dancers enact the spirit’s banishment through fiery resin flashes and comic banter, restoring equilibrium to both patient and audience.',
      },
    ],
    targetSection: 'crafts',
  },
]

export const TIMELINE_ERAS = [
  {
    id: 'ancient',
    index: '01',
    catalogId: 'LV-ERA-001',
    label: 'Ancient Kingdoms',
    span: '377 BCE to 1017 CE',
    shortSpan: '377 BCE – 1017 CE',
    capital: 'Anuradhapura',
    region: 'North Central Province',
    coordinates: '08.3500° N, 80.3880° E',
    monuments: ['Ruwanwelisaya', 'Sigiriya Sky Palace', 'Jetavanaramaya', 'Mihintale'],
    breakthroughs: [
      'Bisokotuwa sluice valve pits revolutionizing monsoon reservoir storage',
      'Towering brick stupas engineered with lime-pozzolana earthquake cushions',
      'Brahmi rock inscriptions and palm-leaf Pali chronicle preservation',
    ],
    summary:
      'Over nearly fourteen centuries, dry-zone sovereigns united hydraulic engineering with monastic scholarship, linking terraced paddy plains to sky-piercing brick dagobas and cliff-top palaces.',
  },
  {
    id: 'polonnaruwa',
    index: '02',
    catalogId: 'LV-ERA-002',
    label: 'Polonnaruwa Golden Age',
    shortSpan: '1017 – 1236 CE',
    span: '1017 to 1236 CE',
    capital: 'Polonnaruwa',
    region: 'North Central Province',
    coordinates: '07.9403° N, 81.0188° E',
    monuments: ['Gal Vihara', 'Parakrama Samudra', 'Vatadage', 'Rankoth Vehera'],
    breakthroughs: [
      'Consolidation of five ancient reservoirs into the 2,400-hectare Parakrama Samudra',
      'Monolithic granite Buddha sculptures carved in serene meditative relief',
      'Sophisticated medieval hospitals with stone medicine troughs and surgical tools',
    ],
    summary:
      'Under King Parakramabahu I and his successors, Polonnaruwa blossomed as a garden capital where bronze casting, circular relic houses, and expansive canal networks achieved unmatched refinement.',
  },
  {
    id: 'kandyan',
    index: '03',
    catalogId: 'LV-ERA-003',
    label: 'Kandyan Kingdom',
    shortSpan: '1469 – 1815 CE',
    span: '1469 to 1815 CE',
    capital: 'Mahanuwara (Kandy)',
    region: 'Central Highlands',
    coordinates: '07.2936° N, 80.6413° E',
    monuments: ['Sri Dalada Maligawa', 'Embekke Devalaya', 'Lankatilaka', 'Royal Palace'],
    breakthroughs: [
      'Intricate timber pillar carving, gilded brasswork, and Dumbara handloom guilds',
      'Codification of Kandyan Ves choreography, Geta Bera drumming, and Nilame dress',
      'Sittara temple murals painted with natural mineral pigments and tree resin',
    ],
    summary:
      'Shielded by misted mountain passes for over three centuries, the last sovereign kingdom nurtured distinct highland architecture, royal craft villages, and the enduring Esala Perahera pageant.',
  },
  {
    id: 'colonial',
    index: '04',
    catalogId: 'LV-ERA-004',
    label: 'Maritime Colonial Era',
    shortSpan: '1505 – 1948 CE',
    span: '1505 to 1948',
    capital: 'Colombo & Galle',
    region: 'Southern & Western Coast',
    coordinates: '06.0269° N, 80.2170° E',
    monuments: ['Galle Dutch Fort', 'Star Fort Matara', 'Nine Arch Bridge', 'National Museum'],
    breakthroughs: [
      'Hybrid coral-stone bastion masonry engineered with tidal sewer drainage vaults',
      'Fusion of coastal Beeralu bobbin lace and carved teak verandah joinery',
      'Island-wide stone viaducts and mountain railways linking estates to seaports',
    ],
    summary:
      'Four centuries of Portuguese, Dutch, and British rule layered European fortifications, maritime law, and tea-country infrastructure atop resilient coastal and highland Sinhala-Tamil traditions.',
  },
  {
    id: 'living',
    index: '05',
    catalogId: 'LV-ERA-005',
    label: 'Living Preservation',
    shortSpan: '1948 – Present',
    span: '1948 to Present',
    capital: 'All Nine Provinces',
    region: 'Island-Wide Archive',
    coordinates: '07.8731° N, 80.7718° E',
    monuments: ['Central Cultural Fund Sites', 'Ambalangoda Mask Quarter', 'Dumbara Village'],
    breakthroughs: [
      'Laser scanning and multispectral imaging protecting fragile Sigiriya frescoes',
      'Community apprenticeship grants reviving endangered Laksha and Dumbara looms',
      'Open-access digital repositories indexing oral verse, drums, and family memories',
    ],
    summary:
      'Post-independence stewardship shifts from static museum glass toward living ecosystems—pairing conservation science with family-led craft guilds and participatory digital archiving.',
  },
]

export const REGION_KEYS = ['North Central', 'Central', 'Southern', 'Sabaragamuwa']

export const REGION_DATA = {
  'North Central': {
    coordinates: '08.1500° N, 80.5500° E',
    terrain: 'Dry-Zone Tank Plains',
    summary:
      'Heartland of Sri Lanka’s hydraulic antiquity, where vast earthen reservoirs mirror colossal stupas, forested monasteries, and carved granite sanctuaries.',
    sites: ['Anuradhapura Sacred City', 'Polonnaruwa Vatadage', 'Mihintale Sanctuary', 'Ritigala Forest Monastery'],
    festivals: ['Poson Poya Pilgrimage', 'Aluth Sahal Mangallaya', 'Duruthu Monastic Chants'],
  },
  Central: {
    coordinates: '07.2936° N, 80.6413° E',
    terrain: 'Knuckles & Hill Country',
    summary:
      'Misted valleys cradling royal Kandyan shrines, Dumbara pit looms, Pilimatalawa brass foundries, and high-elevation tea terraces.',
    sites: ['Sri Dalada Maligawa', 'Sigiriya Sky Palace', 'Embekke Devalaya', 'Dambulla Cave Temple'],
    festivals: ['Kandy Esala Perahera', 'Randoli Procession', 'Aluth Avurudu Hill Games'],
  },
  Southern: {
    coordinates: '06.0535° N, 80.2210° E',
    terrain: 'Coral Coast & Marshlands',
    summary:
      'Spice-port bastions, timber mask-carving towns, coastal Beeralu verandahs, and twilight courtyards echoing low-country Yak Bera drums.',
    sites: ['Galle Dutch Fort', 'Ambalangoda Mask Quarter', 'Star Fort Matara', 'Mulkirigala Rock Temple'],
    festivals: ['Daha Ata Sanniya', 'Kolam Folk Theater', 'Ruhunu Kataragama Esala'],
  },
  Sabaragamuwa: {
    coordinates: '06.6828° N, 80.3992° E',
    terrain: 'Rainforest Peaks & Gem Valleys',
    summary:
      'Home to sacred pilgrim peaks, heirloom gem-cutting lore, ancient cave shelters, and Sabaragamuwa’s sweeping ceremonial dance lineages.',
    sites: ['Sri Pada (Adam’s Peak)', 'Saman Devalaya Ratnapura', 'Batadombalena Cave', 'Kabaragala Forest'],
    festivals: ['Sri Pada Pilgrim Season', 'Ratnapura Saman Devale Perahera', 'Sabaragamuwa Drum Offerings'],
  },
}

export const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    catalog: 'LV-QZ-01',
    topic: 'Monuments',
    question: 'Which royal monarch commissioned the Sigiriya Sky Palace fortress in 477 CE?',
    options: ['King Dutugemunu', 'King Kashyapa I', 'King Parakramabahu I', 'King Vijayabahu I'],
    correctIndex: 1,
    fact: 'King Kashyapa I fortified the 200m granite plug between 477 and 495 CE, integrating symmetrical water gardens, cloud-maiden frescoes, and the glazed Mirror Wall.',
  },
  {
    id: 'q2',
    catalog: 'LV-QZ-02',
    topic: 'Crafts',
    question: 'What lightweight timber is traditionally smoked and carved for Ambalangoda Kolam & Sanni masks?',
    options: ['Jakwood (Kos)', 'Vel-Kaduru', 'Satinwood (Buruta)', 'Ceylon Ebony'],
    correctIndex: 1,
    fact: 'Artisans smoke soft marshland Vel-Kaduru logs over hearth fires so carved masks stay insect-resistant yet featherlight during dawn-to-dusk performances.',
  },
  {
    id: 'q3',
    catalog: 'LV-QZ-03',
    topic: 'Engineering',
    question: 'What ancient Sri Lankan invention regulated water pressure inside massive earthen tank bunds?',
    options: ['Qanat Tunnel', 'Bisokotuwa Valve Pit', 'Archimedes Screw', 'Roman Siphon'],
    correctIndex: 1,
    fact: 'The brick-and-stone bisokotuwa acted like a hydraulic surge chamber, letting kingdoms drain deep reservoirs safely without breaching the dam wall.',
  },
  {
    id: 'q4',
    catalog: 'LV-QZ-04',
    topic: 'Living Crafts',
    question: 'How are intricate stepped motifs inserted during authentic Dumbara Rata weaving?',
    options: ['Jacquard punch cards', 'Hand-manipulated wooden pick-up stick', 'Block wax-resist printing', 'Shuttle embroidery'],
    correctIndex: 1,
    fact: 'Dumbara weavers lift individual warp groups by eye using a slender kadiya picking stick, creating relief-like geometric icons of swans, wheels, and trees.',
  },
  {
    id: 'q5',
    catalog: 'LV-QZ-05',
    topic: 'Festivals',
    question: 'Which historic city hosts the ten-night torchlit Esala Perahera honoring the Sacred Tooth Relic?',
    options: ['Anuradhapura', 'Kandy', 'Galle', 'Ratnapura'],
    correctIndex: 1,
    fact: 'Each lunar month of Esala, Kandy unites the Sri Dalada Maligawa and four guardian devales with Ves dancers, Geta Bera drummers, and blazing coppara torches.',
  },
]

export const MEMORY_CATEGORIES = [
  'All',
  'Family Memory',
  'Folklore',
  'Craft Guild',
  'Festival',
]

export const SEED_MEMORIES = [
  {
    id: 'mem-seed-1',
    name: 'Nadeesha Perera',
    district: 'Kandy',
    category: 'Festival',
    text: 'My grandfather always placed a brass oil lamp on the verandah edge the moment distant Geta Bera drums echoed down from the Esala Perahera route, telling us every beat carried a century of hill-country stories.',
    createdAt: '2026-08-14',
    votes: 18,
    isUser: false,
  },
  {
    id: 'mem-seed-2',
    name: 'Rohan Wijesekera',
    district: 'Galle',
    category: 'Craft Guild',
    text: 'Walking through Weligama in the morning, you could still hear the wooden clink of Beeralu bobbins before seeing the lace pillow—three generations seated side by side under clay-tiled eaves.',
    createdAt: '2026-09-02',
    votes: 14,
    isUser: false,
  },
  {
    id: 'mem-seed-3',
    name: 'Tharushi Fernando',
    district: 'Matale',
    category: 'Family Memory',
    text: 'We climbed Sigiriya before sunrise after the October rains and watched ancient limestone water fountains quietly fill again along the garden pools while mist peeled off the lion paws.',
    createdAt: '2026-10-11',
    votes: 23,
    isUser: false,
  },
  {
    id: 'mem-seed-4',
    name: 'Dinesh Jayawardena',
    district: 'Anuradhapura',
    category: 'Folklore',
    text: 'Old tank caretakers near Tisa Wewa still name the wind directions before monsoon sowing, reciting short Sinhala harvest verses passed down without ever touching paper.',
    createdAt: '2026-11-19',
    votes: 11,
    isUser: false,
  },
]

export const ATLAS_LOCATIONS = [
  {
    id: 'atlas-sigiriya',
    index: '01',
    catalogId: 'LV-MON-001',
    name: 'Sigiriya Sky Palace',
    shortName: 'Sigiriya Sky Palace',
    type: 'Monument',
    era: '477 CE',
    district: 'Matale District',
    coords: [80.7603, 7.957],
    lat: 7.957,
    lng: 80.7603,
    coordLabel: '7.9570° N, 80.7603° E',
    image: '/images/sigiriya.jpg',
    imageAlt: 'Sigiriya Rock Fortress rising above ancient water gardens',
    summary:
      'Fifth-century granite rock citadel crowned with sky terraces, cloud-maiden frescoes, and symmetrical hydraulic gardens.',
    targetType: 'chronicle',
    targetId: 'chr-sigiriya',
  },
  {
    id: 'atlas-anuradhapura',
    index: '02',
    catalogId: 'LV-MON-002',
    name: 'Sacred City of Anuradhapura',
    shortName: 'Anuradhapura',
    type: 'Monument',
    era: '4th C. BCE',
    district: 'Anuradhapura District',
    coords: [80.4037, 8.3114],
    lat: 8.3114,
    lng: 80.4037,
    coordLabel: '8.3114° N, 80.4037° E',
    image: '/images/anuradhapura.jpg',
    imageAlt: 'Ruwanwelisaya Stupa and carved elephant wall in Anuradhapura',
    summary:
      'Sri Lanka’s earliest royal capital uniting colossal brick stupas, monastic courtyards, and ancient tank irrigation networks.',
    targetType: 'chronicle',
    targetId: 'chr-anuradhapura',
  },
  {
    id: 'atlas-kandy',
    index: '03',
    catalogId: 'LV-CHR-003',
    name: 'Kandy Esala Perahera',
    shortName: 'Kandy / Tooth Temple',
    type: 'Festival & Shrine',
    era: 'Living Procession',
    district: 'Kandy District',
    coords: [80.6413, 7.2936],
    lat: 7.2936,
    lng: 80.6413,
    coordLabel: '7.2936° N, 80.6413° E',
    image: '/images/kandy-perahera.jpg',
    imageAlt: 'Fire dancers at the Kandy Esala Perahera in Sri Lanka',
    summary:
      'Sacred highland sanctuary of the Tooth Relic where torchlit nocturnal pageants gather Ves dancers and Geta Bera drummers.',
    targetType: 'chronicle',
    targetId: 'chr-perahera',
  },
  {
    id: 'atlas-galle',
    index: '04',
    catalogId: 'LV-CHR-004',
    name: 'Galle Dutch Fort',
    shortName: 'Galle Dutch Fort',
    type: 'Monument',
    era: '16th–17th C.',
    district: 'Galle District',
    coords: [80.217, 6.0267],
    lat: 6.0267,
    lng: 80.217,
    coordLabel: '6.0267° N, 80.2170° E',
    image: '/images/galle-fort.jpg',
    imageAlt: 'Galle Dutch Fort Lighthouse framed by palms',
    summary:
      'Coral-stone maritime bastions fusing European military geometry with monsoon drainage and living colonial streetscapes.',
    targetType: 'chronicle',
    targetId: 'chr-galle',
  },
  {
    id: 'atlas-masks',
    index: '05',
    catalogId: 'LV-ARC-101',
    name: 'Ambalangoda Mask Guilds',
    shortName: 'Ambalangoda Masks',
    type: 'Living Craft',
    era: '18th C. — Living',
    district: 'Ambalangoda, Galle',
    coords: [80.0538, 6.2355],
    lat: 6.2355,
    lng: 80.0538,
    coordLabel: '6.2355° N, 80.0538° E',
    image: '/images/masks.jpg',
    imageAlt: 'Traditional Ambalangoda Kolam and Sanni wooden masks',
    summary:
      'Southern coastal workshops carving smoked Vel-Kaduru timber into satirical Kolam theater and healing Sanni ritual masks.',
    targetType: 'craft',
    targetId: 'crf-masks',
  },
  {
    id: 'atlas-dumbara',
    index: '06',
    catalogId: 'LV-ARC-102',
    name: 'Dumbara Weaving Villages',
    shortName: 'Dumbara Weaving',
    type: 'Living Craft',
    era: '16th C. — Present',
    district: 'Pathadumbara, Kandy',
    coords: [80.72, 7.31],
    lat: 7.31,
    lng: 80.72,
    coordLabel: '7.3100° N, 80.7200° E',
    image: '/images/dumbara.jpg',
    imageAlt: 'Close-up of colorful geometric threads on a Sri Lankan wooden handloom',
    summary:
      'Foothill loom villages weaving stepped geometric motifs with hand-manipulated wooden pick-up sticks and dyed cotton.',
    targetType: 'craft',
    targetId: 'crf-dumbara',
  },
]

