import type { Season } from '../game/daily';

// Drink recipes. Colours are names of tokens in styles.css (without the leading --).

export type ArtId =
  | 'heart' | 'rosetta' | 'tulip' | 'bear' | 'flower' | 'swirl'
  | 'cream' | 'berries' | 'mango' | 'mint' | 'drizzle' | 'sprinkles' | 'marshmallows' | 'cocoa' | 'sugarheart'
  | 'tree' | 'snowflake' | 'star' | 'cinnamon' | 'candycane' | 'gingerman';

export type Vessel = 'glass' | 'bowl' | 'blender';
export type Item = 'powder' | 'syrup' | 'strawberry' | 'mango' | 'ice';

export type Step =
  | { kind: 'scoop'; title: string; hint: string; button: string; into: Vessel; item: Item; color: string; count: number; amount: number }
  | { kind: 'pour'; title: string; hint: string; into: 'glass' | 'blender'; from: 'pitcher' | 'bowl' | 'blender'; color: string; amount: number }
  | { kind: 'brew' | 'steam' | 'blend' | 'whisk' | 'stir'; title: string; hint: string }
  | { kind: 'choose'; title: string; hint: string; options: ArtId[]; multi: boolean };

export type Drink = { id: string; name: string; mixed: string; foam: string; steps: Step[]; orders: string[] };

const words = ['', 'One', 'Two', 'Three'];
const scoop = (title: string, color: string, into: Vessel = 'glass', count = 2, amount = 0.14): Step =>
  ({ kind: 'scoop', title, hint: `${words[count]} scoops, one tap each.`, button: 'Add a scoop', into, item: 'powder', color, count, amount });
const fruit = (title: string, item: 'strawberry' | 'mango', into: Vessel): Step =>
  ({ kind: 'scoop', title, hint: 'Three pieces, one tap each.', button: 'Add a piece', into, item, color: item === 'mango' ? 'mango' : 'straw', count: 3, amount: 0.2 });
const pump = (title: string, color: string, count = 2): Step =>
  ({ kind: 'scoop', title, hint: `${words[count]} pumps, one tap each.`, button: 'Add a pump', into: 'glass', item: 'syrup', color, count, amount: 0.05 });
const ice = (into: Vessel = 'glass', count = 3): Step =>
  ({ kind: 'scoop', title: 'Drop in the ice', hint: `${words[count]} cubes, one tap each.`, button: 'Add a cube', into, item: 'ice', color: 'white', count, amount: 0 });
const pour = (title: string, amount: number, color = 'milk', from: 'pitcher' | 'bowl' | 'blender' = 'pitcher', into: 'glass' | 'blender' = 'glass'): Step =>
  ({ kind: 'pour', title, hint: 'Press and hold until it stops.', into, from, color, amount });
const brew: Step = { kind: 'brew', title: 'Pull the espresso', hint: 'Press and hold while the shot runs.' };
const steam: Step = { kind: 'steam', title: 'Steam the milk', hint: 'Press and hold until it is just warm enough.' };
const whisk: Step = { kind: 'whisk', title: 'Whisk the matcha', hint: 'Add a splash of hot water, then whisk back and forth.' };
const blend: Step = { kind: 'blend', title: 'Blend it smooth', hint: 'Press and hold until the fruit disappears.' };
const stir = (title: string): Step => ({ kind: 'stir', title, hint: 'Swirl your finger around the cup.' });
const art: Step = { kind: 'choose', title: 'Finish with latte art', hint: 'Pick one, or draw your own.', options: ['heart', 'rosetta', 'tulip', 'bear', 'flower', 'swirl'], multi: false };
const top = (first: ArtId, second: ArtId = 'mint'): Step =>
  ({ kind: 'choose', title: 'Dress it up', hint: 'Add as many as you like.', options: ['cream', first, second, 'drizzle', 'sprinkles', 'sugarheart'], multi: true });

