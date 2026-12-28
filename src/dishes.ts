import { FOODS } from './foods.ts';

export type Food = string;
export type Change = {
  /** What changes, in a few words. */
  title: string;
  /** What to say when ordering or cooking. */
  say: string;
  /** Why the dish still tastes like itself. */
  why: string;
  /** New gram amounts for the ingredients that change. */
  set: Record<Food, number>;
};
export type Dish = {
  id: string;
  name: string;
  emoji: string;
  group: 'Middle Eastern' | 'South Asian' | 'Fast food' | 'Pasta and salads' | 'East Asian' | 'Breakfast' | 'Drinks';
  /** Other words people search for. */
  also?: string;
  serving: string;
  /** Typical amounts in grams, as eaten. */
  parts: Record<Food, number>;
  changes: Change[];
};

const d = (
  id: string, name: string, emoji: string, group: Dish['group'], serving: string,
  parts: Dish['parts'], changes: [string, string, string, Dish['parts']][], also?: string,
): Dish => ({ id, name, emoji, group, serving, parts, also, changes: changes.map(([title, say, why, set]) => ({ title, say, why, set })) });

export const DISHES: Dish[] = [
  d('chicken-shawarma', 'Chicken shawarma', '🌯', 'Middle Eastern', '1 wrap',
    { pita: 90, chickenThigh: 120, mayo: 40, fries: 30, tomato: 20, oil: 5 },
    [
      ['Half the garlic sauce', 'Chicken shawarma, half the garlic sauce please.', 'You still get garlic in every bite. The pickles and chicken do the rest.', { mayo: 20 }],
      ['Skip the fries inside', 'Chicken shawarma, no fries inside, extra pickles please.', 'Pickles keep the crunch and the salt.', { fries: 0 }],
    ], 'wrap doner gyro toum'),
  d('falafel-wrap', 'Falafel wrap', '🥙', 'Middle Eastern', '1 wrap',
    { pita: 90, falafel: 100, tahini: 30, tomato: 40, cucumber: 30, romaine: 20 },
    [
      ['Half the tahini, extra lemon', 'Falafel wrap, light tahini and extra lemon please.', 'Lemon keeps it from tasting dry.', { tahini: 15 }],
      ['One less falafel, more salad', 'Falafel wrap with one less falafel and extra salad please.', 'The salad fills the gap, so the wrap is just as big.', { falafel: 75, tomato: 60, cucumber: 50 }],
    ], 'sandwich'),
  d('hummus-bread', 'Hummus and bread', '🫓', 'Middle Eastern', '1 bowl, 2 breads',
    { hummus: 200, oliveOil: 20, pita: 120 },
    [
      ['Ask for half the oil on top', 'Hummus with just a little olive oil on top please.', 'The hummus already has tahini, so it stays creamy.', { oliveOil: 7 }],
      ['Trade one bread for cucumber', 'Hummus with one bread and a plate of cucumber please.', 'Cucumber scoops just as well, and it crunches.', { pita: 60, cucumber: 120 }],
    ], 'dip mezze'),
  d('chicken-mandi', 'Chicken mandi', '🍗', 'Middle Eastern', '1 plate',
    { rice: 350, chickenThigh: 180, ghee: 25 },
    [
      ['Three quarters of the rice', 'Chicken mandi with a bit less rice and extra tomato sauce please.', 'The chicken and spice are the point. The tomato sauce keeps it moist.', { rice: 260, tomatoSauce: 40 }],
      ['Chicken grilled, not basted in ghee', 'Chicken mandi with grilled chicken and no extra ghee please.', 'The rice still carries the smoke and spice.', { ghee: 14 }],
    ], 'kabsa machboos rice'),
  d('cheese-manakish', 'Cheese manakish', '🫓', 'Middle Eastern', '1 large',
    { pita: 130, mozzarella: 90, oliveOil: 10 },
    [
      ['Half cheese, half zaatar', 'Manakish, half cheese and half zaatar please.', 'You get both favourites, and the zaatar side is full of flavour.', { mozzarella: 45, oliveOil: 14 }],
      ['Fill it with tomato and mint', 'Cheese manakish, lighter on the cheese, with tomato, cucumber and mint please.', 'The fresh side cuts through the salt of the cheese.', { mozzarella: 65, tomato: 50, cucumber: 40 }],
    ], 'manaeesh zaatar flatbread'),
  d('lamb-kofta', 'Lamb kofta plate', '🍖', 'Middle Eastern', '1 plate',
    { lambMince: 180, rice: 200, hummus: 60, pita: 60, tomato: 50 },
    [
      ['Rice or bread, not both', 'Lamb kofta with rice, no bread, extra grilled tomato please.', 'One starch is enough to catch the juices.', { pita: 0, tomato: 100 }],
      ['Swap half the rice for salad', 'Lamb kofta with half rice and half salad please.', 'Something sharp and cold is what kofta wants anyway.', { rice: 100, tomato: 100, cucumber: 80 }],
    ], 'kebab kabab mixed grill'),

  d('butter-chicken', 'Butter chicken and naan', '🍛', 'South Asian', '1 bowl, 1 naan',
    { chickenThigh: 150, tomatoSauce: 120, cream: 50, butter: 20, naan: 110 },
    [
      ['Half a naan', 'Butter chicken with one naan to share please.', 'Half is plenty for the sauce, and the sauce is why you ordered it.', { naan: 55 }],
      ['Home cook? Swap half the cream for yogurt', 'Use half the cream and stir in yogurt off the heat.', 'Yogurt keeps it silky with a little tang.', { cream: 25, yogurt: 40 }],
    ], 'murgh makhani tikka masala curry'),
  d('chicken-biryani', 'Chicken biryani', '🍚', 'South Asian', '1 plate',
    { rice: 350, chickenThigh: 130, oil: 18, ghee: 10, yogurt: 50 },
    [
      ['Less rice, more raita', 'Chicken biryani, a smaller scoop of rice and extra raita please.', 'Raita adds the cool contrast that makes biryani work.', { rice: 250, yogurt: 110 }],
      ['Leave the oily bottom layer', 'Biryani from the top of the pot please.', 'The top is fluffier. Most of the fat sinks.', { oil: 9, ghee: 6 }],
    ], 'biriyani rice'),
  d('dal-rice', 'Dal and rice', '🥣', 'South Asian', '1 bowl, 1 cup rice',
    { lentils: 220, rice: 200, ghee: 15, onion: 30 },
    [
      ['Tadka with one spoon of ghee, not three', 'Dal with a light tadka please.', 'The cumin and garlic carry the smell. A teaspoon of ghee is enough to bloom them.', { ghee: 5 }],
      ['More dal, less rice', 'Extra dal and a small rice please.', 'It eats like a thick soup and keeps you full.', { rice: 120, lentils: 270 }],
    ], 'daal lentil tadka'),
  d('paneer-butter-masala', 'Paneer butter masala', '🧈', 'South Asian', '1 bowl, 2 rotis',
    { freshCheese: 110, tomatoSauce: 130, cream: 40, butter: 20, wholeBread: 80 },
    [
      ['Half the butter and cream', 'Paneer butter masala, light on the butter and cream please.', 'The tomato and paneer still make it rich.', { butter: 10, cream: 20 }],
      ['Trade some paneer for peas', 'Paneer masala with peas please.', 'You get sweetness, and paneer in most bites.', { freshCheese: 75, lentils: 50 }],
    ], 'makhani cottage cheese'),
  d('chole', 'Chole and rice', '🫘', 'South Asian', '1 bowl, 1 cup rice',
    { chickpeas: 200, tomatoSauce: 80, oil: 20, rice: 200 },
    [
      ['Cook it with half the oil', 'Chole with less oil please.', 'The chickpeas thicken the sauce on their own.', { oil: 10 }],
      ['Half the rice, add onion and lemon', 'Chole with a small rice, raw onion and lemon please.', 'Onion and lemon wake the whole bowl up.', { rice: 100, onion: 40 }],
    ], 'chana masala chickpea curry'),

  d('cheeseburger-meal', 'Cheeseburger, fries and cola', '🍔', 'Fast food', '1 meal',
    { bun: 60, beefPatty: 110, americanCheese: 20, mayo: 15, fries: 115, cola: 400 },
    [
      ['Small fries', 'Cheeseburger meal with small fries please.', 'The first handful is the best one.', { fries: 70 }],
      ['Swap the cola for zero or water', 'Cheeseburger meal with a zero cola please.', 'Same fizz, same burger.', { cola: 0, dietCola: 400 }],
      ['No mayo, extra pickles and mustard', 'Cheeseburger, no mayo, extra pickles and mustard please.', 'Mustard is sharper, so it stands up to the beef.', { mayo: 0 }],
    ], 'hamburger combo mcdonalds'),
  d('fried-chicken-meal', 'Fried chicken and fries', '🍗', 'Fast food', '3 pieces, fries, dip',
    { friedChicken: 210, fries: 115, mayo: 25 },
    [
      ['Dip less: hot sauce for the mayo dip', 'Fried chicken with hot sauce, no mayo dip please.', 'Heat and vinegar cut through the crust better than mayo does.', { mayo: 0 }],
      ['Swap the fries for slaw or corn', 'Fried chicken with a corn or salad side please.', 'You keep all the crunch that matters.', { fries: 0, cabbage: 100, mayo: 30 }],
    ], 'broast kfc'),
  d('pepperoni-pizza', 'Pepperoni pizza', '🍕', 'Fast food', '3 slices',
    { pizzaPepperoni: 330 },
    [
      ['Two slices and a salad', 'Two slices of pepperoni and a side salad with vinegar please.', 'Eat the salad first. The third slice is usually habit.', { pizzaPepperoni: 220, romaine: 80, tomato: 50, vinaigrette: 10 }],
      ['Make it plain cheese', 'Cheese pizza with chilli flakes please.', 'Chilli flakes give you the kick.', { pizzaPepperoni: 0, pizzaCheese: 330 }],
    ], 'slice'),
  d('burrito-bowl', 'Chicken burrito bowl', '🥗', 'Fast food', '1 bowl',
    { rice: 180, chickenThigh: 120, blackBeans: 100, cheddar: 30, sourCream: 45, avocado: 60, tomato: 50 },
    [
      ['Cheese or sour cream, not both', 'Burrito bowl, no cheese, extra salsa please.', 'The avocado is already creamy.', { cheddar: 0, tomato: 90 }],
      ['Half the rice, extra beans', 'Burrito bowl, half rice, extra beans please.', 'Beans hold the sauce just as well.', { rice: 90, blackBeans: 130 }],
    ], 'chipotle mexican'),
  d('club-sandwich', 'Club sandwich and fries', '🥪', 'Fast food', '1 sandwich, fries',
    { bread: 100, turkey: 80, bacon: 20, mayo: 30, eggFried: 50, fries: 100, tomato: 40 },
    [
      ['Side salad for the fries', 'Club sandwich with a side salad instead of fries please.', 'A club is already a big sandwich.', { fries: 0, romaine: 60, vinaigrette: 10 }],
      ['Mustard for the mayo', 'Club sandwich with mustard, no mayo please.', 'The egg and tomato keep it from being dry.', { mayo: 0 }],
    ], 'toastie'),
  d('nuggets-meal', 'Chicken tenders and fries', '🍟', 'Fast food', '4 tenders, fries, dip',
    { chickenTenders: 160, fries: 115, mayo: 20 },
    [
      ['Ketchup or hot sauce for the creamy dip', 'Tenders with hot sauce, no creamy dip please.', 'The coating has plenty of fat. The dip only needs to be sharp.', { mayo: 0, tomatoSauce: 30 }],
      ['Small fries', 'Tenders with small fries please.', 'They are hot for the same ten minutes either way.', { fries: 70 }],
    ], 'nuggets strips'),

  d('carbonara', 'Spaghetti carbonara', '🍝', 'Pasta and salads', '1 plate',
    { pasta: 280, bacon: 35, eggPoached: 60, parmesan: 30, cream: 40 },
    [
      ['Make it without cream', 'Carbonara the Roman way, no cream please.', 'The original has none. Egg and pasta water make the sauce.', { cream: 0 }],
      ['A smaller bowl and a side salad', 'A starter size carbonara and a green salad please.', 'It is so rich that the last third is hard work.', { pasta: 200, bacon: 25, eggPoached: 45, parmesan: 22, cream: 28, romaine: 80, vinaigrette: 10 }],
    ], 'pasta spaghetti'),
  d('alfredo', 'Chicken alfredo', '🍝', 'Pasta and salads', '1 plate',
    { pasta: 280, chickenBreast: 100, cream: 100, butter: 20, parmesan: 30 },
    [
      ['Half the sauce', 'Chicken alfredo, light on the sauce please.', 'It should coat the pasta. Most plates have a pool left at the end.', { cream: 50, butter: 10 }],
      ['Trade some pasta for broccoli', 'Chicken alfredo with less pasta and extra broccoli please.', 'Broccoli catches the sauce in its florets.', { pasta: 190, broccoli: 120 }],
    ], 'fettuccine white sauce'),
  d('bolognese', 'Spaghetti bolognese', '🍝', 'Pasta and salads', '1 plate',
    { pasta: 300, beefPatty: 110, tomatoSauce: 150, oliveOil: 12, parmesan: 15 },
    [
      ['Less pasta, same sauce', 'Bolognese with a smaller pasta and the full sauce please.', 'More sauce in every forkful.', { pasta: 200 }],
      ['Home cook? Swap half the beef for lentils', 'Use half beef and half cooked lentils.', 'Lentils take on the sauce, and most people do not notice.', { beefPatty: 55, lentils: 70 }],
    ], 'spag bol pasta'),
  d('caesar-salad', 'Chicken Caesar salad', '🥗', 'Pasta and salads', '1 large bowl',
    { romaine: 150, chickenBreast: 120, caesar: 60, parmesan: 20, croutons: 30 },
    [
      ['Dressing on the side, use half', 'Chicken Caesar, dressing on the side please.', 'Toss it yourself and half covers every leaf.', { caesar: 30 }],
      ['Skip the croutons', 'Chicken Caesar, no croutons, extra parmesan please.', 'Parmesan brings the salty bite.', { croutons: 0, parmesan: 25 }],
    ], 'cesar'),

  d('pad-thai', 'Shrimp pad thai', '🍜', 'East Asian', '1 plate',
    { riceNoodles: 280, shrimp: 90, oil: 25, sugar: 20, peanuts: 25, eggFried: 50 },
    [
      ['Half noodles, extra bean sprouts', 'Pad thai, half the noodles and extra bean sprouts please.', 'Sprouts have the same long, slippery bite.', { riceNoodles: 160, cabbage: 100 }],
      ['Ask for less oil', 'Pad thai with less oil please.', 'Lime and peanuts carry the flavour.', { oil: 13 }],
    ], 'thai noodles'),
  d('fried-rice', 'Egg fried rice', '🍳', 'East Asian', '1 plate',
    { rice: 320, eggFried: 80, oil: 25, soySauce: 15 },
    [
      ['Cook it with half the oil', 'Egg fried rice with less oil please.', 'Cold rice and a hot pan matter more than oil.', { oil: 12 }],
      ['Swap a third of the rice for vegetables', 'Egg fried rice with extra vegetables please.', 'You get more crunch and a fuller plate.', { rice: 210, cabbage: 60, broccoli: 60 }],
    ], 'chinese nasi goreng'),
  d('ramen', 'Pork ramen', '🍜', 'East Asian', '1 bowl',
    { eggNoodles: 260, porkRoast: 90, eggPoached: 50, oil: 20, soySauce: 30 },
    [
      ['Leave the broth', 'Finish the noodles and toppings, and leave most of the broth.', 'The fat floats on top. You have already had the flavour.', { oil: 8 }],
      ['Half noodles, extra greens', 'Ramen with half noodles and extra greens please.', 'Greens soak up broth like noodles do.', { eggNoodles: 140, cabbage: 100 }],
    ], 'noodle soup tonkotsu'),
  d('thai-green-curry', 'Thai green curry and rice', '🍛', 'East Asian', '1 bowl, 1 cup rice',
    { coconutMilk: 200, chickenThigh: 120, rice: 200, oil: 8, broccoli: 50 },
    [
      ['Leave a third of the sauce', 'Spoon the curry over the rice, and leave the last of the sauce.', 'Most of it is coconut milk. The chicken is already coated.', { coconutMilk: 130 }],
      ['Half the rice', 'Green curry with a small rice please.', 'More curry per spoonful.', { rice: 100 }],
    ], 'coconut'),
  d('teriyaki-salmon', 'Teriyaki salmon bowl', '🍣', 'East Asian', '1 bowl',
    { salmon: 130, rice: 250, teriyaki: 60, mayo: 20, avocado: 40, cucumber: 40 },
    [
      ['Skip the spicy mayo', 'Teriyaki salmon bowl, no mayo, extra ginger please.', 'Salmon and avocado are rich on their own.', { mayo: 0 }],
      ['Half the rice, extra cucumber', 'Teriyaki salmon with half rice and extra cucumber please.', 'It is closer to how a sushi bar would balance it.', { rice: 130, cucumber: 100 }],
    ], 'poke sushi bowl'),

  d('pancakes', 'Pancakes with syrup', '🥞', 'Breakfast', '3 pancakes',
    { pancakes: 230, pancakeSyrup: 80, butter: 15 },
    [
      ['Syrup on the side, dip each bite', 'Pancakes with the syrup on the side please.', 'Dipping puts syrup on your tongue. Pouring puts it in the pancake.', { pancakeSyrup: 35 }],
      ['Two pancakes and berries', 'Two pancakes with berries please.', 'Warm berries make their own syrup.', { pancakes: 153, blueberries: 80 }],
    ], 'stack maple'),
  d('granola-yogurt', 'Granola and yogurt', '🥣', 'Breakfast', '1 bowl',
    { granola: 90, yogurt: 200, honey: 20 },
    [
      ['Use granola as the topping', 'Yogurt with a small handful of granola on top please.', 'It stays crunchy, and you taste it more.', { granola: 40, strawberries: 80 }],
      ['Fruit for the honey', 'Granola and yogurt with fruit, no honey please.', 'Granola is already sweetened.', { honey: 0, strawberries: 40 }],
    ], 'parfait muesli'),
  d('avocado-toast', 'Avocado toast and eggs', '🥑', 'Breakfast', '2 slices, 2 eggs',
    { bread: 90, avocado: 120, eggFried: 100, oliveOil: 8 },
    [
      ['Poach the eggs, skip the oil', 'Avocado toast with poached eggs and no added oil please.', 'The yolk becomes the sauce.', { eggFried: 0, eggPoached: 100, oliveOil: 0 }],
      ['Open sandwich: one slice, same toppings', 'Avocado toast on one slice please.', 'Piled high, it is the topping you came for.', { bread: 45 }],
    ], 'smashed avo'),
  d('bagel', 'Bagel and cream cheese', '🥯', 'Breakfast', '1 bagel',
    { bagel: 105, creamCheese: 50 },
    [
      ['Half the cream cheese, add tomato', 'Bagel with a thin layer of cream cheese and tomato please.', 'Tomato and pepper make a thin layer taste like more.', { creamCheese: 25, tomato: 50 }],
      ['Ask for it scooped', 'A scooped bagel with cream cheese please.', 'You keep the chewy crust.', { bagel: 78 }],
    ], 'philadelphia'),
  d('full-breakfast', 'Full cooked breakfast', '🍳', 'Breakfast', '1 plate',
    { eggFried: 100, sausage: 90, bacon: 30, bread: 80, butter: 15, tomatoSauce: 100 },
    [
      ['Sausage or bacon, not both', 'Full breakfast with bacon, no sausage, extra mushrooms please.', 'Mushrooms bring the savoury back.', { sausage: 0 }],
      ['Dry toast for the yolk', 'Full breakfast with dry toast please.', 'The egg yolk is better than butter.', { butter: 0 }],
    ], 'english fry up'),
  d('peanut-butter-toast', 'Peanut butter banana toast', '🍞', 'Breakfast', '2 slices',
    { wholeBread: 80, peanutButter: 45, banana: 100, honey: 14 },
    [
      ['Skip the honey', 'Let the ripe banana be the sweet part.', 'Warm banana tastes like jam.', { honey: 0 }],
      ['Spread it thin', 'One level tablespoon per slice.', 'Hot toast melts it, so thin covers the whole slice.', { peanutButter: 30 }],
    ], 'pb'),

  d('latte', 'Large latte with syrup', '☕️', 'Drinks', '470 ml',
    { milk: 400, espresso: 60, sugar: 24 },
    [
      ['One pump of syrup, not three', 'Large latte with one pump of syrup please.', 'Milk is naturally sweet once it is steamed.', { sugar: 8 }],
      ['Go one size down', 'A medium latte with syrup please.', 'Same coffee, stronger taste.', { milk: 280, sugar: 18 }],
    ], 'coffee vanilla starbucks cappuccino'),
  d('caramel-frappe', 'Caramel frappe', '🧋', 'Drinks', '470 ml',
    { milk: 220, espresso: 30, sugar: 45, whip: 40, caramel: 20 },
    [
      ['No whipped cream, keep the caramel', 'Caramel frappe, no whip, keep the caramel please.', 'The drizzle is the flavour. The cream just melts.', { whip: 0 }],
      ['Half the syrup', 'Caramel frappe with half the syrup please.', 'You can finally taste the coffee.', { sugar: 24 }],
    ], 'frappuccino iced coffee'),
  d('karak', 'Karak tea', '🫖', 'Drinks', '2 cups',
    { evapMilk: 160, sugar: 28 },
    [
      ['Half the sugar', 'Karak with less sugar please.', 'Cardamom and strong tea still come through.', { sugar: 14 }],
      ['One cup, not two', 'One karak please.', 'Drink it hot and slowly.', { evapMilk: 80, sugar: 14 }],
    ], 'chai masala tea'),
  d('bubble-tea', 'Milk bubble tea', '🧋', 'Drinks', '500 ml',
    { milk: 180, sugar: 40, tapioca: 35 },
    [
      ['Ask for 30% sugar', 'Milk tea with pearls, 30% sugar please.', 'Pearls sit in syrup, so they bring sweetness with them.', { sugar: 14 }],
      ['Half the pearls', 'Milk tea with half pearls please.', 'Enough to chew to the end of the cup.', { tapioca: 17 }],
    ], 'boba'),
  d('mango-lassi', 'Mango lassi', '🥭', 'Drinks', '350 ml',
    { yogurt: 200, mango: 120, sugar: 28 },
    [
      ['No added sugar, riper mango', 'Mango lassi with no added sugar please.', 'A ripe mango does the job alone.', { sugar: 0 }],
      ['Half sugar, pinch of cardamom', 'Mango lassi with half the sugar and cardamom please.', 'Cardamom makes it taste sweeter than it is.', { sugar: 14 }],
    ], 'smoothie milkshake'),
];

