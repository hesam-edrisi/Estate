// Every string, price, listing and photo the site shows lives in this file.
// Swap PHOTOS for real listing photography (any URL or a file in public/images)
// and every page picks it up.

export const SITE = {
  name: 'Hesam Edrisi',
  role: 'Estate Agent',
  tagline: 'Independent estate agent for considered homes in Talesh; by the forest, the old bazaar and the shore.',
  phone: '+989358023011',
  phoneHref: 'tel:+989358023011',
  email: 'hesamedrisi1995@gmail.com',
  office: ['Talesh, Gilan', 'Tularud', 'Navab Safavi Street'],
  hours: [
    ['Saturday – Wednesday', '9:00 – 18:00'],
    ['Thursday', '9:00 – 13:00'],
    ['Friday', 'Closed'],
  ] as [string, string][],
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/talesh.garden' },
    { label: 'WhatsApp', href: 'https://wa.me/989358023011' },
    { label: 'Telegram', href: 'https://t.me/HesamEdrisi' },
  ],
  licence: 'Member of the Gilan Real Estate Brokers Guild · Client money supervised by the Estate Agents Union',
}

export const NAV_LEFT = [
  { label: 'Homes', to: '/homes' },
  { label: 'About', to: '/about' },
  { label: 'Blog', to: '/blog' },
]
export const NAV_RIGHT = { label: 'Contact', to: '/contact' }

// ---------------------------------------------------------------------------
// Photography. The illustrated interiors (SVG) and the repo photos are
// placeholders: replace `src` with real photos of each home.
export const PHOTOS = {
  dining: { src: `${import.meta.env.BASE_URL}images/interior-dining.jpg`, alt: 'Open-plan dining room with a glass table, boucle chairs and a crystal chandelier' },
  diningWarm: { src: `${import.meta.env.BASE_URL}images/interior-dining-warm.jpg`, alt: 'Dining room in warm afternoon light' },
  living: { src: `${import.meta.env.BASE_URL}images/interior-living.jpg`, alt: 'Bright living room with a long cream sofa and oak floor' },
  livingDusk: { src: `${import.meta.env.BASE_URL}images/interior-living-dusk.jpg`, alt: 'Living room at dusk with lamps lit' },
  kitchen: { src: `${import.meta.env.BASE_URL}images/interior-kitchen.jpg`, alt: 'Kitchen with an ink-blue island and three pendant lights' },
  bedroom: { src: `${import.meta.env.BASE_URL}images/interior-bedroom.jpg`, alt: 'Calm main bedroom with a low oak bed and paired lamps' },
  townhouse: { src: `${import.meta.env.BASE_URL}images/exterior-townhouse.jpg`, alt: 'Red-brick house with a blue front door' },
  villa: { src: `${import.meta.env.BASE_URL}images/exterior-villa.jpg`, alt: 'Painted detached house set behind a lawn' },
  facadeDusk: { src: `${import.meta.env.BASE_URL}images/exterior-dusk.jpg`, alt: 'Brick house front in evening light' },
  hall: { src: `${import.meta.env.BASE_URL}images/halcyon.jpg`, alt: 'Curved limestone reception with soft daylight' },
  nook: { src: `${import.meta.env.BASE_URL}images/lookbook.jpg`, alt: 'Reading corner with an oak bench, linen throw and lamp' },
  table: { src: `${import.meta.env.BASE_URL}images/hero.jpg`, alt: 'Stoneware jug and cups on a linen-covered table' },
  lamp: { src: `${import.meta.env.BASE_URL}images/lamp.jpg`, alt: 'Linen lamp shade on a brass base' },
  throw: { src: `${import.meta.env.BASE_URL}images/throw.jpg`, alt: 'Folded wool throw' },
  vase: { src: `${import.meta.env.BASE_URL}images/vase.jpg`, alt: 'Terracotta vase against a plaster wall' },
  candle: { src: `${import.meta.env.BASE_URL}images/candle.jpg`, alt: 'Amber glass candle' },
  carafe: { src: `${import.meta.env.BASE_URL}images/carafe.jpg`, alt: 'Cream ceramic carafe' },
  mugs: { src: `${import.meta.env.BASE_URL}images/mugs.jpg`, alt: 'Two speckled stoneware mugs' },
  portrait: { src: `${import.meta.env.BASE_URL}images/portrait.jpg`, alt: 'Hesam Edrisi in the office on Navab Safavi Street' },
} as const
export type PhotoKey = keyof typeof PHOTOS

