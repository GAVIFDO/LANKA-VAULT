export const CRAFT_TABS = [
  'All',
  'Crafts',
  'Folklore',
  'Performing Arts',
  'Heritage Sites',
]

export const STATUS_LABELS = {
  Protected: 'PROTECTED',
  Endangered: 'ENDANGERED',
  Thriving: 'LIVING',
}

export const STATUS_DARK = {
  Protected: 'border-[#C9A875]/45 text-[#C9A875]',
  Endangered: 'border-[#A84A2F]/65 text-[#D87556]',
  Thriving: 'border-[#8FAE92]/45 text-[#A9C4AB]',
}

export const STATUS_LIGHT = {
  Protected: 'border-[#9A7B4F]/45 bg-[#9A7B4F]/10 text-[#765C36]',
  Endangered: 'border-[#A84A2F]/45 bg-[#A84A2F]/10 text-[#8F3A22]',
  Thriving: 'border-[#4E6B52]/40 bg-[#4E6B52]/10 text-[#3B543E]',
}

export const CRAFTS = [
  {
    id: 'crf-masks',
    catalogId: 'LV-ARC-101',
    title: 'Ambalangoda Kolam & Sanni Masks',
    subtitle: 'Carved kaduru wood masks for theater and healing',
    category: 'Performing Arts',
    filters: ['Performing Arts', 'Crafts', 'Heritage Sites'],
    district: 'Ambalangoda, Galle',
    coordinates: '06.2355° N, 80.0538° E',
    status: 'Protected',
    image: '/images/masks.jpg',
    imageAlt: 'Traditional carved Kolam and Sanni wooden masks from Ambalangoda, Sri Lanka',
    era: '18th C. to Present',
    history:
      'Carvers along the Ambalangoda coast use soft kaduru wood to make Kolam dance-drama characters and eighteen Sanni masks for the all-night Daha Ata Sanniya healing rite, combining comedy, Yak Bera drumming, and staged dialogue.',
    steps: [
      {
        step: '01',
        title: 'Seasoning Kaduru Wood',
        detail:
          'Marshland Vel-Kaduru logs are cut, split, and smoked over low hearth fires for weeks until light and resistant to insects.',
      },
      {
        step: '02',
        title: 'Hollowing and Carving',
        detail:
          'The inside is scooped out to sit comfortably on the face, then eyes, hoods, teeth, and nostrils are cut to traditional proportions.',
      },
      {
        step: '03',
        title: 'Mineral Paint and Resin',
        detail:
          'Earth ochres, soot, red mineral pigment, and lime white are brushed on in thin coats and sealed with dummala tree resin.',
      },
    ],
    target: 'crafts',
  },
  {
    id: 'crf-dumbara',
    catalogId: 'LV-ARC-102',
    title: 'Dumbara Rata Weaving',
    subtitle: 'Geometric handloom cloth from the Knuckles foothills',
    category: 'Crafts',
    filters: ['Crafts', 'Heritage Sites'],
    district: 'Pathadumbara, Kandy',
    coordinates: '07.3195° N, 80.6922° E',
    status: 'Endangered',
    image: '/images/dumbara.jpg',
    imageAlt: 'Close-up of geometric threads stretched across a traditional Sri Lankan wooden handloom',
    era: '16th C. to Present',
    history:
      'Originally woven for Kandyan royal households and temple hangings, Dumbara Rata cloth is patterned by hand using wooden pick-up sticks rather than punch cards. Common motifs depict swans, lotus wheels, trees, and guardian lions.',
    steps: [
      {
        step: '01',
        title: 'Preparing Hana and Cotton Yarn',
        detail:
          'Unbleached cotton and wild agave (hana) threads are dyed in boiled bark, jackwood shavings, and indigo leaves.',
      },
      {
        step: '02',
        title: 'Warping the Timber Loom',
        detail:
          'Weavers stretch taut warp threads on a pit loom, spacing each strand evenly by hand to keep the border symmetrical.',
      },
      {
        step: '03',
        title: 'Inserting Pattern Wefts',
        detail:
          'A narrow kadiya stick lifts selected warp threads row by row so extra colored weft threads build stepped geometric figures.',
      },
    ],
    target: 'crafts',
  },
  {
    id: 'crf-laksha',
    catalogId: 'LV-ARC-103',
    title: 'Kandyan Laksha (Lacquerware)',
    subtitle: 'Colored lac resin applied by lathe or thumbnail',
    category: 'Crafts',
    filters: ['Crafts'],
    district: 'Hapuvida, Matale',
    coordinates: '07.4675° N, 80.6234° E',
    status: 'Endangered',
    image: '/images/laksha.jpg',
    imageAlt: 'Traditional gold-on-black Kandyan lacquered wooden vessel with lid',
    era: '14th C. to Present',
    history:
      'Workshops in Hapuvida maintain two Kandyan Laksha techniques: bow-lathe banding (pattal) and thumbnail inlay (niyapotha weda). Red, yellow, black, and green resin from the keppetiya lac insect coats wooden staffs, bowls, and ceremonial sesatha fans.',
    steps: [
      {
        step: '01',
        title: 'Refining Stick-Lac',
        detail:
          'Raw lac resin gathered from tree twigs is washed, warmed over charcoal, and mixed with mineral pigments into smooth strips.',
      },
      {
        step: '02',
        title: 'Lathe Coating',
        detail:
          'A turned wooden vessel spins on a bow lathe while lac sticks are pressed against it so friction heat bonds even bands.',
      },
      {
        step: '03',
        title: 'Thumbnail Linework',
        detail:
          'Warm yellow or gold lac threads are laid onto dark bases and nipped cleanly with the thumbnail to form liyawela vine borders.',
      },
    ],
    target: 'crafts',
  },
  {
    id: 'crf-beeralu',
    catalogId: 'LV-ARC-104',
    title: 'Beeralu Lace Making',
    subtitle: 'Coastal cotton bobbin lace worked on kapok pillows',
    category: 'Crafts',
    filters: ['Crafts'],
    district: 'Weligama, Matara',
    coordinates: '05.9750° N, 80.4297° E',
    status: 'Thriving',
    image: '/images/beeralu.jpg',
    imageAlt: 'Close-up of cream handmade bobbin lace arranged over dark cloth',
    era: '16th C. to Present',
    history:
      'Brought through early maritime trade and adapted by lace-making households in Weligama and Galle, Beeralu uses turned wooden bobbins to braid fine cotton thread into floral and scalloped trims.',
    steps: [
      {
        step: '01',
        title: 'Mounting the Pattern',
        detail:
          'A pricked paper guide is pinned onto a firm kapok bolster while wooden bobbins (beeralu) are wound with cotton thread.',
      },
      {
        step: '02',
        title: 'Crossing and Twisting',
        detail:
          'Makers pass pairs of bobbins across brass guide pins in steady sequence, producing the characteristic wooden clatter.',
      },
      {
        step: '03',
        title: 'Releasing the Trim',
        detail:
          'Pins are moved forward as each repeat finishes so the open mesh holds its shape before washing and pressing.',
      },
    ],
    target: 'crafts',
  },
  {
    id: 'crf-brass',
    catalogId: 'LV-ARC-105',
    title: 'Traditional Brass Casting',
    subtitle: 'Lost-wax oil lamps, trays, and temple bells',
    category: 'Crafts',
    filters: ['Crafts', 'Heritage Sites'],
    district: 'Pilimatalawa, Kandy',
    coordinates: '07.2662° N, 80.5625° E',
    status: 'Thriving',
    image: '/images/brass.jpg',
    imageAlt: 'Row of traditional hanging brass oil lamps suspended on chains',
    era: '15th C. to Present',
    history:
      'Foundries along the Pilimatalawa road cast hanging oil lamps (pahana), offering trays, finials, and bells using lost-wax molding. Surface borders are finished by hand with chasing chisels.',
    steps: [
      {
        step: '01',
        title: 'Shaping the Wax Model',
        detail:
          'Beeswax is rolled over a clay core into lamp stems, lotus petals, and bird finials, then lined with heated iron tools.',
      },
      {
        step: '02',
        title: 'Clay Mold and Pour',
        detail:
          'Layers of river clay and rice husk cover the wax. Firing melts the wax out, and molten copper-zinc alloy is poured into the mold.',
      },
      {
        step: '03',
        title: 'Finishing and Chasing',
        detail:
          'Once cooled, the clay shell is broken off, rough edges are filed down, and fine chisels cut sharp lotus and scroll details.',
      },
    ],
    target: 'crafts',
  },
  {
    id: 'crf-mahasona',
    catalogId: 'LV-ARC-106',
    title: 'Mahasona & Yakkha Folklore',
    subtitle: 'Nocturnal healing rituals and spoken verse',
    category: 'Folklore',
    filters: ['Folklore', 'Performing Arts'],
    district: 'Southern & Sabaragamuwa',
    coordinates: '06.0535° N, 80.2210° E',
    status: 'Protected',
    image: '/images/folklore.jpg',
    imageAlt: 'Sri Lankan traditional dancers and drummers performing on a dark stage',
    era: 'Early Oral Tradition',
    history:
      'Pre-Buddhist Yakkha stories describe Mahasona as a tall cemetery spirit with a bear’s head. In the southern Mahason Samayama ceremony, verses, drumming, and masked sketches turn local fears into an overnight community gathering.',
    steps: [
      {
        step: '01',
        title: 'Setting the Courtyard',
        detail:
          'Woven coconut-leaf arches (vidiya) frame an open space where neighbors sit from dusk until morning around oil lamps.',
      },
      {
        step: '02',
        title: 'Drumming and Verse',
        detail:
          'Low-country Yak Bera drummers pick up tempo while the edura chants kavi verses recounting Mahasona’s legend and duel with Gotaimbara.',
      },
      {
        step: '03',
        title: 'Dawn Closing',
        detail:
          'Before sunrise, masked performers close the rite with comic dialogue and short resin-flare bursts.',
      },
    ],
    target: 'crafts',
  },
]
