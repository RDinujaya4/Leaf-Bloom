const img = (id, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const blogPosts = [
  {
    slug: "watering-101",
    title: "Watering 101: How Often Should You Really Water Your Houseplants?",
    excerpt:
      "The single most common way houseplants die isn't neglect — it's overwatering. Here's how to read your plant's actual needs instead of the calendar.",
    image: img("photo-1597868165956-03a6827955b1"),
    date: "2026-05-12",
    author: "Maren Okafor",
    category: "Plant Care",
    readTime: "5 min read",
    content: [
      "It's the question we get more than any other: how often should I water my plant? The honest answer is that there's no universal schedule — the right frequency depends on the plant, the pot, the light, and the season.",
      "Instead of watering on a fixed calendar, check the soil. Push a finger about two inches into the potting mix. For most tropical foliage plants, if it's dry at that depth, it's time to water. For succulents and snake plants, let the soil dry out completely between waterings.",
      "Pots without drainage holes are one of the biggest causes of root rot — always make sure excess water has somewhere to go. When in doubt, underwatering is far easier to recover from than overwatering.",
      "Finally, remember that plants drink less in winter when growth slows down. Adjust your rhythm with the seasons, not against them.",
    ],
  },
  {
    slug: "repotting-without-stress",
    title: "How to Repot Your Plant Without the Stress",
    excerpt:
      "Roots poking out the drainage holes? Growth stalled? It might be time to size up. Here's our step-by-step approach to repotting confidently.",
    image: img("photo-1642952273588-ed6fa28870ac"),
    date: "2026-04-28",
    author: "Theo Marsh",
    category: "Plant Care",
    readTime: "6 min read",
    content: [
      "Repotting can feel intimidating, but most plants only need it every 12–18 months. Signs it's time include roots circling the surface, water running straight through the pot, or growth that's noticeably slowed.",
      "Choose a new pot only 2 inches larger in diameter than the current one — sizing up too much can hold excess moisture and stress the roots. Always make sure it has drainage.",
      "Gently loosen the root ball, teasing apart any tightly circled roots. Set the plant at the same depth it was growing before, backfill with fresh, well-draining potting mix, and water thoroughly.",
      "Expect a short adjustment period after repotting — a little droopiness is normal. Keep the plant out of direct sun for a week while it settles into its new home.",
    ],
  },
  {
    slug: "styling-your-space-with-plants",
    title: "Styling Your Space with Plants: A Room-by-Room Guide",
    excerpt:
      "From statement floor plants in the living room to humidity-lovers in the bathroom, here's how to match the right plant to the right room.",
    image: img("photo-1604762524889-3e2fcc145683"),
    date: "2026-04-10",
    author: "Ines Calloway",
    category: "Styling",
    readTime: "7 min read",
    content: [
      "Living rooms benefit from a mix of scale — a tall Fiddle Leaf Fig or Bird of Paradise anchors a corner, while trailing Pothos softens a bookshelf.",
      "Bathrooms are naturally humid, making them ideal for ferns and Calathea, as long as there's at least some indirect natural light.",
      "Bedrooms suit low-maintenance, low-light plants like Snake Plant or ZZ Plant that won't demand attention on your nightstand.",
      "Kitchens with bright windowsills are perfect for Aloe Vera and other sun-loving succulents that double as functional, fragrant additions.",
    ],
  },
  {
    slug: "pet-friendly-plants",
    title: "10 Pet-Friendly Plants That Are Safe for Cats and Dogs",
    excerpt:
      "Sharing your home with curious pets doesn't mean giving up on greenery. These non-toxic houseplants are safe choices for paws and noses alike.",
    image: img("photo-1567225557594-88d73e55f2cb"),
    date: "2026-03-22",
    author: "Maren Okafor",
    category: "Pet-Friendly",
    readTime: "4 min read",
    content: [
      "Many popular houseplants — Monstera, Pothos, and Peace Lily among them — are mildly to moderately toxic if chewed by pets. The good news is there are plenty of beautiful, completely pet-safe alternatives.",
      "Spider Plant, Boston Fern, Calathea, and Chinese Money Plant are all non-toxic to cats and dogs according to the ASPCA, making them safe picks for homes with curious animals.",
      "That said, even non-toxic plants can cause mild stomach upset if pets overindulge, so it's still worth placing plants somewhere they're not constantly nibbled.",
      "When shopping with us, look for the paw icon on the product page — every plant is labeled clearly for pet-friendliness.",
    ],
  },
  {
    slug: "inside-our-greenhouse",
    title: "Inside Our Greenhouse: Where Your Plants Come From",
    excerpt:
      "A look behind the scenes at how we source, grow, and hand-check every plant before it ships — and why sustainability guides every decision.",
    image: img("photo-1508857650881-64475119d798"),
    date: "2026-02-15",
    author: "Ines Calloway",
    category: "Our Story",
    readTime: "5 min read",
    content: [
      "Every plant that leaves our shop starts in one of the small, family-run greenhouses we partner with across the region — growers we've worked with for years and visit in person each season.",
      "We prioritize peat-free potting mixes, recyclable nursery pots, and compostable packaging materials, because a plant shop that cares about nature should act like it.",
      "Before anything ships, each plant is hand-inspected for pests, root health, and leaf condition. If it doesn't meet our standard, it doesn't go out the door.",
      "It's slower than mass-producing at scale — but it's the only way we know how to do this well.",
    ],
  },
  {
    slug: "understanding-light",
    title: "Understanding Light: A Beginner's Guide to Plant Placement",
    excerpt:
      "\"Bright indirect light\" is the most common — and most confusing — phrase in plant care. Here's how to actually read the light in your home.",
    image: img("photo-1566204773863-cf63e6d4ab88"),
    date: "2026-01-30",
    author: "Theo Marsh",
    category: "Plant Care",
    readTime: "6 min read",
    content: [
      "Light is the single biggest factor in whether a houseplant thrives — more important than watering schedule or fertilizer. Start by observing a room at different times of day before choosing a spot.",
      "Bright indirect light means a room with a large window where the sun itself doesn't fall directly on the leaves — often a few feet back from a south- or west-facing window.",
      "Low light doesn't mean no light — it means no direct window access, but still enough to read a book by during the day. Snake Plant and ZZ Plant thrive here.",
      "If leaves are stretching toward the window or growth has stalled, it's a sign to move your plant closer to a light source. Scorched, bleached patches usually mean too much direct sun.",
    ],
  },
];

export function getPostBySlug(slug) {
  return blogPosts.find((p) => p.slug === slug);
}