/** Slides of the slow Ken Burns crossfade behind the home-page hero. */
export const HERO_SLIDES: PhotoKey[] = ['hall', 'dining', 'nook', 'living']

// ---------------------------------------------------------------------------
// Listings

export const AREAS = ['Tularud', 'Old Bazaar', 'Riverbank', 'Shahr Park', 'Kuhsar'] as const
export type Area = (typeof AREAS)[number]

export type PlanKind = 'flat' | 'house' | 'cottage'

export type Listing = {
  slug: string
  address: string
  area: Area
  postcode: string
  price: number
  status: 'For sale' | 'Under offer' | 'New'
  type: 'Apartment' | 'Penthouse' | 'Townhouse' | 'Villa' | 'Cottage'
  beds: number
  baths: number
  receptions: number
  sqm: number
  tenure: 'Single-page deed' | 'Booklet deed' | 'Pre-sale contract'
  permit: 'Has completion certificate' | 'In progress'
  listed: string
  photos: PhotoKey[]
  summary: string
  description: string[]
  features: string[]
  plan: PlanKind
  /** Position on the illustrated area map, 0–100 on each axis. */
  map: { x: number; y: number }
  featured?: boolean
}

export const LISTINGS: Listing[] = [
  {
    slug: 'no-14-golshan-street',
    address: 'No. 14, Golshan Street',
    area: 'Tularud',
    postcode: '43741-12345',
    price: 12800,
    status: 'New',
    type: 'Townhouse',
    beds: 3,
    baths: 2,
    receptions: 2,
    sqm: 152,
    tenure: 'Single-page deed',
    permit: 'Has completion certificate',
    listed: '2026-11-02',
    photos: ['dining', 'living', 'kitchen', 'bedroom', 'townhouse', 'nook'],
    summary: 'A light-filled Talesh home two streets from the shore, with an open dining room under timber beams.',
    description: [
      'Number 14 sits on the quiet, tree-lined end of Golshan Street, a short walk from the beach and the coastal road. Behind the brick front is a house that has been opened up with real care: the ground floor runs front to back as one room, with oak beams, wide boards and full-height glazing to the garden.',
      'The kitchen is built around a deep island in ink-blue lacquer, with a larder, a boot room and a cloakroom off the hall. Upstairs, the main bedroom spans the width of the house with a dressing area and a shower room; two further bedrooms share a family bathroom with a cast-iron bath.',
      'Outside, a walled garden faces south-west and catches the evening sun. Residents’ parking is available on the street.',
    ],
    features: ['Open-plan dining under oak beams', 'South-west walled garden', 'Main bedroom with dressing area', 'Two minutes to the shore', 'Ready to transfer'],
    plan: 'house',
    map: { x: 64, y: 58 },
    featured: true,
  },
  {
    slug: 'the-silk-loft',
    address: 'The Silk Loft, Niloofar Complex',
    area: 'Tularud',
    postcode: '43741-23456',
    price: 7400,
    status: 'For sale',
    type: 'Apartment',
    beds: 2,
    baths: 2,
    receptions: 1,
    sqm: 100,
    tenure: 'Booklet deed',
    permit: 'Has completion certificate',
    listed: '2026-10-21',
    photos: ['hall', 'living', 'kitchen', 'bedroom'],
    summary: 'A converted silk workshop with vaulted ceilings and a balcony over the courtyard.',
    description: [
      'The Silk Loft occupies the top floor of a restored Gilan silk workshop on Niloofar Street. Original timber columns and a vaulted timber ceiling frame a single long living space with a balcony over the courtyard.',
      'Both bedrooms have their own bathrooms, and a secure bike store and allocated parking space sit in the courtyard below.',
    ],
    features: ['Vaulted timber ceilings', 'Balcony over the courtyard', 'Two en-suite bedrooms', 'Allocated parking'],
    plan: 'flat',
    map: { x: 72, y: 66 },
  },
  {
    slug: 'no-7-bazaar-lane',
    address: 'No. 7, Bazaar Lane',
    area: 'Old Bazaar',
    postcode: '43741-34567',
    price: 4800,
    status: 'For sale',
    type: 'Cottage',
    beds: 2,
    baths: 1,
    receptions: 1,
    sqm: 76,
    tenure: 'Single-page deed',
    permit: 'Has completion certificate',
    listed: '2026-10-30',
    photos: ['nook', 'livingDusk', 'table', 'bedroom'],
    summary: 'A whitewashed village cottage with a wood burner and a courtyard garden.',
    description: [
      'Tucked behind the Old Bazaar on one of the quarter’s prettiest lanes, No. 7 Bazaar Lane is a two-bedroom cottage with thick walls, deep window seats and a wood burner in the sitting room.',
      'The kitchen opens to a sheltered courtyard planted with fig and pomegranate. The bazaar, the bakery and the town square are all within five minutes on foot.',
    ],
    features: ['Wood burner', 'Courtyard garden', 'Window seats', 'Five minutes to the bazaar'],
    plan: 'cottage',
    map: { x: 40, y: 40 },
  },
  {
    slug: 'linden-villa',
    address: 'Linden Villa, Baghestan Street',
    area: 'Shahr Park',
    postcode: '43741-45678',
    price: 15000,
    status: 'For sale',
    type: 'Villa',
    beds: 5,
    baths: 3,
    receptions: 3,
    sqm: 318,
    tenure: 'Booklet deed',
    permit: 'Has completion certificate',
    listed: '2026-09-18',
    photos: ['villa', 'diningWarm', 'living', 'kitchen', 'bedroom', 'hall'],
    summary: 'A Qajar-era family house on a 1,500 m² plot, backing onto Shahr Park.',
    description: [
      'Linden Villa stands well back from Baghestan Street behind a lawn and a pair of walnut trees. Built in the 1920s, it keeps its proportions, fireplaces and stained glass while the back of the house has been rebuilt around a kitchen and garden room.',
      'Five bedrooms and three bathrooms are arranged over two floors, with a study and a cinema room on the ground floor. The garden runs down to a gate onto Shahr Park.',
    ],
    features: ['A 1,500 m² plot', 'Private gate onto Shahr Park', 'Garden room and kitchen', 'Study and cinema room', 'Double garage'],
    plan: 'house',
    map: { x: 22, y: 24 },
  },
  {
    slug: 'unit-4-riverview-complex',
    address: 'Unit 4, Riverview Complex',
    area: 'Riverbank',
    postcode: '43741-56789',
    price: 4500,
    status: 'Under offer',
    type: 'Apartment',
    beds: 1,
    baths: 1,
    receptions: 1,
    sqm: 57,
    tenure: 'Single-page deed',
    permit: 'Has completion certificate',
    listed: '2026-10-04',
    photos: ['livingDusk', 'kitchen', 'bedroom'],
    summary: 'A one-bedroom apartment with a long river view and a lift.',
    description: [
      'A calm first-floor apartment in a 2019 building on the river path, with a long view upstream from the living room and bedroom. Underfloor heating, a lift and a caretaker.',
    ],
    features: ['River view', 'Underfloor heating', 'Lift and caretaker', 'Bright south-facing rooms'],
    plan: 'flat',
    map: { x: 52, y: 78 },
  },
  {
    slug: 'no-22-kuhsar-street',
    address: 'No. 22, Kuhsar Street',
    area: 'Kuhsar',
    postcode: '43741-67890',
    price: 9800,
    status: 'For sale',
    type: 'Townhouse',
    beds: 4,
    baths: 2,
    receptions: 2,
    sqm: 190,
    tenure: 'Single-page deed',
    permit: 'Has completion certificate',
    listed: '2026-10-12',
    photos: ['facadeDusk', 'living', 'dining', 'kitchen', 'bedroom'],
    summary: 'A hillside townhouse with a view over the town and the sea.',
    description: [
      'Kuhsar Street climbs along the hillside above Talesh with nothing between it and the sea. No. 22 is a tall three-storey townhouse with bay windows on three floors, a large kitchen and dining room and a garden with a studio.',
    ],
    features: ['View over the town and the sea', 'Garden studio', 'Original bay windows', 'Private parking'],
    plan: 'house',
    map: { x: 12, y: 62 },
  },
  {
    slug: 'the-penthouse-sahel-tower',
    address: 'The Penthouse, Sahel Tower',
    area: 'Tularud',
    postcode: '43741-78901',
    price: 14200,
    status: 'For sale',
    type: 'Penthouse',
    beds: 3,
    baths: 3,
    receptions: 1,
    sqm: 212,
    tenure: 'Pre-sale contract',
    permit: 'In progress',
    listed: '2026-11-06',
    photos: ['diningWarm', 'hall', 'living', 'bedroom', 'kitchen'],
    summary: 'A full-floor penthouse with a wraparound terrace above the Caspian shore.',
    description: [
      'The whole top floor of Sahel Tower, with glass on three sides and a wraparound terrace looking out over the Caspian Sea. The living space is a single 18-metre room; three bedrooms each have their own bathroom.',
    ],
    features: ['Wraparound terrace', '18-metre living room', 'Three en-suite bedrooms', 'Two parking spaces'],
    plan: 'flat',
    map: { x: 82, y: 50 },
  },
  {
    slug: 'no-3-asiab-street',
    address: 'No. 3, Asiab Street',
    area: 'Riverbank',
    postcode: '43741-89012',
    price: 6800,
    status: 'For sale',
    type: 'Townhouse',
    beds: 3,
    baths: 2,
    receptions: 1,
    sqm: 126,
    tenure: 'Single-page deed',
    permit: 'Has completion certificate',
    listed: '2026-10-25',
    photos: ['kitchen', 'townhouse', 'livingDusk', 'bedroom'],
    summary: 'A new-build townhouse by the old rice mill, with a roof terrace.',
    description: [
      'One of six townhouses built in 2024 on the site of the old rice mill. Three floors, a roof terrace with a view along the river, solar panels and an air-source heat pump.',
    ],
    features: ['Roof terrace', 'Air-source heat pump', 'Solar panels', '10-year builder warranty'],
    plan: 'house',
    map: { x: 38, y: 72 },
  },
  {
    slug: 'the-old-school-house',
    address: 'The Old School House, Shahid Beheshti Street',
    area: 'Old Bazaar',
    postcode: '43741-90123',
    price: 11500,
    status: 'New',
    type: 'Villa',
    beds: 4,
    baths: 3,
    receptions: 2,
    sqm: 242,
    tenure: 'Booklet deed',
    permit: 'Has completion certificate',
    listed: '2026-11-08',
    photos: ['living', 'villa', 'nook', 'hall', 'bedroom'],
    summary: 'A converted Pahlavi-era schoolhouse with a double-height hall.',
    description: [
      'The town’s first schoolhouse, converted in 2015 into a four-bedroom house. The old schoolroom is now a double-height living hall with a gallery library above.',
    ],
    features: ['Double-height living hall', 'Gallery library', 'Walled garden', 'Heritage-listed building'],
    plan: 'house',
    map: { x: 32, y: 48 },
  },
  {
    slug: 'no-11-golestan-street',
    address: 'No. 11, Golestan Street',
    area: 'Shahr Park',
    postcode: '43741-01234',
    price: 5600,
    status: 'For sale',
    type: 'Townhouse',
    beds: 3,
    baths: 1,
    receptions: 2,
    sqm: 132,
    tenure: 'Single-page deed',
    permit: 'Has completion certificate',
    listed: '2026-10-15',
    photos: ['townhouse', 'living', 'table', 'bedroom'],
    summary: 'A 1970s house on a quiet street, a minute from Shahr Park and the primary school.',
    description: [
      'A well-kept 1970s house with its original windows, a through living room and a long garden. There is room to extend into the attic and to the side, subject to the usual permits.',
    ],
    features: ['Long rear garden', 'Scope to extend', 'Minute to Shahr Park', 'Garage'],
    plan: 'house',
    map: { x: 18, y: 38 },
  },
]