export const drinks: Drink[] = [
  {
    id: 'matcha-latte', name: 'Matcha latte', mixed: 'matcha-milk', foam: 'milk',
    steps: [scoop('Scoop the matcha', 'matcha-deep', 'bowl'), whisk, steam, pour('Pour the warm milk', 0.55), pour('Pour the matcha over', 0.24, 'matcha', 'bowl'), art],
    orders: ['One matcha latte, with extra love.', 'A matcha latte, please. The way only you make it.', 'The usual matcha, and a smile if you have one.'],
  },
  {
    id: 'iced-matcha', name: 'Iced matcha latte', mixed: 'matcha-milk', foam: 'milk',
    steps: [scoop('Scoop the matcha', 'matcha-deep', 'bowl'), whisk, ice(), pour('Pour the cold milk', 0.5), pour('Pour the matcha over', 0.24, 'matcha', 'bowl'), top('mint', 'berries')],
    orders: ['An iced matcha, please. It is too warm to miss you this much.', 'One iced matcha latte, cold drink, warm heart.'],
  },
  {
    id: 'cappuccino', name: 'Cappuccino', mixed: 'coffee-milk', foam: 'milk',
    steps: [brew, steam, pour('Pour the steamed milk', 0.52), stir('Give it a gentle stir'), art],
    orders: ['A cappuccino, please, with lots of foam.', 'One cappuccino for a sleepy boy who misses you.', 'A cappuccino, and five minutes of your company.'],
  },
  {
    id: 'iced-latte', name: 'Iced latte', mixed: 'coffee-milk', foam: 'milk',
    steps: [ice(), brew, pour('Pour the cold milk', 0.52), stir('Give it a swirl'), top('cocoa', 'mint')],
    orders: ['An iced latte, please. And your number, I forgot I have it.', 'One iced latte, as cool as you are.'],
  },
  {
    id: 'strawberry-matcha', name: 'Strawberry matcha', mixed: 'straw-milk', foam: 'milk',
    steps: [fruit('Spoon in the strawberries', 'strawberry', 'glass'), ice(), pour('Pour the cold milk', 0.36), whisk, pour('Pour the matcha over', 0.2, 'matcha', 'bowl'), top('berries')],
    orders: ['A strawberry matcha, as sweet as you.', 'One strawberry matcha, please. Pink and green, like us.'],
  },
  {
    id: 'ube-latte', name: 'Ube latte', mixed: 'ube-milk', foam: 'milk',
    steps: [scoop('Add the ube', 'ube'), steam, pour('Pour the warm milk', 0.6), stir('Stir until it turns lilac'), art],
    orders: ['An ube latte, please. Purple is my second favourite colour, after your eyes.', 'One warm ube latte, soft and sweet like you.'],
  },
  {
    id: 'iced-ube', name: 'Iced ube latte', mixed: 'ube-milk', foam: 'milk',
    steps: [scoop('Add the ube', 'ube'), ice(), pour('Pour the cold milk', 0.58), stir('Stir until it turns lilac'), top('berries', 'cocoa')],
    orders: ['An iced ube latte, please. The prettiest drink, from the prettiest girl.', 'One iced ube, and one long look at you.'],
  },
  {
    id: 'matcha-mango', name: 'Matcha mango', mixed: 'mango-matcha', foam: 'milk',
    steps: [fruit('Spoon in the mango', 'mango', 'glass'), ice(), pour('Pour the cold milk', 0.36), whisk, pour('Pour the matcha over', 0.2, 'matcha', 'bowl'), top('mango')],
    orders: ['A matcha mango, please. Sunshine in a glass, like you.', 'One matcha mango, sweet first and green after.'],
  },
  {
    id: 'hot-chocolate', name: 'Hot chocolate', mixed: 'cocoa-milk', foam: 'milk',
    steps: [scoop('Add the cocoa', 'cocoa', 'glass', 2, 0.16), steam, pour('Pour the hot milk', 0.58), stir('Stir until it is silky'), { kind: 'choose', title: 'Dress it up', hint: 'Add as many as you like.', options: ['cream', 'marshmallows', 'cocoa', 'drizzle', 'sprinkles', 'sugarheart'], multi: true }],
    orders: ['A hot chocolate, please. Today feels like a cosy one.', 'One hot chocolate, to keep me warm until I see you.'],
  },
  {
    id: 'mocha', name: 'Mocha', mixed: 'cocoa-milk', foam: 'milk',
    steps: [brew, scoop('Add the cocoa', 'cocoa', 'glass', 2, 0.12), steam, pour('Pour the steamed milk', 0.46), stir('Stir it together'), art],
    orders: ['A mocha, please. Coffee and chocolate, the second best couple I know.', 'One mocha, a little sweet and a little strong.'],
  },
  {
    id: 'strawberry-smoothie', name: 'Strawberry smoothie', mixed: 'straw-milk', foam: 'milk',
    steps: [fruit('Drop in the strawberries', 'strawberry', 'blender'), ice('blender', 2), pour('Pour in the yoghurt', 1, 'milk', 'pitcher', 'blender'), blend, pour('Pour it into the glass', 0.76, 'straw-milk', 'blender'), top('berries')],
    orders: ['A strawberry smoothie, please. Pink, like your cheeks when I flirt.', 'One strawberry smoothie, the sweetest thing here after you.'],
  },
  {
    id: 'mango-smoothie', name: 'Mango smoothie', mixed: 'mango-milk', foam: 'milk',
    steps: [fruit('Drop in the mango', 'mango', 'blender'), ice('blender', 2), pour('Pour in the yoghurt', 1, 'milk', 'pitcher', 'blender'), blend, pour('Pour it into the glass', 0.76, 'mango-milk', 'blender'), top('mango')],
    orders: ['A mango smoothie, please. I need something as bright as you.', 'One mango smoothie, pure sunshine.'],
  },
];

