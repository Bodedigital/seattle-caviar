export type Species = 'white-sturgeon' | 'paddlefish' | 'sockeye' | 'steelhead' | 'shovelnose' | 'osetra'

// Brand-approved artwork: native pixel size and which way the head points.
export const fishShapes: Record<Species, { w: number; h: number; facesLeft: boolean }> = {
  'white-sturgeon': { w: 392, h: 99, facesLeft: true },
  paddlefish: { w: 334, h: 87, facesLeft: false },
  sockeye: { w: 277, h: 105, facesLeft: false },
  steelhead: { w: 292, h: 118, facesLeft: false },
  shovelnose: { w: 491, h: 75, facesLeft: false },
  osetra: { w: 392, h: 99, facesLeft: false },
}

export const fishSrc = (species: Species, n: number) => `/fish/${species}-${n}.png`

export const nav = {
  left: [
    { label: 'Caviar', href: '#caviar' },
    { label: 'Truffles', href: '#' },
    { label: 'Hosting', href: '#' },
    { label: 'Recipes', href: '#kitchen' },
  ],
  right: [
    { label: 'Visit', href: '#visit' },
    { label: 'Account', href: '#' },
  ],
}

export type Product = {
  name: string
  latin: string
  origin: string
  note: string
  image: string
  sizes: { label: string; price: number }[]
}

export const featured: Product[] = [
  {
    name: 'Belgian Osetra',
    latin: 'Acipenser gueldenstaedtii',
    origin: 'Farmed in Belgium',
    note: 'Golden-brown pearls, nutty and long on the finish.',
    image: '/photos/tin-osetra.jpg',
    sizes: [
      { label: '30g', price: 195 },
      { label: '50g', price: 310 },
      { label: '125g', price: 745 },
    ],
  },
  {
    name: 'Idaho White Sturgeon',
    latin: 'Acipenser transmontanus',
    origin: 'Farmed in Idaho',
    note: 'Glossy dark pearls, clean, buttery and gently briny.',
    image: '/photos/tin-white-sturgeon.jpg',
    sizes: [
      { label: '30g', price: 100 },
      { label: '50g', price: 160 },
      { label: '125g', price: 385 },
    ],
  },
]

export const cellar = [
  { name: 'Siberian Sturgeon', detail: 'Acipenser baerii', price: 80, image: '/photos/tin-siberian.jpg' },
  { name: 'American Paddlefish', detail: 'Polyodon spathula', price: 30, image: '/photos/tin-paddlefish.jpg' },
  { name: 'Ikura', detail: 'Salmon roe', price: 22, image: '/photos/tin-ikura.jpg' },
  { name: 'Caviar 101 Tasting Set', detail: 'Eight tins to compare', price: 560, image: '/photos/caviar-101.jpg' },
]

export const recipes = [
  {
    title: 'Deviled quail eggs with caviar',
    note: 'Bite-sized, rich and a little playful. The easiest way to start a party.',
    image: '/photos/recipe-quail-eggs.jpg',
  },
  {
    title: 'Twice-cooked fingerling potatoes',
    note: 'Crisp skins, crème fraîche and a generous spoon of white sturgeon.',
    image: '/photos/recipe-potatoes.jpg',
  },
  {
    title: 'Buckwheat blini',
    note: 'Our family recipe. Warm, tender and made for Osetra.',
    image: '/photos/recipe-blini.jpg',
  },
]

export const compare = [
  {
    name: 'Belgian Osetra',
    words: 'Nutty · Golden · Lingering',
    body: 'Medium to large pearls with a warm, buttery depth. The one to choose when you want people to stop talking for a moment.',
    fish: { species: 'osetra' as Species, n: 1 },
  },
  {
    name: 'Idaho White Sturgeon',
    words: 'Clean · Bright · Briny',
    body: 'Firm, glossy pearls with a crisp finish. Our everyday favourite, and a beautiful first tin for anyone new to caviar.',
    fish: { species: 'white-sturgeon' as Species, n: 7 },
  },
]

export const services = [
  { title: 'Overnight shipping', body: 'Guaranteed next-day delivery anywhere in the US, Tuesday through Saturday.' },
  { title: 'Same-day pickup', body: 'Order online and collect from the Eastlake shop, ready within two hours.' },
  { title: 'Local delivery', body: 'Next-day delivery across Seattle, Monday through Friday.' },
]

export const visit = {
  address: ['2922 Eastlake Ave E', 'Seattle, WA 98102'],
  hours: ['Mon – Fri, 10am – 5pm', 'Sat, 11am – 4pm'],
  phone: '(206) 323-3005',
}