export const featuredListing = LISTINGS.find((l) => l.featured) ?? LISTINGS[0]

export const PRICE_STEPS = [4500, 5500, 6500, 7500, 9000, 11000, 13000, 15000]

// ---------------------------------------------------------------------------
// Sold

export type Sale = {
  address: string
  area: Area
  asking: number
  achieved: number
  days: number
  date: string
  photo: PhotoKey
  note: string
}

export const SOLD: Sale[] = [
  { address: 'No. 9, Sahel Street', area: 'Tularud', asking: 7200, achieved: 7500, days: 11, date: '2026-10-14', photo: 'livingDusk', note: 'Four offers in the first week' },
  { address: 'Unit 2, Gilaneh Complex', area: 'Tularud', asking: 4900, achieved: 4900, days: 23, date: '2026-09-30', photo: 'kitchen', note: 'Sold to a cash buyer from the waiting list' },
  { address: 'Gilan Villa, Golestan Lane', area: 'Old Bazaar', asking: 5200, achieved: 5400, days: 9, date: '2026-09-12', photo: 'nook', note: 'Agreed before it was advertised' },
  { address: 'No. 31, Laleh Street', area: 'Shahr Park', asking: 8900, achieved: 8700, days: 34, date: '2026-08-28', photo: 'villa', note: 'Re-priced with the seller in week three' },
  { address: 'No. 5, Darya Street', area: 'Kuhsar', asking: 10500, achieved: 11200, days: 16, date: '2026-07-19', photo: 'facadeDusk', note: 'Best offer accepted, six bidders' },
  { address: 'No. 18, Rudbar Road', area: 'Riverbank', asking: 4600, achieved: 4650, days: 19, date: '2026-07-02', photo: 'diningWarm', note: 'Three linked sales completed on the same day' },
]

