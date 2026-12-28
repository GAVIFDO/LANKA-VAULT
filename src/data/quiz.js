export const QUIZ = [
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

export function getRank(score, total) {
  if (score === total) return 'Vault Keeper'
  if (score >= total - 1) return 'Senior Archivist'
  if (score >= 3) return 'Field Scholar'
  return 'Curious Pilgrim'
}