// The winter menu, served all through December instead of the usual one.
const winterArt: Step = { kind: 'choose', title: 'Finish with latte art', hint: 'Pick one, or draw your own.', options: ['tree', 'snowflake', 'heart', 'star', 'rosetta', 'bear'], multi: false };
const winterTop = (options: ArtId[]): Step => ({ kind: 'choose', title: 'Dress it up for winter', hint: 'Add as many as you like.', options, multi: true });

export const winterDrinks: Drink[] = [
  {
    id: 'gingerbread-latte', name: 'Gingerbread latte', mixed: 'ginger-milk', foam: 'milk',
    steps: [brew, pump('Add the gingerbread syrup', 'gingerbread'), steam, pour('Pour the steamed milk', 0.5), stir('Give it a gentle stir'), winterArt],
    orders: ['A gingerbread latte, please. It smells like Christmas, and like you.', 'One gingerbread latte, warm and spicy, the way winter should be.'],
  },
  {
    id: 'peppermint-mocha', name: 'Peppermint mocha', mixed: 'cocoa-milk', foam: 'milk',
    steps: [brew, scoop('Add the cocoa', 'cocoa', 'glass', 2, 0.1), pump('Add the peppermint syrup', 'peppermint'), steam, pour('Pour the steamed milk', 0.4), stir('Stir it together'), winterTop(['cream', 'candycane', 'drizzle', 'cocoa', 'marshmallows', 'sugarheart'])],
    orders: ['A peppermint mocha, please. Chocolate, mint, and a little kiss on the side.', 'One peppermint mocha for a cold boy with a warm heart.'],
  },
  {
    id: 'snowy-matcha', name: 'White chocolate matcha', mixed: 'snow-matcha', foam: 'milk',
    steps: [scoop('Scoop the matcha', 'matcha-deep', 'bowl'), whisk, scoop('Add the white chocolate', 'white-choc', 'glass', 2, 0.1), steam, pour('Pour the warm milk', 0.46), pour('Pour the matcha over', 0.2, 'matcha', 'bowl'), winterArt],
    orders: ['A white chocolate matcha, please. Green and snowy, like a winter garden.', 'One snowy matcha, the cosiest drink on the menu, made by the cosiest girl.'],
  },
  {
    id: 'chai-latte', name: 'Chai latte', mixed: 'chai-milk', foam: 'milk',
    steps: [scoop('Add the chai spice', 'chai', 'glass', 2, 0.12), steam, pour('Pour the warm milk', 0.6), stir('Stir until it is spiced'), winterTop(['cream', 'cinnamon', 'gingerman', 'drizzle', 'sprinkles', 'sugarheart'])],
    orders: ['A chai latte, please. Cinnamon, warmth, and five minutes of you.', 'One chai latte, extra spice, like my girl.'],
  },
  {
    id: 'candycane-cocoa', name: 'Candy cane hot chocolate', mixed: 'cocoa-milk', foam: 'milk',
    steps: [scoop('Add the cocoa', 'cocoa', 'glass', 2, 0.16), pump('Add the peppermint syrup', 'peppermint'), steam, pour('Pour the hot milk', 0.52), stir('Stir until it is silky'), winterTop(['marshmallows', 'candycane', 'cream', 'gingerman', 'sprinkles', 'cocoa'])],
    orders: ['A candy cane hot chocolate, please. I have been very good this year.', 'One hot chocolate with all the Christmas things on top. Surprise me.'],
  },
];

