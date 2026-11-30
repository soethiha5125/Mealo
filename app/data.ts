export type Ingredient = {
  name: string;
  quantity: number;
  unit: string;
  alternative?: string;
};

export type Recipe = {
  id: string;
  name: string;
  burmese?: string;
  description: string;
  cuisine: "Myanmar" | "Thai" | "Japanese" | "Korean" | "Indian" | "Western";
  category: "Breakfast" | "Lunch" | "Dinner";
  minutes: number;
  cost: number;
  image: string;
  ingredients: Ingredient[];
  steps: string[];
  note?: string;
};

const recipeExtras: Record<string, Ingredient[]> = {
  "mohinga-bowl": [{ name: "Egg", quantity: 1, unit: "pc" }, { name: "Ginger", quantity: 8, unit: "g" }],
  "tofu-toast": [{ name: "Tomato", quantity: 1, unit: "pc" }],
  "banana-oats": [{ name: "Roasted peanuts", quantity: 12, unit: "g" }],
  "egg-paratha": [{ name: "Tomato", quantity: 1, unit: "pc" }],
  "chickpea-salad": [{ name: "Lime", quantity: 0.5, unit: "pc" }],
  "sweet-potato": [{ name: "Seasonal fruit", quantity: 1, unit: "pc" }],
  "chicken-larb": [{ name: "Lime", quantity: 0.5, unit: "pc" }, { name: "Fish sauce", quantity: 1, unit: "tsp" }, { name: "Ginger", quantity: 8, unit: "g" }],
  "japanese-egg": [{ name: "Soy sauce", quantity: 1, unit: "tsp" }],
  "japanese-chicken": [{ name: "Soy sauce", quantity: 1, unit: "tsp" }, { name: "Ginger", quantity: 8, unit: "g" }],
  "korean-tofu": [{ name: "Sesame seeds", quantity: 1, unit: "tsp" }, { name: "Soy sauce", quantity: 1, unit: "tsp" }],
  "chickpea-curry": [{ name: "Coconut milk", quantity: 50, unit: "ml", alternative: "Use water for a lighter curry." }],
  "pumpkin-tofu": [{ name: "Coconut milk", quantity: 60, unit: "ml", alternative: "Use a little water and extra pumpkin." }],
  "korean-chicken": [{ name: "Soy sauce", quantity: 1, unit: "tsp" }, { name: "Ginger", quantity: 8, unit: "g" }, { name: "Sesame seeds", quantity: 1, unit: "tsp" }],
  "eggplant-chicken": [{ name: "Tomato", quantity: 1, unit: "pc" }],
  "chicken-potato": [{ name: "Tomato", quantity: 1, unit: "pc" }],
  "noodle-egg-soup": [{ name: "Ginger", quantity: 8, unit: "g" }, { name: "Spring onion", quantity: 1, unit: "stalk" }, { name: "Garlic", quantity: 1, unit: "clove" }],
  "tofu-breakfast-salad": [{ name: "Lime", quantity: 0.5, unit: "pc" }, { name: "Roasted peanuts", quantity: 10, unit: "g" }, { name: "Seasonal greens", quantity: 50, unit: "g" }],
  "banana-peanut-toast": [{ name: "Peanut butter", quantity: 1, unit: "tbsp" }],
  "thai-basil-chicken": [{ name: "Soy sauce", quantity: 1, unit: "tsp" }],
  "eggplant-lentil-bowl": [{ name: "Lime", quantity: 0.25, unit: "pc" }],
  "fish-tomato-stew": [{ name: "Ginger", quantity: 8, unit: "g" }],
  "egg-potato-curry": [{ name: "Curry powder", quantity: 1, unit: "tsp", alternative: "Use turmeric and black pepper if available." }],
  "thai-noodle-tofu": [{ name: "Soy sauce", quantity: 1, unit: "tsp" }],
};