export const kcal = (parts: Record<Food, number>) =>
  Object.entries(parts).reduce((sum, [food, grams]) => sum + (grams * FOODS[food][2]) / 100, 0);

/** Portions vary, so nothing is shown more precisely than the nearest 10. */
export const round10 = (n: number) => Math.round(n / 10) * 10;

export type Result = { change: Change; index: number; before: number; after: number; saved: number };

/** Every change for a dish, biggest difference first. */
export function results(dish: Dish): Result[] {
  const before = round10(kcal(dish.parts));
  return dish.changes
    .map((change, index) => {
      const after = round10(kcal({ ...dish.parts, ...change.set }));
      return { change, index, before, after, saved: before - after };
    })
    .sort((a, b) => b.saved - a.saved);
}

/** For people who would rather not see numbers. */
export const inWords = (r: Result) => {
  const share = r.saved / r.before;
  return share >= 0.25 ? 'A big difference' : share >= 0.12 ? 'A good difference' : 'A small difference';
};

const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g, '');
export function search(query: string, list: Dish[] = DISHES): Dish[] {
  const words = plain(query).split(' ').filter(Boolean);
  if (!words.length) return list;
  return list.filter((x) => {
    const text = plain(`${x.name} ${x.group} ${x.also ?? ''}`);
    return words.every((w) => text.includes(w));
  });
}