// ---------------------------------------------------------------------------
// About

export const BIO = {
  heading: 'Twelve years selling homes in Talesh.',
  paragraphs: [
    'I grew up in Tolāroud — went to school there and watched the town grow up close. My mother was a tailor and my father ran a block-making workshop; together they farmed and raised three children. From that home and workshop I learned that a house is not just square meters and a floor plan.',
    'I went to Rasht for university, then to Tehran to know myself and grow. There I tried many kinds of work: from construction to helping train AI models, from renovating and renting out the Blue House guesthouse to designing and building websites, and running experience-based workshops. Each one taught me the same thing: listen to people, notice the details, and deliver the work properly.',
    'The more time passed, the more certain I became that I love Talesh more than ever and want to represent it worthily — and create good memories for my guests, on par with a fellow citizen.',
    'Every home I take on, I photograph properly, measure properly, and describe the way you would describe it to a friend. I am present at every viewing and tell you honestly what I think it is worth, even when that is less than you hoped.',
  ],
  signature: 'Hesam',
}

export const STATS = [
  { value: '412', label: 'Homes sold since 2014' },
  { value: '101.6%', label: 'Average of asking price achieved' },
  { value: '18 days', label: 'Median time to agree a sale' },
  { value: '4.9', label: 'Average rating from 236 reviews' },
]