const cookingSteps: Record<string, string[]> = {
  "mohinga-bowl": ["Rinse the rice and cook it in the rice cooker. Bring 300 ml water, sliced ginger, and bruised lemongrass to a simmer in a pot.", "Add the fish and simmer gently until opaque and flaky. Remove any bones; season the broth with salt.", "Boil the egg in the pot for 9 minutes, cool, peel, and halve it. Add greens to the broth for the last minute.", "Serve the fish broth and egg over a small scoop of rice with lime."],
  "tofu-toast": ["Slice the Shan tofu and tomato. Warm the bread in a dry pan until lightly crisp.", "Add a teaspoon of oil to the pan and brown the tofu on both sides.", "Season with salt and pepper; add the tomato for the last minute to soften.", "Pile the warm tofu and tomato onto toast. Serve with any fresh greens you have."],
  "banana-oats": ["Add the oats and 200 ml water to a small pot.", "Simmer gently for 5–7 minutes, stirring until creamy. Add a splash more water if needed.", "Slice the banana and roughly crush the roasted peanuts.", "Top the oats with banana and peanuts. Add a pinch of salt if you like."],
  "egg-paratha": ["Warm the paratha in a dry pan, turning once; set it aside.", "Beat the eggs with a pinch of salt. Dice the tomato.", "Add a little oil to the pan; cook the tomato for 2 minutes, then pour in the eggs and stir gently until just set.", "Serve the soft tomato eggs with the warm paratha."],
  "chickpea-salad": ["Use cooked chickpeas, or simmer soaked chickpeas until tender and drain well.", "Warm the chickpeas briefly in a pan with a teaspoon of oil, or leave them cool.", "Dice the cucumber and squeeze lime over it. Season with salt and pepper.", "Toss the chickpeas with cucumber and lime. Serve with greens."],
  "japanese-egg": ["Rinse the rice and cook it in the rice cooker. Shred the cabbage.", "Beat the eggs with a pinch of salt. Cook the cabbage in a lightly oiled pan until just soft.", "Pour the eggs into the pan and fold gently until softly set.", "Serve the egg and cabbage over warm rice. Add soy sauce if it is in your pantry."],
  "sweet-potato": ["Scrub the sweet potato and cut it into chunks. Put it in a pot with enough water to cover.", "Simmer until a fork slides through easily, about 15–20 minutes. Boil the egg alongside for 9 minutes.", "Drain the potato; cool and peel the egg.", "Serve with seasonal fruit for a simple, filling breakfast."],
  "fish-tamarind": ["Rinse the rice and cook it in the rice cooker. Mix tamarind with 2 tablespoons warm water.", "Soften sliced onion and garlic in a pan with a teaspoon of oil.", "Add fish, tamarind water, and a splash of water. Cover and simmer until the fish is fully cooked.", "Add the greens for the last 2 minutes. Serve with rice and lime."],
  "chicken-larb": ["Rinse the rice and cook it in the rice cooker. Finely slice the cabbage and chicken.", "Cook the chicken in a pan with a splash of water, breaking it up, until fully cooked with no pink remaining.", "Stir in the cabbage, lime juice, and fish sauce; cook for 2 minutes and taste before adding salt.", "Serve warm over rice. Adjust with extra lime to taste."],
  "tofu-stirfry": ["Rinse the rice and cook it in the rice cooker. Drain and cube the tofu; wash and chop the greens.", "Pan-fry the tofu in a teaspoon of oil until golden on two sides.", "Add garlic and greens with a splash of water; stir-fry until the greens are tender.", "Serve with rice and a squeeze of lime."],
  "japanese-chicken": ["Rinse the rice and cook it in the rice cooker. Slice the chicken and onion; grate the ginger.", "Cook the chicken and onion in a pan with a splash of water and soy sauce until the chicken is fully cooked.", "Beat the egg, pour it over the chicken, cover, and cook until just set.", "Spoon over rice and finish with ginger."],
  "lentil-dal": ["Rinse the lentils. Simmer them in a pot with 250 ml water until soft, about 20 minutes.", "Soften onion and garlic in a little oil in a pan; add chopped tomatoes and cook until they break down.", "Stir the tomato mixture into the lentils; season with salt and pantry spices. Simmer for 5 minutes.", "Serve with rice and greens. Add lime to taste."],
  "korean-tofu": ["Rinse the rice and cook it in the rice cooker. Cube and pat dry the tofu; thinly slice the cucumber.", "Pan-fry the tofu with a teaspoon of oil until golden. Add soy sauce and a splash of water.", "Turn off the heat, toss the tofu with sesame seeds, and dress cucumber with lime and a pinch of salt.", "Serve the tofu and quick cucumber pickle over rice."],
  "tomato-egg": ["Rinse the rice and cook it in the rice cooker. Cut the tomatoes into wedges and beat the eggs.", "Soften onion and garlic in a little oil; add tomatoes and cook until juicy.", "Pour in the eggs and stir gently until just set. Add greens to wilt for the last minute.", "Serve straight away over rice."],
  "chickpea-curry": ["Rinse the rice and cook it in the rice cooker. Cut pumpkin into small cubes; use cooked chickpeas.", "Soften onion and garlic in a pot with a teaspoon of oil and a pinch of curry spices.", "Add pumpkin, chickpeas, coconut milk, and a splash of water. Cover and simmer until pumpkin is tender.", "Taste, season with salt and lime, and serve with rice."],
  "fish-steam": ["Rinse the rice and cook it in the rice cooker. Rub the fish with sliced ginger and a pinch of salt.", "Add a little water to a pot and set a heat-safe plate or rack above it. Bring to a steady simmer.", "Place the fish on the plate, cover, and steam until opaque and flaky, about 10–12 minutes.", "Serve with rice, greens, and lime. Check carefully for bones."],
  "chicken-soup": ["Rinse the rice and cook it in the rice cooker. Cut the chicken and cabbage into bite-size pieces.", "Add chicken, onion, garlic, and 400 ml water to a pot. Bring to a simmer and skim if needed.", "Cook gently until the chicken is fully cooked, then add cabbage and simmer until tender.", "Season with salt and pepper; serve the soup alongside rice."],
  "pumpkin-tofu": ["Rinse the rice and cook it in the rice cooker. Cube the pumpkin and tofu.", "Soften onion and garlic in a pot with a teaspoon of oil.", "Add pumpkin, coconut milk, and a splash of water. Cover and simmer until nearly tender.", "Add tofu and greens; simmer for 5 minutes. Season and serve with rice."],
  "eggplant-chicken": ["Rinse the rice and cook it in the rice cooker. Cut chicken and eggplant into bite-size pieces.", "Brown the chicken in a pan with a teaspoon of oil until nearly cooked through.", "Add garlic and eggplant with a splash of water. Cover and cook until the eggplant is soft and chicken is fully cooked.", "Season with salt and serve with rice and lime."],
  "korean-chicken": ["Rinse the rice and cook it in the rice cooker. Slice the chicken and cabbage; grate the ginger.", "Pan-cook the chicken with ginger and soy sauce, turning until fully cooked.", "Add cabbage with a splash of water, cover, and cook until tender-crisp.", "Serve over warm rice with a sprinkle of sesame seeds if available."],
  "lentil-soup": ["Rinse the lentils. Peel and dice the sweet potato; simmer both in a pot with 350 ml water.", "Cook gently for 20–25 minutes, stirring occasionally, until the lentils and potato are soft.", "Add greens and a pinch of salt; simmer for 2 more minutes. Mash a little potato to thicken.", "Finish with lime and serve warm. Add water if you prefer a thinner stew."],
  "chicken-potato": ["Rinse the rice and cook it in the rice cooker. Dice the potato and cut the chicken into small pieces.", "Brown the chicken in a covered pan with a teaspoon of oil, onion, and garlic.", "Add potato, tomato, and 100 ml water. Cover and simmer, stirring once, until potato is tender and chicken is fully cooked.", "Season to taste and serve with rice and greens."],
  "noodle-egg-soup": ["Bring 350 ml water, sliced ginger, and garlic to a simmer in a pot.", "Add rice noodles and cook until tender, following the packet time.", "Beat the egg and slowly drizzle it into the simmering soup while stirring. Add greens for the last minute.", "Season with salt and spring onion; serve hot with lime."],
  "tofu-breakfast-salad": ["Slice the Shan tofu and tomato; wash and dry the seasonal greens.", "Pan-sear tofu in a teaspoon of oil until golden on both sides.", "Toss the greens and tomato with lime juice and a pinch of salt.", "Top the salad with warm tofu and crushed roasted peanuts."],
  "banana-peanut-toast": ["Warm the bread in a dry pan until lightly crisp on both sides.", "Spread peanut butter over the warm toast.", "Slice the banana and arrange it on top.", "Serve straight away; use local roasted peanuts instead of peanut butter if preferred."],
  "thai-basil-chicken": ["Rinse the rice and cook it in the rice cooker. Thinly slice the chicken and garlic.", "Cook chicken and garlic in a hot pan with a teaspoon of oil until fully cooked.", "Add soy sauce, Thai basil, and a splash of water; stir until the basil wilts.", "Serve over rice with lime."],
  "eggplant-lentil-bowl": ["Rinse the rice and cook it in the rice cooker. Rinse the lentils and cube the eggplant.", "Simmer lentils in a pot with 250 ml water until almost soft, about 15 minutes.", "Pan-cook onion and garlic in a teaspoon of oil. Add eggplant and a splash of water; cover until tender.", "Stir in the lentils, season with salt and spices, and serve over rice with lime."],
  "fish-tomato-stew": ["Rinse the rice and cook it in the rice cooker. Cut the tomato into wedges and slice the ginger.", "Soften onion, garlic, and ginger in a pan with a teaspoon of oil.", "Add fish, tomato, and 100 ml water. Cover and simmer until the fish is opaque and fully cooked.", "Season with salt and serve with rice and greens."],
  "egg-potato-curry": ["Rinse the rice and cook it in the rice cooker. Boil the eggs in a pot for 9 minutes, then cool and peel.", "Dice the potato. Soften onion and garlic in a teaspoon of oil; stir in curry powder.", "Add potato and 150 ml water. Cover and simmer until tender, then add halved eggs and warm through.", "Taste, season with salt, and serve with rice and greens."],
  "thai-noodle-tofu": ["Cut the tofu into cubes and wash the greens. Bring a pot of water to a boil.", "Cook rice noodles until tender, then drain and set aside.", "Pan-fry tofu in a teaspoon of oil until golden; add greens, soy sauce, and a splash of water.", "Toss with noodles and finish with lime."],
};