// New winter drinks take turns with the cosy regulars, starting with gingerbread on 1 December.
const winterRegulars = ['cappuccino', 'matcha-latte', 'ube-latte', 'mocha', 'hot-chocolate'];
export const winterMenu: Drink[] = winterDrinks.flatMap((d, i) => [d, drinks.find((r) => r.id === winterRegulars[i])!]);

// Seasonal specials, and the rose latte for Valentine's week.
const finish = (options: ArtId[]): Step => ({ kind: 'choose', title: 'Dress it up', hint: 'Add as many as you like.', options, multi: true });
const latteArt = (options: ArtId[]): Step => ({ kind: 'choose', title: 'Finish with latte art', hint: 'Pick one, or draw your own.', options, multi: false });

export const seasonalDrinks: Drink[] = [
  {
    id: 'sakura-latte', name: 'Cherry blossom latte', mixed: 'sakura-milk', foam: 'milk',
    steps: [pump('Add the cherry blossom syrup', 'sakura'), steam, pour('Pour the warm milk', 0.62), stir('Stir until it turns pink'), latteArt(['flower', 'heart', 'tulip', 'rosetta', 'sugarheart', 'swirl'])],
    orders: ['A cherry blossom latte, please. Spring is here, and so are you.', 'One cherry blossom latte, as pretty as the girl making it.'],
  },
  {
    id: 'lavender-latte', name: 'Iced honey lavender latte', mixed: 'lavender-milk', foam: 'milk',
    steps: [ice(), pump('Add the honey lavender syrup', 'lavender'), brew, pour('Pour the cold milk', 0.5), stir('Give it a swirl'), finish(['cream', 'mint', 'drizzle', 'sprinkles', 'sugarheart', 'berries'])],
    orders: ['An iced honey lavender latte, please. Calm, sweet, and a little fancy, like you.', 'One lavender latte, for a boy who is very in love this spring.'],
  },
  {
    id: 'matcha-lemonade', name: 'Matcha lemonade', mixed: 'lemon-matcha', foam: 'lemonade',
    steps: [scoop('Scoop the matcha', 'matcha-deep', 'bowl'), whisk, ice(), pour('Pour the lemonade', 0.5, 'lemonade'), pour('Pour the matcha over', 0.24, 'matcha', 'bowl'), finish(['mint', 'berries', 'mango', 'sugarheart', 'sprinkles', 'cream'])],
    orders: ['A matcha lemonade, please. It is far too hot, and you are far too cute.', 'One matcha lemonade, sour, sweet, and green, my summer favourite.'],
  },
  {
    id: 'peach-tea', name: 'Peach iced tea', mixed: 'peach-tea', foam: 'peach',
    steps: [ice(), pour('Pour the cold tea', 0.6, 'tea'), pump('Add the peach syrup', 'peach'), stir('Give it a swirl'), finish(['mango', 'mint', 'berries', 'sugarheart', 'sprinkles', 'cream'])],
    orders: ['A peach iced tea, please. You are a peach, did you know?', 'One peach iced tea, for the hottest day and the sweetest girl.'],
  },
  {
    id: 'pumpkin-latte', name: 'Pumpkin spice latte', mixed: 'pumpkin-milk', foam: 'milk',
    steps: [brew, pump('Add the pumpkin spice syrup', 'pumpkin'), steam, pour('Pour the steamed milk', 0.5), stir('Give it a gentle stir'), finish(['cream', 'cinnamon', 'drizzle', 'sprinkles', 'gingerman', 'sugarheart'])],
    orders: ['A pumpkin spice latte, please. It is officially cosy season.', 'One pumpkin spice latte, extra cinnamon, extra love.'],
  },
  {
    id: 'maple-latte', name: 'Maple latte', mixed: 'maple-milk', foam: 'milk',
    steps: [brew, pump('Add the maple syrup', 'maple'), steam, pour('Pour the steamed milk', 0.5), stir('Give it a gentle stir'), latteArt(['heart', 'rosetta', 'tulip', 'swirl', 'star', 'bear'])],
    orders: ['A maple latte, please. Golden, warm, and a little sweet, like autumn with you.', 'One maple latte, for the boy who falls for you every single season.'],
  },
  {
    id: 'rose-latte', name: 'Rose latte', mixed: 'rose-milk', foam: 'milk',
    steps: [pump('Add the rose syrup', 'rose'), steam, pour('Pour the warm milk', 0.62), stir('Stir until it blushes'), latteArt(['heart', 'sugarheart', 'tulip', 'rosetta', 'flower', 'star'])],
    orders: ['A rose latte, please. It is Valentine\'s week, and I am very much your valentine.', 'One rose latte, pink and sweet, for my forever valentine.'],
  },
];