export const PRINCIPLES = [
  { title: 'One agent, start to finish', body: 'You deal with me, not a call centre. I take the photographs brief, the viewings and the negotiation.' },
  { title: 'An honest valuation', body: 'A price based on what has sold on your street, not a number chosen to win the instruction.' },
  { title: 'No tie-in', body: 'Two weeks’ notice, no withdrawal fee, no sole-agency lock for months.' },
]

export type Testimonial = { quote: string; name: string; detail: string }
export const TESTIMONIALS: Testimonial[] = [
  { quote: 'Hesam priced our house exactly where it sold and talked us out of a mistake on the second offer. Calm, straight, and always at the end of the phone.', name: 'Maryam and Reza Ahmadi', detail: 'Sold in Old Bazaar, 2026' },
  { quote: 'We were buying from abroad. Hesam walked us round on video, measured the alcoves for our dresser and went back twice to check the measurements.', name: 'Sara Mohammadi', detail: 'Bought in Tularud, 2025' },
  { quote: 'The photographs and the floor plan were better than anything else on the market. We had nine viewings in the first weekend.', name: 'Nima Karimi', detail: 'Sold in Kuhsar, 2026' },
  { quote: 'He held three linked sales together through a difficult week. I would not use anyone else.', name: 'Zahra Hosseini', detail: 'Sold in Riverbank, 2025' },
]

// ---------------------------------------------------------------------------
// Blog

export type Block = { type: 'p' | 'h2' | 'quote'; text: string } | { type: 'list'; items: string[] }
export type Post = {
  slug: string
  title: string
  excerpt: string
  category: 'Selling' | 'Buying' | 'Market' | 'Town'
  date: string
  minutes: number
  photo: PhotoKey
  body: Block[]
}