function meal(
  id: string,
  name: string,
  description: string,
  cuisine: Recipe["cuisine"],
  category: Recipe["category"],
  minutes: number,
  cost: number,
  image: string,
  main: Ingredient,
  extra: Ingredient,
): Recipe {
  return {
    id,
    name,
    description,
    cuisine,
    category,
    minutes,
    cost,
    image,
    ingredients: [
      ...((category !== "Breakfast" && id !== "lentil-soup" && id !== "thai-noodle-tofu") || id === "mohinga-bowl" || id === "japanese-egg"
        ? [{ name: "Jasmine rice", quantity: 75, unit: "g" }]
        : []),
      ...(category !== "Breakfast"
        ? [
            { name: "Onion", quantity: 0.25, unit: "pc" },
            { name: "Garlic", quantity: 1, unit: "clove" },
            { name: "Cooking oil", quantity: 1, unit: "tsp" },
            { name: "Seasonal greens", quantity: 60, unit: "g" },
            { name: "Lime", quantity: 0.25, unit: "pc" },
          ]
        : []),
      main,
      extra,
      ...(recipeExtras[id] ?? []),
    ],
    steps: cookingSteps[id] ?? [
      `Rinse the rice if listed. Prepare the ${main.name.toLowerCase()} and ${extra.name.toLowerCase()}; slice or rinse any vegetables.`,
      `Cook the ${main.name.toLowerCase()} in a pan or pot with a little water or oil, using gentle heat until nearly done.`,
      `Add the ${extra.name.toLowerCase()} and any listed vegetables. Cook until tender and make sure meat or fish is fully cooked.`,
      "Taste and season with salt or pantry seasonings. Serve with the rice and lime if listed.",
    ],
    note: "Market-price estimate for one serving. No cilantro leaves.",
  };
}

