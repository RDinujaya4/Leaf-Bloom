const img = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const CATEGORIES = [
  "Tropical",
  "Succulent",
  "Flowering",
  "Trailing",
  "Fern",
  "Low-Light",
  "Compact",
];

export const LIGHT_LEVELS = ["Low Light", "Medium Light", "Bright Light"];

export const PLANT_SIZES = ["Small", "Medium", "Large"];

export const products = [
  {
    id: "monstera-deliciosa",
    slug: "monstera-deliciosa",
    name: "Monstera Deliciosa",
    tagline: "The iconic Swiss cheese plant",
    category: "Tropical",
    light: "Medium Light",
    price: 48,
    petFriendly: false,
    bestseller: true,
    stock: 24,
    plantSize: "Large",
    images: [
      img("photo-1503149779833-1de50ebe5f8a"),
      img("photo-1525498128493-380d1990a112"),
    ],
    sizes: [
      { id: "small", label: '6" pot', priceModifier: 0 },
      { id: "medium", label: '8" pot', priceModifier: 22 },
      { id: "large", label: '10" pot', priceModifier: 58 },
    ],
    description:
      "With its dramatic split leaves, the Monstera Deliciosa is the plant world's favorite showpiece. Native to the tropical forests of Central America, it climbs and unfurls dramatically as it matures, bringing an instant jungle feel to any room.",
    care: {
      light: "Bright, indirect light. Tolerates medium light but grows slower.",
      water: "Water when the top 2 inches of soil are dry, roughly every 7–10 days.",
      humidity: "Enjoys higher humidity but adapts well to normal home conditions.",
      temperature: "65–85°F (18–29°C). Keep away from cold drafts.",
    },
  },
  {
    id: "snake-plant",
    slug: "snake-plant",
    name: "Snake Plant",
    tagline: "Sansevieria trifasciata",
    category: "Low-Light",
    light: "Low Light",
    price: 32,
    petFriendly: false,
    bestseller: true,
    stock: 40,
    plantSize: "Medium",
    images: [
      img("photo-1593482892290-f54927ae1bb6"),
      img("photo-1687552212914-03a30c82053c", 1200),
    ],
    sizes: [
      { id: "small", label: '4" pot', priceModifier: 0 },
      { id: "medium", label: '6" pot', priceModifier: 16 },
      { id: "large", label: '10" pot', priceModifier: 45 },
    ],
    description:
      "Nearly indestructible and strikingly architectural, the Snake Plant is the perfect choice for beginners or forgetful waterers. Its stiff, upright leaves purify indoor air and thrive in almost any light condition.",
    care: {
      light: "Adapts to low, medium, or bright indirect light.",
      water: "Very drought tolerant — water every 2–3 weeks, letting soil dry fully.",
      humidity: "Average home humidity is fine; no misting needed.",
      temperature: "60–85°F (15–29°C).",
    },
  },
  {
    id: "golden-pothos",
    slug: "golden-pothos",
    name: "Golden Pothos",
    tagline: "Epipremnum aureum",
    category: "Trailing",
    light: "Low Light",
    price: 24,
    petFriendly: false,
    bestseller: true,
    stock: 35,
    plantSize: "Small",
    images: [
      img("photo-1747156198758-e12dfd4fe7ee"),
      img("photo-1696457848618-876c47b30cfd"),
    ],
    sizes: [
      { id: "small", label: '4" pot', priceModifier: 0 },
      { id: "medium", label: '6" hanging basket', priceModifier: 18 },
    ],
    description:
      "A trailing classic beloved for its marbled, heart-shaped leaves and forgiving nature. Golden Pothos looks beautiful cascading from a shelf, hanging basket, or trained up a moss pole.",
    care: {
      light: "Tolerates low light; variegation is brightest in medium indirect light.",
      water: "Water when the top inch of soil is dry, about every 7–9 days.",
      humidity: "Average home humidity works well.",
      temperature: "65–80°F (18–27°C).",
    },
  },
  {
    id: "fiddle-leaf-fig",
    slug: "fiddle-leaf-fig",
    name: "Fiddle Leaf Fig",
    tagline: "Ficus lyrata",
    category: "Tropical",
    light: "Bright Light",
    price: 89,
    petFriendly: false,
    bestseller: true,
    stock: 6,
    plantSize: "Large",
    images: [
      img("photo-1545239705-1564e58b9e4a"),
      img("photo-1643819131797-46919f3009f7"),
    ],
    sizes: [
      { id: "medium", label: '10" pot, 3ft tall', priceModifier: 0 },
      { id: "large", label: '14" pot, 5ft tall', priceModifier: 85 },
    ],
    description:
      "The runway model of houseplants — large, glossy, violin-shaped leaves make the Fiddle Leaf Fig an interior design favorite. It rewards bright light and consistency with dramatic, statement-making growth.",
    care: {
      light: "Bright, indirect light; a few hours of gentle direct sun is ideal.",
      water: "Water when the top 2 inches of soil are dry. Dislikes being moved.",
      humidity: "Prefers moderate to high humidity.",
      temperature: "65–75°F (18–24°C), away from drafts and vents.",
    },
  },
  {
    id: "assorted-succulents",
    slug: "assorted-succulents",
    name: "Assorted Succulents (Set of 3)",
    tagline: "A curated trio, hand-picked each time",
    category: "Succulent",
    light: "Bright Light",
    price: 22,
    petFriendly: true,
    bestseller: true,
    stock: 50,
    plantSize: "Small",
    images: [
      img("photo-1446071103084-c257b5f70672"),
      img("photo-1483794344563-d27a8d18014e"),
    ],
    sizes: [
      { id: "small", label: '2.5" pots (set of 3)', priceModifier: 0 },
      { id: "medium", label: '4" pots (set of 3)', priceModifier: 20 },
    ],
    description:
      "A hand-picked trio of easy-care succulents in complementary shapes and colors — perfect for sunny windowsills, desks, or as a low-maintenance starter collection. Exact varieties may vary by season.",
    care: {
      light: "Bright light; several hours of direct sun preferred.",
      water: "Soak-and-dry method — water thoroughly, then let soil dry completely, every 2–3 weeks.",
      humidity: "Low humidity preferred; avoid damp, stagnant air.",
      temperature: "65–80°F (18–27°C).",
    },
  },
  {
    id: "peace-lily",
    slug: "peace-lily",
    name: "Peace Lily",
    tagline: "Spathiphyllum wallisii",
    category: "Flowering",
    light: "Low Light",
    price: 34,
    petFriendly: false,
    bestseller: false,
    stock: 28,
    plantSize: "Medium",
    images: [
      img("photo-1593691509543-c55fb32d8de5"),
      img("photo-1616694547693-b0f829a6cf30"),
    ],
    sizes: [
      { id: "small", label: '6" pot', priceModifier: 0 },
      { id: "medium", label: '8" pot', priceModifier: 20 },
    ],
    description:
      "Elegant white blooms rise above deep green, glossy foliage. The Peace Lily is a top-rated air purifier and a dramatic communicator — its leaves droop visibly when thirsty, then perk back up within hours of watering.",
    care: {
      light: "Low to medium indirect light; avoid direct sun which scorches leaves.",
      water: "Keep soil lightly moist; water when leaves just begin to droop.",
      humidity: "Enjoys higher humidity; mist occasionally.",
      temperature: "65–80°F (18–27°C).",
    },
  },
  {
    id: "zz-plant",
    slug: "zz-plant",
    name: "ZZ Plant",
    tagline: "Zamioculcas zamiifolia",
    category: "Low-Light",
    light: "Low Light",
    price: 36,
    petFriendly: false,
    bestseller: false,
    stock: 30,
    plantSize: "Medium",
    images: [
      img("photo-1501004318641-b39e6451bec6"),
      img("photo-1536882240095-0379873feb4e"),
    ],
    sizes: [
      { id: "small", label: '6" pot', priceModifier: 0 },
      { id: "medium", label: '8" pot', priceModifier: 24 },
    ],
    description:
      "Glossy, waxy leaflets on upright stems make the ZZ Plant look almost artificial — yet it's one of the toughest, most drought-tolerant plants around, thriving on neglect in low-light offices and homes alike.",
    care: {
      light: "Tolerates deep shade to bright indirect light.",
      water: "Water every 2–3 weeks, allowing soil to dry out completely between.",
      humidity: "Not fussy; average home humidity is fine.",
      temperature: "65–85°F (18–29°C).",
    },
  },
  {
    id: "spider-plant",
    slug: "spider-plant",
    name: "Spider Plant",
    tagline: "Chlorophytum comosum",
    category: "Trailing",
    light: "Medium Light",
    price: 20,
    petFriendly: true,
    bestseller: false,
    stock: 45,
    plantSize: "Small",
    images: [
      img("photo-1608161779298-f42256d2c58d"),
      img("photo-1647631703145-01e8bf7cd149"),
    ],
    sizes: [
      { id: "small", label: '4" pot', priceModifier: 0 },
      { id: "medium", label: '6" hanging basket', priceModifier: 14 },
    ],
    description:
      "A cheerful, arching classic that sends out long stems tipped with baby 'spiderettes'. Fast-growing and completely pet-safe, it's an ideal choice for shelves and hanging planters.",
    care: {
      light: "Bright, indirect light; tolerates some direct morning sun.",
      water: "Keep soil evenly moist; water when the top inch feels dry.",
      humidity: "Average home humidity; browning tips often mean low humidity.",
      temperature: "60–80°F (15–27°C).",
    },
  },
  {
    id: "rubber-plant",
    slug: "rubber-plant",
    name: "Rubber Plant",
    tagline: "Ficus elastica",
    category: "Tropical",
    light: "Bright Light",
    price: 44,
    petFriendly: false,
    bestseller: false,
    stock: 18,
    plantSize: "Large",
    images: [
      img("photo-1591656884447-8562e2373a66"),
      img("photo-1628983875370-ac382386dd5e"),
    ],
    sizes: [
      { id: "small", label: '6" pot', priceModifier: 0 },
      { id: "medium", label: '8" pot', priceModifier: 26 },
      { id: "large", label: '10" pot', priceModifier: 62 },
    ],
    description:
      "Bold, burgundy-tinged leaves with a glossy shine make the Rubber Plant an architectural standout. It grows quickly into a small tree, and wiping down its broad leaves keeps them looking polished.",
    care: {
      light: "Bright, indirect light for best leaf color; tolerates medium light.",
      water: "Water when the top 2 inches of soil are dry.",
      humidity: "Average to high humidity.",
      temperature: "60–80°F (15–27°C).",
    },
  },
  {
    id: "aloe-vera",
    slug: "aloe-vera",
    name: "Aloe Vera",
    tagline: "The healing houseplant",
    category: "Succulent",
    light: "Bright Light",
    price: 18,
    petFriendly: false,
    bestseller: false,
    stock: 38,
    plantSize: "Small",
    images: [
      img("photo-1684913127590-54e08d09a34b"),
      img("photo-1636687987347-06b9b7f60d68"),
    ],
    sizes: [
      { id: "small", label: '4" pot', priceModifier: 0 },
      { id: "medium", label: '6" pot', priceModifier: 14 },
    ],
    description:
      "A hardy, sun-loving succulent prized for the soothing gel inside its thick leaves. Aloe Vera is nearly maintenance-free and makes a striking addition to a bright kitchen windowsill.",
    care: {
      light: "Bright light; a few hours of direct sun daily is ideal.",
      water: "Water deeply, then let soil dry completely, every 2–3 weeks.",
      humidity: "Low humidity preferred.",
      temperature: "60–80°F (15–27°C).",
    },
  },
  {
    id: "philodendron-heartleaf",
    slug: "philodendron-heartleaf",
    name: "Philodendron Heartleaf",
    tagline: "Philodendron hederaceum",
    category: "Trailing",
    light: "Low Light",
    price: 22,
    petFriendly: false,
    bestseller: false,
    stock: 33,
    plantSize: "Small",
    images: [
      img("photo-1508013861974-9f6347163ebe"),
      img("photo-1605449670493-ca1d812d0488"),
    ],
    sizes: [
      { id: "small", label: '4" pot', priceModifier: 0 },
      { id: "medium", label: '6" hanging basket', priceModifier: 16 },
    ],
    description:
      "Glossy, heart-shaped leaves trail gracefully from this effortless classic. One of the most forgiving houseplants around, it's happy climbing a trellis or spilling from a high shelf.",
    care: {
      light: "Low to bright indirect light; very adaptable.",
      water: "Water when the top inch of soil is dry.",
      humidity: "Average home humidity is fine.",
      temperature: "65–80°F (18–27°C).",
    },
  },
  {
    id: "boston-fern",
    slug: "boston-fern",
    name: "Boston Fern",
    tagline: "Nephrolepis exaltata",
    category: "Fern",
    light: "Medium Light",
    price: 26,
    petFriendly: true,
    bestseller: false,
    stock: 22,
    plantSize: "Medium",
    images: [
      img("photo-1497877164981-9c2afdf31e9e"),
      img("photo-1704869727879-25ed3c235e7d"),
    ],
    sizes: [
      { id: "small", label: '6" pot', priceModifier: 0 },
      { id: "medium", label: '8" hanging basket', priceModifier: 20 },
    ],
    description:
      "Feathery, arching fronds bring lush, textural greenery to bathrooms and shaded corners. The Boston Fern loves humidity and rewards regular misting with vigorous, cascading growth.",
    care: {
      light: "Medium indirect light; avoid direct sun which scorches fronds.",
      water: "Keep soil consistently moist; never let it fully dry out.",
      humidity: "Loves high humidity — ideal for bathrooms and kitchens.",
      temperature: "65–75°F (18–24°C).",
    },
  },
  {
    id: "calathea-orbifolia",
    slug: "calathea-orbifolia",
    name: "Calathea Orbifolia",
    tagline: "The prayer plant",
    category: "Tropical",
    light: "Low Light",
    price: 42,
    petFriendly: true,
    bestseller: false,
    stock: 14,
    plantSize: "Medium",
    images: [
      img("photo-1714507767656-2fb307e1b03d"),
      img("photo-1597306200021-f8e16b12fb45"),
    ],
    sizes: [
      { id: "small", label: '6" pot', priceModifier: 0 },
      { id: "medium", label: '8" pot', priceModifier: 24 },
    ],
    description:
      "Broad, silver-striped leaves fold up gently at night like hands in prayer. Calathea Orbifolia is a showstopping, pet-safe centerpiece for bright, humid corners of the home.",
    care: {
      light: "Medium, indirect light; too much sun fades the striping.",
      water: "Keep soil evenly moist with filtered or distilled water.",
      humidity: "High humidity essential — pair with a humidifier or pebble tray.",
      temperature: "65–80°F (18–27°C).",
    },
  },
  {
    id: "string-of-pearls",
    slug: "string-of-pearls",
    name: "String of Pearls",
    tagline: "Senecio rowleyanus",
    category: "Succulent",
    light: "Bright Light",
    price: 24,
    petFriendly: false,
    bestseller: false,
    stock: 20,
    plantSize: "Small",
    images: [
      img("photo-1648070024741-43f8fa965966"),
      img("photo-1648070024548-b0ccc1e6fc1e"),
    ],
    sizes: [
      { id: "small", label: '4" hanging pot', priceModifier: 0 },
    ],
    description:
      "Delicate strands of bead-like leaves cascade dramatically over the edge of any hanging planter. A quirky, sculptural succulent that's a favorite for sunny shelves.",
    care: {
      light: "Bright light with some direct sun.",
      water: "Let soil dry completely between waterings; very drought tolerant.",
      humidity: "Low humidity preferred.",
      temperature: "65–80°F (18–27°C).",
    },
  },
  {
    id: "bird-of-paradise",
    slug: "bird-of-paradise",
    name: "Bird of Paradise",
    tagline: "Strelitzia nicolai",
    category: "Tropical",
    light: "Bright Light",
    price: 95,
    petFriendly: false,
    bestseller: false,
    stock: 0,
    plantSize: "Large",
    images: [
      img("photo-1585598116402-c686b02ba581"),
      img("photo-1555803741-1ac759ac2f53"),
    ],
    sizes: [
      { id: "medium", label: '10" pot, 4ft tall', priceModifier: 0 },
      { id: "large", label: '14" pot, 6ft tall', priceModifier: 110 },
    ],
    description:
      "Paddle-shaped leaves on tall, elegant stems evoke a private tropical resort. Bird of Paradise is a bold statement plant that thrives in bright rooms with plenty of space to spread out.",
    care: {
      light: "Bright light; tolerates direct sun once acclimated.",
      water: "Water when the top 2 inches of soil are dry.",
      humidity: "Moderate to high humidity preferred.",
      temperature: "65–85°F (18–29°C).",
    },
  },
  {
    id: "chinese-money-plant",
    slug: "chinese-money-plant",
    name: "Chinese Money Plant",
    tagline: "Pilea peperomioides",
    category: "Compact",
    light: "Medium Light",
    price: 26,
    petFriendly: true,
    bestseller: false,
    stock: 27,
    plantSize: "Small",
    images: [
      img("photo-1714674119508-6676b71d3bf7"),
      img("photo-1654973005151-ccc66cda5b08"),
    ],
    sizes: [
      { id: "small", label: '4" pot', priceModifier: 0 },
      { id: "medium", label: '6" pot', priceModifier: 16 },
    ],
    description:
      "Coin-shaped leaves on slender stems give this whimsical, pet-friendly favorite its nickname — the 'pass-it-on plant' — thanks to how easily it produces shareable baby offshoots.",
    care: {
      light: "Bright, indirect light; rotate weekly for even, upright growth.",
      water: "Water when the top inch of soil is dry.",
      humidity: "Average home humidity is fine.",
      temperature: "60–80°F (15–27°C).",
    },
  },
];

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug);
}

export function getPriceRange() {
  const prices = products.map((p) => p.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}