const byId = (ids: string[]) => ids.map((id) => [...drinks, ...winterDrinks, ...seasonalDrinks].find((d) => d.id === id)!);
export const roseLatte = seasonalDrinks[seasonalDrinks.length - 1];

// What Nini orders in each season. Specials take turns with the regulars.
// December has its own winter menu, above.
export const seasonMenus: Record<Season, Drink[]> = {
  spring: byId(['sakura-latte', 'matcha-latte', 'lavender-latte', 'strawberry-matcha', 'iced-matcha', 'ube-latte', 'strawberry-smoothie', 'cappuccino', 'iced-latte']),
  summer: byId(['matcha-lemonade', 'iced-matcha', 'peach-tea', 'iced-latte', 'matcha-mango', 'iced-ube', 'mango-smoothie', 'strawberry-smoothie', 'strawberry-matcha']),
  autumn: byId(['pumpkin-latte', 'cappuccino', 'maple-latte', 'matcha-latte', 'chai-latte', 'ube-latte', 'mocha', 'hot-chocolate', 'iced-latte']),
  winter: byId(['chai-latte', 'matcha-latte', 'hot-chocolate', 'cappuccino', 'snowy-matcha', 'ube-latte', 'peppermint-mocha', 'mocha']),
};

// Juju's own drink. She picks the base, hot or iced, and a syrup, and gives it a name.
export type Base = 'matcha' | 'coffee' | 'ube' | 'chocolate' | 'strawberry' | 'chai';
export type Sweet = 'none' | 'caramel' | 'honey' | 'peppermint' | 'rose' | 'lavender';
export type Custom = { name: string; base: Base; iced: boolean; sweet: Sweet };

