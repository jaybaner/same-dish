# Same Dish

**Keep the dish. Change one thing.**

Pick what you are about to eat. Same Dish shows the one change that makes the biggest difference, and gives you the words to order it.

**[Try it in your browser](https://jaybaner.github.io/same-dish/app/)** (nothing to install) · [Website](https://jaybaner.github.io/same-dish/) · [How the numbers work](https://jaybaner.github.io/same-dish/method.html)

> Chicken shawarma, about 880 calories.
> **Half the garlic sauce**, about 740.
> Say this: "Chicken shawarma, half the garlic sauce please."

## Why another food app

Most calorie apps ask you to log a meal after you have eaten it. By then you cannot change it. This one is for the minute before you order.

- 37 dishes, from karak and mandi to ramen and carbonara
- Two or three changes for each, biggest difference first
- Works offline. No account, no ads, no tracking, no AI guessing
- Never asks your weight and sets no targets. You can turn the calorie numbers off

## Where the numbers come from

Each dish is a list of ingredients in [`src/dishes.ts`](src/dishes.ts) with typical amounts that we chose. Calories per 100 g come from the USDA National Nutrient Database, Release 28, in [`src/foods.ts`](src/foods.ts). The app adds them up and rounds to the nearest 10.

Real portions vary, so your plate could be a few hundred calories away. Trust the difference more than the total. No dietitian has reviewed the dishes yet. If you are one and would like to, please open an issue.

This is general information, not medical advice.

## Add your dish

Copy an entry in `src/dishes.ts`, change the ingredients, and add two changes that keep the dish recognisable. Then run `npm test`. The tests reject a change that saves almost nothing or removes more than half the meal.

## Run it

```bash
npm install
npm test
npx expo start            # scan the code with an iPhone, or press w for the browser
node scripts/build_site.mjs   # rebuild the website in docs/
```

Built with Expo and React Native. App Store files are in [`store/`](store/).

MIT licence. Made by [Jay Banerjee](https://www.linkedin.com/in/jaybanerjee1/), built with Claude.
