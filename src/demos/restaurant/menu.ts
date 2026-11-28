export interface Dish {
  name: string;
  description: string;
  price: number;
  vegetarian?: boolean;
  glutenFree?: boolean;
  /** Shown on the home page. */
  featured?: boolean;
}

export interface Course {
  title: string;
  note?: string;
  dishes: Dish[];
}

export const MENU: Course[] = [
  {
    title: 'To start',
    dishes: [
      {
        name: 'Charred figs',
        description: 'Whipped goat’s cheese, honey, black pepper',
        price: 11,
        vegetarian: true,
        glutenFree: true,
        featured: true,
      },
      {
        name: 'Sourdough and cultured butter',
        description: 'Baked here each afternoon',
        price: 6,
        vegetarian: true,
      },
      {
        name: 'Cured trout',
        description: 'Cucumber, dill, buttermilk',
        price: 13,
        glutenFree: true,
      },
    ],
  },
  {
    title: 'Mains',
    dishes: [
      {
        name: 'Roast half chicken',
        description: 'Pan juices, bitter leaves',
        price: 24,
        glutenFree: true,
        featured: true,
      },
      {
        name: 'Squash and sage agnolotti',
        description: 'Brown butter, toasted hazelnuts',
        price: 21,
        vegetarian: true,
        featured: true,
      },
      {
        name: 'Braised short rib',
        description: 'Celery root, red wine, gremolata',
        price: 29,
        glutenFree: true,
      },
      {
        name: 'Market fish',
        description: 'White beans, fennel, preserved lemon',
        price: 27,
        glutenFree: true,
      },
      {
        name: 'Mushroom and barley bowl',
        description: 'Soft egg, charred spring onion',
        price: 19,
        vegetarian: true,
      },
    ],
  },
  {
    title: 'Lunch',
    note: 'Friday to Sunday, until 4 pm',
    dishes: [
      {
        name: 'Fig and ham flatbread',
        description: 'Mozzarella, rocket',
        price: 16,
      },
      {
        name: 'Garden grain salad',
        description: 'Roast carrots, herbs, tahini',
        price: 14,
        vegetarian: true,
      },
    ],
  },
  {
    title: 'Dessert',
    dishes: [
      {
        name: 'Burnt honey custard',
        description: 'Sea salt, orange',
        price: 9,
        vegetarian: true,
        glutenFree: true,
      },
      {
        name: 'Dark chocolate tart',
        description: 'Crème fraîche',
        price: 10,
        vegetarian: true,
      },
    ],
  },
];