export const BASES: Record<Base, { label: string; mixed: string }> = {
  matcha: { label: 'Matcha', mixed: 'matcha-milk' },
  coffee: { label: 'Coffee', mixed: 'coffee-milk' },
  ube: { label: 'Ube', mixed: 'ube-milk' },
  chocolate: { label: 'Chocolate', mixed: 'cocoa-milk' },
  strawberry: { label: 'Strawberry', mixed: 'straw-milk' },
  chai: { label: 'Chai', mixed: 'chai-milk' },
};
export const SWEETS: Record<Sweet, { label: string; color: string }> = {
  none: { label: 'No syrup', color: 'milk' },
  caramel: { label: 'Caramel', color: 'caramel' },
  honey: { label: 'Honey', color: 'honey' },
  peppermint: { label: 'Peppermint', color: 'peppermint' },
  rose: { label: 'Rose', color: 'rose' },
  lavender: { label: 'Lavender', color: 'lavender' },
};

export function customDrink(c: Custom): Drink {
  const steps: Step[] = [];
  const base: Record<Base, { steps: Step[]; amount: number }> = {
    matcha: { steps: [scoop('Scoop the matcha', 'matcha-deep', 'bowl'), whisk], amount: 0.24 },
    coffee: { steps: [brew], amount: 0.2 },
    ube: { steps: [scoop('Add the ube', 'ube')], amount: 0.14 },
    chocolate: { steps: [scoop('Add the cocoa', 'cocoa', 'glass', 2, 0.14)], amount: 0.14 },
    strawberry: { steps: [fruit('Spoon in the strawberries', 'strawberry', 'glass')], amount: 0.2 },
    chai: { steps: [scoop('Add the chai spice', 'chai', 'glass', 2, 0.12)], amount: 0.12 },
  };
  const b = base[c.base];
  const matcha = c.base === 'matcha';
  if (matcha) steps.push(...b.steps);
  if (c.iced) steps.push(ice());
  if (!matcha) steps.push(...b.steps);
  const syrup = c.sweet !== 'none' ? 0.05 : 0;
  if (syrup) steps.push(pump(`Add the ${SWEETS[c.sweet].label.toLowerCase()} syrup`, SWEETS[c.sweet].color));
  const milk = Math.max(0.3, 0.78 - b.amount - syrup);
  if (c.iced) steps.push(pour('Pour the cold milk', milk));
  else steps.push(steam, pour('Pour the warm milk', milk));
  if (matcha) steps.push(pour('Pour the matcha over', b.amount, 'matcha', 'bowl'));
  else steps.push(stir('Stir it together'));
  steps.push(c.iced ? finish(['cream', 'berries', 'mint', 'drizzle', 'sprinkles', 'sugarheart']) : art);
  const name = c.name.trim() || 'Juju special';
  return {
    id: 'custom',
    name,
    mixed: BASES[c.base].mixed,
    foam: 'milk',
    steps,
    orders: [
      `One ${name}, please. The house special, invented by the cutest barista in town.`,
      `Your famous ${name}, please. Everyone is talking about it.`,
      `One ${name}. I have been thinking about it all week.`,
    ],
  };
}

export const allDrinks: Drink[] = [...drinks, ...winterDrinks, ...seasonalDrinks];

// Tchipo's puppuccino, for his rare visits. Just milk and cream: no coffee for dogs.
export const puppuccino: Drink = {
  id: 'puppuccino', name: 'Tchipo\'s puppuccino', mixed: 'milk', foam: 'milk',
  steps: [
    pour('Pour a little warm milk', 0.3),
    { kind: 'scoop', title: 'Add the whipped cream', hint: 'Three dollops, one tap each.', button: 'Add a dollop', into: 'glass', item: 'powder', color: 'white', count: 3, amount: 0.36 },
    { kind: 'choose', title: 'Add a little treat', hint: 'Tchipo is watching very closely.', options: ['cream', 'sugarheart', 'sprinkles', 'berries'], multi: true },
  ],
  orders: ['Woof.'],
};