export const recipes: Recipe[] = [
  meal("mohinga-bowl", "Light mohinga rice bowl", "Ginger-scented fish broth, egg and a little rice.", "Myanmar", "Breakfast", 25, 2300, "photo-1534080564583-6be75777b70a", { name: "Freshwater fish", quantity: 80, unit: "g", alternative: "Use a small local river fish." }, { name: "Lemongrass", quantity: 1, unit: "stalk", alternative: "Ginger and lime zest work in a pinch." }),
  meal("tofu-toast", "Chickpea tofu toast", "Golden Shan tofu with tomato on crisp toast.", "Myanmar", "Breakfast", 15, 1800, "photo-1525351484163-7529414344d8", { name: "Shan tofu", quantity: 100, unit: "g", alternative: "Firm chickpea tofu from a local market." }, { name: "Whole wheat bread", quantity: 2, unit: "slices", alternative: "Use local brown bread." }),
  meal("banana-oats", "Banana peanut oats", "Warm oats with banana and a little roasted peanut.", "Western", "Breakfast", 12, 1600, "photo-1517673132405-a56a62b18caf", { name: "Rolled oats", quantity: 45, unit: "g", alternative: "Use local rice flakes if oats are costly." }, { name: "Banana", quantity: 1, unit: "pc" }),
  meal("egg-paratha", "Egg and tomato paratha", "A flaky flatbread with a quick soft egg bhurji.", "Indian", "Breakfast", 20, 2000, "photo-1525351484163-7529414344d8", { name: "Egg", quantity: 2, unit: "pcs" }, { name: "Whole wheat flatbread", quantity: 1, unit: "pc", alternative: "A local chapati works well." }),
  meal("chickpea-salad", "Warm chickpea salad", "Lemon-dressed chickpeas with crunchy cucumber.", "Western", "Breakfast", 15, 1900, "photo-1512621776951-a57141f2eefd", { name: "Cooked chickpeas", quantity: 100, unit: "g", alternative: "Use cooked local beans." }, { name: "Cucumber", quantity: 0.5, unit: "pc" }),
  meal("japanese-egg", "Japanese-style egg rice", "A soft omelette over warm rice with greens.", "Japanese", "Breakfast", 15, 2100, "photo-1512058564366-18510be2db19", { name: "Egg", quantity: 2, unit: "pcs" }, { name: "Cabbage", quantity: 80, unit: "g" }),
  meal("sweet-potato", "Sweet potato & boiled egg", "A simple filling breakfast with seasonal fruit.", "Myanmar", "Breakfast", 25, 1700, "photo-1490645935967-10de6ba17061", { name: "Sweet potato", quantity: 180, unit: "g" }, { name: "Egg", quantity: 1, unit: "pc" }),
  meal("fish-tamarind", "Tamarind fish curry", "Tangy local fish with rice and quick greens.", "Myanmar", "Lunch", 30, 3400, "photo-1547592180-85f173990554", { name: "Freshwater fish", quantity: 120, unit: "g", alternative: "Choose an affordable local river fish." }, { name: "Tamarind", quantity: 1, unit: "tbsp", alternative: "A squeeze of lime gives a similar tang." }),
  meal("chicken-larb", "Ginger chicken larb bowl", "A bright, warm chicken and cabbage rice bowl.", "Thai", "Lunch", 25, 3800, "photo-1547592180-85f173990554", { name: "Chicken", quantity: 120, unit: "g" }, { name: "Cabbage", quantity: 100, unit: "g" }),
  meal("tofu-stirfry", "Shan tofu & greens stir-fry", "Crispy-edged tofu with garlic greens and rice.", "Myanmar", "Lunch", 20, 2900, "photo-1512621776951-a57141f2eefd", { name: "Shan tofu", quantity: 140, unit: "g", alternative: "Firm tofu is an easy local substitute." }, { name: "Water spinach", quantity: 100, unit: "g" }),
  meal("japanese-chicken", "Ginger chicken donburi", "Ginger-soy chicken with a soft egg over rice.", "Japanese", "Lunch", 25, 3900, "photo-1512058564366-18510be2db19", { name: "Chicken", quantity: 120, unit: "g" }, { name: "Egg", quantity: 1, unit: "pc" }),
  meal("lentil-dal", "Red lentil tomato dal", "Comforting lentils, tomato and rice with greens.", "Indian", "Lunch", 30, 2600, "photo-1547592180-85f173990554", { name: "Red lentils", quantity: 70, unit: "g", alternative: "Use local yellow split peas." }, { name: "Tomato", quantity: 2, unit: "pcs" }),
  meal("korean-tofu", "Korean-style tofu rice bowl", "Mild sesame tofu with a quick cucumber pickle.", "Korean", "Lunch", 25, 3300, "photo-1512621776951-a57141f2eefd", { name: "Firm tofu", quantity: 150, unit: "g" }, { name: "Cucumber", quantity: 1, unit: "pc" }),
  meal("tomato-egg", "Tomato egg & rice", "A home-style stir-fry with seasonal greens.", "Myanmar", "Lunch", 18, 2300, "photo-1512058564366-18510be2db19", { name: "Egg", quantity: 2, unit: "pcs" }, { name: "Tomato", quantity: 2, unit: "pcs" }),
  meal("chickpea-curry", "Chickpea & pumpkin curry", "A gently spiced curry with pumpkin and rice.", "Indian", "Lunch", 30, 2900, "photo-1547592180-85f173990554", { name: "Cooked chickpeas", quantity: 100, unit: "g", alternative: "Use cooked local beans." }, { name: "Pumpkin", quantity: 120, unit: "g" }),
  meal("fish-steam", "Steamed fish with ginger", "A light fish plate with rice and garlicky greens.", "Myanmar", "Dinner", 25, 3600, "photo-1547592180-85f173990554", { name: "Freshwater fish", quantity: 130, unit: "g", alternative: "Pick the day's best-value fresh fish." }, { name: "Ginger", quantity: 12, unit: "g" }),
  meal("chicken-soup", "Chicken & vegetable soup", "A cozy one-pot supper with cabbage and rice.", "Western", "Dinner", 30, 3500, "photo-1547592180-85f173990554", { name: "Chicken", quantity: 110, unit: "g" }, { name: "Cabbage", quantity: 120, unit: "g" }),
  meal("pumpkin-tofu", "Pumpkin and tofu curry", "Creamy coconut curry, made lighter with extra veg.", "Thai", "Dinner", 30, 3200, "photo-1547592180-85f173990554", { name: "Pumpkin", quantity: 150, unit: "g" }, { name: "Firm tofu", quantity: 120, unit: "g", alternative: "Shan tofu also works." }),
  meal("eggplant-chicken", "Garlic eggplant & chicken", "Pan-seared eggplant with tender chicken and rice.", "Myanmar", "Dinner", 28, 3800, "photo-1512621776951-a57141f2eefd", { name: "Chicken", quantity: 110, unit: "g" }, { name: "Eggplant", quantity: 120, unit: "g" }),
  meal("korean-chicken", "Mild Korean chicken bowl", "Ginger chicken, crunchy cabbage and warm rice.", "Korean", "Dinner", 25, 3900, "photo-1512058564366-18510be2db19", { name: "Chicken", quantity: 120, unit: "g" }, { name: "Cabbage", quantity: 100, unit: "g" }),
  meal("lentil-soup", "Lentil & sweet potato stew", "A filling one-pot stew with lime and greens.", "Western", "Dinner", 30, 2700, "photo-1547592180-85f173990554", { name: "Red lentils", quantity: 65, unit: "g", alternative: "Local split peas are a budget-friendly swap." }, { name: "Sweet potato", quantity: 100, unit: "g" }),
  meal("chicken-potato", "One-pan chicken & potatoes", "A simple skillet supper with tomato and greens.", "Western", "Dinner", 30, 3700, "photo-1547592180-85f173990554", { name: "Chicken", quantity: 120, unit: "g" }, { name: "Potato", quantity: 130, unit: "g" }),
  meal("noodle-egg-soup", "Rice noodle & egg soup", "A light ginger broth with soft egg and rice noodles.", "Myanmar", "Breakfast", 20, 2000, "photo-1534080564583-6be75777b70a", { name: "Rice noodles", quantity: 75, unit: "g" }, { name: "Egg", quantity: 1, unit: "pc" }),
  meal("tofu-breakfast-salad", "Warm tofu breakfast salad", "Shan tofu, tomato and greens with lime and peanuts.", "Myanmar", "Breakfast", 18, 2100, "photo-1512621776951-a57141f2eefd", { name: "Shan tofu", quantity: 100, unit: "g", alternative: "Firm local tofu works too." }, { name: "Tomato", quantity: 1, unit: "pc" }),
  meal("banana-peanut-toast", "Banana peanut toast", "A quick, satisfying toast with banana and peanut.", "Western", "Breakfast", 10, 1600, "photo-1525351484163-7529414344d8", { name: "Whole wheat bread", quantity: 2, unit: "slices", alternative: "Use local brown bread." }, { name: "Banana", quantity: 1, unit: "pc" }),
  meal("thai-basil-chicken", "Thai basil chicken rice", "A quick chicken stir-fry with fragrant local basil.", "Thai", "Lunch", 25, 3700, "photo-1512058564366-18510be2db19", { name: "Chicken", quantity: 120, unit: "g" }, { name: "Thai basil", quantity: 12, unit: "g", alternative: "Use any fresh local basil." }),
  meal("eggplant-lentil-bowl", "Eggplant & lentil rice bowl", "Soft eggplant and lentils over a little rice.", "Indian", "Lunch", 30, 2800, "photo-1547592180-85f173990554", { name: "Red lentils", quantity: 60, unit: "g", alternative: "Use local yellow split peas." }, { name: "Eggplant", quantity: 120, unit: "g" }),
  meal("fish-tomato-stew", "Fish & tomato stew", "A simple tomato-rich local fish curry with rice.", "Myanmar", "Dinner", 28, 3300, "photo-1547592180-85f173990554", { name: "Freshwater fish", quantity: 120, unit: "g", alternative: "Choose an affordable local river fish." }, { name: "Tomato", quantity: 1, unit: "pc" }),
  meal("egg-potato-curry", "Egg & potato curry", "Boiled egg and potato in a mild, homestyle curry.", "Indian", "Dinner", 30, 2600, "photo-1547592180-85f173990554", { name: "Egg", quantity: 2, unit: "pcs" }, { name: "Potato", quantity: 120, unit: "g" }),
  meal("thai-noodle-tofu", "Thai tofu rice noodles", "Golden tofu and greens tossed with soft rice noodles.", "Thai", "Dinner", 25, 3100, "photo-1512058564366-18510be2db19", { name: "Firm tofu", quantity: 120, unit: "g", alternative: "Shan tofu is a local option." }, { name: "Rice noodles", quantity: 75, unit: "g" }),
];

export const weekPlan: string[][] = [
  ["mohinga-bowl", "fish-tamarind", "fish-steam"],
  ["tofu-toast", "chicken-larb", "chicken-soup"],
  ["banana-oats", "tofu-stirfry", "pumpkin-tofu"],
  ["egg-paratha", "japanese-chicken", "eggplant-chicken"],
  ["chickpea-salad", "lentil-dal", "korean-chicken"],
  ["japanese-egg", "korean-tofu", "lentil-soup"],
  ["sweet-potato", "tomato-egg", "chicken-potato"],
];

export const recipeById = Object.fromEntries(recipes.map((recipe) => [recipe.id, recipe])) as Record<string, Recipe>;
export const mealLabels: Recipe["category"][] = ["Breakfast", "Lunch", "Dinner"];