export const POSTS: Post[] = [
  {
    slug: 'preparing-your-home-for-photographs',
    title: 'Preparing your home for its photographs',
    excerpt: 'The listing photos do most of the selling. Here is the one-day plan I give every seller before the photographer arrives.',
    category: 'Selling',
    date: '2026-11-03',
    minutes: 5,
    photo: 'living',
    body: [
      { type: 'p', text: 'Nine out of ten buyers decide whether to view from the first four photographs. That makes the day the photographer comes the most important day of the sale, and it is worth a little preparation.' },
      { type: 'h2', text: 'The day before' },
      { type: 'list', items: ['Clear every kitchen and bathroom surface completely.', 'Take fridge magnets, post and chargers out of sight.', 'Replace any blown bulbs and use the same colour temperature throughout.', 'Wash the windows inside and out if you can.'] },
      { type: 'h2', text: 'On the morning' },
      { type: 'p', text: 'Open every curtain and blind fully, turn on every lamp, and make the beds with plain, pale linen. Put the car around the corner so the front of the house is clear.' },
      { type: 'quote', text: 'Light sells. A room photographed with every lamp on looks warmer and larger than the same room in daylight alone.' },
      { type: 'p', text: 'Leave the rest to us. We shoot at the time of day each room looks its best, which sometimes means coming back twice.' },
    ],
  },
  {
    slug: 'talesh-market-autumn-2026',
    title: 'The Talesh housing market this autumn',
    excerpt: 'Prices held, more homes came to market and the best-selling homes still found buyers within a fortnight. What the numbers say in each neighbourhood.',
    category: 'Market',
    date: '2026-10-21',
    minutes: 6,
    photo: 'hall',
    body: [
      { type: 'p', text: 'Across the town, the average achieved price in September and October was 1.4% above the same months last year, while the number of homes for sale rose by about a fifth.' },
      { type: 'h2', text: 'Tularud' },
      { type: 'p', text: 'Still the quickest area to sell in: our median here was eleven days. Houses with outside space outperformed apartments.' },
      { type: 'h2', text: 'Shahr Park and Kuhsar' },
      { type: 'p', text: 'Family houses took longer, around five weeks, with buyers more sensitive to price. Homes priced correctly from day one sold for more than those reduced later.' },
      { type: 'quote', text: 'The first fortnight is when a home has the most attention it will ever have. Pricing for it matters more than ever.' },
    ],
  },
  {
    slug: 'buying-your-first-home-in-the-old-bazaar',
    title: 'Buying your first home in the Old Bazaar',
    excerpt: 'Old deeds, shared courtyards and damp: a plain guide to the questions worth asking.',
    category: 'Buying',
    date: '2026-10-02',
    minutes: 7,
    photo: 'nook',
    body: [
      { type: 'p', text: 'The Old Bazaar has some of the most characterful small homes in town, and some of the most complicated. Most of the surprises come from three places.' },
      { type: 'list', items: ['Deed type: ask whether the title is single-page or an old booklet deed.', 'Shared courtyards: common in the lanes and fine with clear written rights.', 'Damp: old walls breathe; a proper inspection beats a quick look.'] },
      { type: 'p', text: 'None of these should put you off. They should shape your inspection and your conversation with your lawyer.' },
    ],
  },
  {
    slug: 'a-walk-along-the-river-path',
    title: 'A walk along the river path',
    excerpt: 'From the old rice mill to the Caspian shore in forty minutes, with the best coffee, bakery and bench on the way.',
    category: 'Town',
    date: '2026-09-15',
    minutes: 4,
    photo: 'table',
    body: [
      { type: 'p', text: 'If you are thinking of moving to Riverbank, walk this path first, ideally on a Saturday morning.' },
      { type: 'p', text: 'Start at the old rice mill and follow the water past the tea gardens and the riverside park. Stop at Rud Café for a tea, then pick up a loaf at Sahel Bakery before you reach the seafront.' },
    ],
  },
]

// ---------------------------------------------------------------------------
// Valuation flow copy

export const VALUATION = {
  heading: 'What is your home worth?',
  intro: 'Tell me a little about your home and I will come back within one working day with a written valuation based on what has sold nearby.',
  propertyTypes: ['Apartment', 'Townhouse', 'Villa', 'Cottage', 'Other'],
  timelines: ['As soon as possible', 'Within 3 months', '3 – 6 months', 'Just curious'],
  reasons: ['Selling', 'Renting out', 'Raising finance', 'Inheritance'],
}
