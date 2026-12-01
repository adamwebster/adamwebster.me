/** An invented shop and everything it sells. Prices are in cents. */

export const BASE = '/demos/store/';

export const shop = { name: 'Tallow & Twine', tagline: 'Things for the table' };

export const CATEGORIES = [
  'Tableware',
  'Textiles',
  'Light',
  'Kitchen',
] as const;
export type Category = (typeof CATEGORIES)[number];

export interface Choice {
  name: string;
  /** Added to the product's price. */
  extra?: number;
}

export interface Product {
  slug: string;
  name: string;
  category: Category;
  /** The price of the first choice. */
  price: number;
  /** A square photograph, and what it shows. */
  image: { src: string; alt: string };
  /** Something to pick, such as a size. Some products come one way. */
  option?: { label: string; choices: Choice[] };
  /** How many can be bought. None means sold out. */
  stock: number;
  /** Lower is newer. */
  age: number;
  summary: string;
  details: string[];
}

const photo = (file: string, alt: string) => ({
  src: `/demos/store/${file}.jpg`,
  alt,
});

export const PRODUCTS: Product[] = [
  {
    slug: 'stoneware-mug',
    name: 'Stoneware mug',
    category: 'Tableware',
    price: 2400,
    image: photo('mug', 'A pale speckled mug on a wooden table'),
    option: {
      label: 'Capacity',
      choices: [{ name: '250 ml' }, { name: '350 ml', extra: 400 }],
    },
    stock: 14,
    age: 3,
    summary: 'A hand-thrown mug with a soft speckled glaze.',
    details: ['Dishwasher and microwave safe', 'Each one differs a little'],
  },
  {
    slug: 'serving-bowl',
    name: 'Serving bowl',
    category: 'Tableware',
    price: 5800,
    image: photo(
      'serving-bowl',
      'A terracotta bowl, glazed pale inside with painted grasses',
    ),
    option: {
      label: 'Width',
      choices: [{ name: '24 cm' }, { name: '28 cm', extra: 1200 }],
    },
    stock: 5,
    age: 6,
    summary: 'Wide and shallow, for salads, pasta and fruit.',
    details: ['Unglazed terracotta outside', 'Hand wash'],
  },
  {
    slug: 'bud-vase',
    name: 'Green glass vase',
    category: 'Tableware',
    price: 3200,
    image: photo('bud-vase', 'Two pink roses in a small green glass vase'),
    stock: 0,
    age: 8,
    summary: 'A small moulded vase for a few stems from the garden.',
    details: ['16 cm tall', 'Flowers not included'],
  },
  {
    slug: 'kitchen-apron',
    name: 'Kitchen apron',
    category: 'Textiles',
    price: 4600,
    image: photo('apron', 'A person wearing a sand coloured apron'),
    option: {
      label: 'Length',
      choices: [{ name: 'Regular' }, { name: 'Long', extra: 600 }],
    },
    stock: 9,
    age: 2,
    summary: 'Heavy cotton with two pockets and a neck strap that adjusts.',
    details: ['Sand coloured', 'Machine wash cool'],
  },
  {
    slug: 'linen-napkins',
    name: 'Linen napkins, set of four',
    category: 'Textiles',
    price: 2800,
    image: photo('napkins', 'A stack of folded linen napkins in many colours'),
    option: {
      label: 'Size',
      choices: [{ name: '35 cm' }, { name: '45 cm', extra: 800 }],
    },
    stock: 20,
    age: 5,
    summary: 'A mixed set that improves with every wash.',
    details: ['Four colours, chosen for you', 'Machine wash cool'],
  },
  {
    slug: 'beeswax-candle',
    name: 'Beeswax candle',
    category: 'Light',
    price: 1800,
    image: photo('candle', 'A thick amber candle burning in the dark'),
    option: {
      label: 'Height',
      choices: [{ name: '10 cm' }, { name: '15 cm', extra: 700 }],
    },
    stock: 32,
    age: 1,
    summary: 'A slow, clean-burning pillar with a faint honey scent.',
    details: ['Cotton wick', 'Never leave a flame unattended'],
  },
  {
    slug: 'brass-candle-holder',
    name: 'Brass candle holder',
    category: 'Light',
    price: 3600,
    image: photo(
      'candle-holder',
      'A white taper candle in a brass holder, against green',
    ),
    stock: 3,
    age: 4,
    summary: 'A weighted holder for dinner candles.',
    details: ['Fits standard dinner candles', 'Candle not included'],
  },
  {
    slug: 'serving-board',
    name: 'Wooden serving board',
    category: 'Kitchen',
    price: 5200,
    image: photo('board', 'A wide wooden board with a short handle'),
    stock: 7,
    age: 7,
    summary: 'One piece of timber, oiled and ready for bread and cheese.',
    details: ['Hand wash, then oil now and then'],
  },
];

export const productFor = (slug: string) =>
  PRODUCTS.find(product => product.slug === slug);

/** What one costs, made the chosen way. */
export const unitPrice = (product: Product, choice: string) =>
  product.price +
  (product.option?.choices.find(c => c.name === choice)?.extra ?? 0);

export const money = (cents: number) =>
  (cents / 100).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: cents % 100 ? 2 : 0,
  });

/** Standard delivery costs nothing from this amount. */
export const FREE_DELIVERY = 7500;

export const DELIVERY = [
  { id: 'standard', label: 'Standard, 3 to 5 days', price: 600 },
  { id: 'express', label: 'Express, next working day', price: 1400 },
  { id: 'pickup', label: 'Collect from the shop', price: 0 },
] as const;

export type DeliveryId = (typeof DELIVERY)[number]['id'];

export function deliveryPrice(id: DeliveryId, subtotal: number) {
  if (id === 'standard' && subtotal >= FREE_DELIVERY) return 0;
  return DELIVERY.find(option => option.id === id)!.price;
}
