export interface CatalogCategorySeed {
  id: string;
  name: string;
  description: string;
  thumbnailUrl: string;
}

export interface CatalogMealSeed {
  id: string;
  name: string;
  thumbnailUrl: string;
  categoryId: string;
  area: string;
  instructions: string;
  tags: string[];
  youtubeUrl: string | null;
  sourceUrl: string | null;
  ingredients: Array<{ name: string; measure: string }>;
}

function createThumb(label: string, background: string) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 480">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${background}" />
          <stop offset="100%" stop-color="#1f1a17" />
        </linearGradient>
      </defs>
      <rect width="640" height="480" fill="url(#bg)" rx="32" />
      <circle cx="520" cy="96" r="72" fill="rgba(255,255,255,0.14)" />
      <circle cx="126" cy="390" r="92" fill="rgba(255,255,255,0.1)" />
      <text x="52" y="248" fill="#fffaf3" font-family="Georgia, serif" font-size="42" font-weight="700">${label}</text>
      <text x="52" y="292" fill="rgba(255,250,243,0.82)" font-family="Arial, sans-serif" font-size="22">Harvest Table recipe</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const catalogCategorySeeds: CatalogCategorySeed[] = [
  {
    id: "cat-breakfast",
    name: "Breakfast",
    description: "Pancakes, savory bakes, and morning comfort food.",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "cat-seafood",
    name: "Seafood",
    description: "Fish, shellfish, and bright coastal meals.",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "cat-chicken",
    name: "Chicken",
    description: "Comforting chicken dishes for lunch and dinner.",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1604908176997-4317dacd197b?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "cat-vegetarian",
    name: "Vegetarian",
    description: "Vegetable-forward meals with rich textures and flavor.",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "cat-beef",
    name: "Beef",
    description: "Hearty beef recipes with bold sauces and spices.",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "cat-dessert",
    name: "Dessert",
    description: "Sweet finishes, baked favorites, and creamy treats.",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1400&q=80",
  },
];

export const catalogMealSeeds: CatalogMealSeed[] = [
  {
    id: "meal-lemon-herb-salmon",
    name: "Lemon Herb Salmon",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1200&q=80",
    categoryId: "cat-seafood",
    area: "Mediterranean",
    instructions:
      "A bright, simple salmon dinner with citrus, herbs, and a clean roasted finish. It works well for a quick weeknight meal with potatoes, greens, or a light salad.\n\n1. Pat the salmon dry and season it with salt, black pepper, and lemon zest on both sides.\n\n2. Place the fillets on a lined tray or baking dish and drizzle lightly with olive oil.\n\n3. Roast in a hot oven until the salmon is just tender and flakes easily with a fork.\n\n4. Scatter chopped parsley over the top and add a fresh squeeze of lemon juice.\n\n5. Serve immediately with warm potatoes, rice, or sauteed greens.",
    tags: ["Seafood", "Dinner", "Quick"],
    youtubeUrl: null,
    sourceUrl: null,
    ingredients: [
      { name: "Salmon fillet", measure: "2 fillets" },
      { name: "Lemon", measure: "1" },
      { name: "Parsley", measure: "2 tbsp" },
      { name: "Olive oil", measure: "1 tbsp" },
      { name: "Baby potatoes", measure: "300 g" },
    ],
  },
  {
    id: "meal-smoky-chicken-bowl",
    name: "Smoky Chicken Bowl",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80",
    categoryId: "cat-chicken",
    area: "American",
    instructions:
      "This chicken bowl is built for an easy lunch or meal-prep dinner with smoky chicken, rice, and fresh toppings. The yogurt-lime drizzle keeps everything balanced and light.\n\n1. Rub the chicken with smoked paprika, garlic, salt, and a little oil.\n\n2. Pan-sear the chicken until deeply golden on the outside and cooked through in the center.\n\n3. Let the chicken rest for a few minutes, then slice it into strips.\n\n4. Fill bowls with warm rice and add corn, avocado, and the sliced chicken.\n\n5. Finish with a yogurt-lime drizzle and serve right away.",
    tags: ["Chicken", "Bowl", "Meal Prep"],
    youtubeUrl: null,
    sourceUrl: null,
    ingredients: [
      { name: "Chicken breast", measure: "2 pieces" },
      { name: "Smoked paprika", measure: "1 tsp" },
      { name: "Cooked rice", measure: "2 cups" },
      { name: "Corn kernels", measure: "1 cup" },
      { name: "Avocado", measure: "1" },
    ],
  },
  {
    id: "meal-creamy-mushroom-pasta",
    name: "Creamy Mushroom Pasta",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=1200&q=80",
    categoryId: "cat-vegetarian",
    area: "Italian",
    instructions:
      "A creamy mushroom pasta with a soft garlic base and enough parmesan to feel rich without getting heavy. It comes together quickly and is best served hot.\n\n1. Cook the pasta in salted water until al dente, then reserve a little pasta water before draining.\n\n2. Saute the mushrooms in butter until they release moisture and begin to caramelize.\n\n3. Add garlic and cook briefly until fragrant.\n\n4. Stir in the cream and parmesan, then let the sauce simmer until smooth and slightly thickened.\n\n5. Toss the pasta into the pan, loosen with a splash of pasta water if needed, and finish with black pepper before serving.",
    tags: ["Pasta", "Vegetarian", "Comfort Food"],
    youtubeUrl: null,
    sourceUrl: null,
    ingredients: [
      { name: "Pasta", measure: "250 g" },
      { name: "Mushrooms", measure: "300 g" },
      { name: "Garlic", measure: "2 cloves" },
      { name: "Cream", measure: "200 ml" },
      { name: "Parmesan", measure: "50 g" },
    ],
  },
  {
    id: "meal-garlic-beef-stir-fry",
    name: "Garlic Beef Stir-Fry",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
    categoryId: "cat-beef",
    area: "Asian Fusion",
    instructions:
      "This stir-fry keeps the beef tender and the peppers slightly crisp, with a quick garlic-soy glaze that coats everything in the pan. It is best cooked fast over high heat.\n\n1. Slice the beef thinly and prepare the garlic, bell peppers, soy sauce, and honey before you start cooking.\n\n2. Sear the beef over high heat in a hot pan until browned but not overcooked, then remove it briefly if needed.\n\n3. Add the garlic and bell peppers to the pan and stir-fry until the peppers are glossy and still a little crisp.\n\n4. Return the beef to the pan and pour in the soy sauce and honey.\n\n5. Toss everything together until lightly coated and serve immediately with rice or noodles.",
    tags: ["Beef", "Stir-Fry", "Weeknight"],
    youtubeUrl: null,
    sourceUrl: null,
    ingredients: [
      { name: "Beef sirloin", measure: "300 g" },
      { name: "Garlic", measure: "3 cloves" },
      { name: "Soy sauce", measure: "2 tbsp" },
      { name: "Honey", measure: "1 tbsp" },
      { name: "Bell peppers", measure: "2" },
    ],
  },
  {
    id: "meal-berry-yogurt-parfait",
    name: "Berry Yogurt Parfait",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80",
    categoryId: "cat-dessert",
    area: "French",
    instructions:
      "A fresh no-bake parfait that works for breakfast or a light dessert. The layers stay simple: creamy yogurt, juicy berries, crunchy granola, and a little honey.\n\n1. Spoon a layer of Greek yogurt into glasses or small bowls.\n\n2. Add a layer of mixed berries and a scattering of granola.\n\n3. Repeat the layers until the glasses are filled.\n\n4. Drizzle honey over the top and chill briefly if you want a colder finish.\n\n5. Garnish with fresh mint and serve right away so the granola stays crisp.",
    tags: ["Dessert", "Breakfast", "No Bake"],
    youtubeUrl: null,
    sourceUrl: null,
    ingredients: [
      { name: "Greek yogurt", measure: "2 cups" },
      { name: "Mixed berries", measure: "1.5 cups" },
      { name: "Granola", measure: "1 cup" },
      { name: "Honey", measure: "2 tbsp" },
      { name: "Mint", measure: "A few leaves" },
    ],
  },
  {
    id: "meal-roasted-tomato-soup",
    name: "Roasted Tomato Soup",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80",
    categoryId: "cat-vegetarian",
    area: "European",
    instructions:
      "This tomato soup gets most of its flavor from roasting the vegetables first, which gives it a sweeter and deeper finish. It is especially good with toasted bread on the side.\n\n1. Spread the tomatoes, onion, and garlic on a tray, season well, and roast until softened and caramelized.\n\n2. Transfer the roasted vegetables to a pot or blender with vegetable stock and basil.\n\n3. Blend until the soup is smooth, then return it to the pot if needed.\n\n4. Simmer briefly to bring everything together and adjust the seasoning.\n\n5. Serve hot with toasted bread, grilled cheese, or a swirl of cream.",
    tags: ["Soup", "Vegetarian", "Cozy"],
    youtubeUrl: null,
    sourceUrl: null,
    ingredients: [
      { name: "Tomatoes", measure: "700 g" },
      { name: "Onion", measure: "1" },
      { name: "Garlic", measure: "4 cloves" },
      { name: "Vegetable stock", measure: "500 ml" },
      { name: "Basil", measure: "1 handful" },
    ],
  },
  {
    id: "meal-honey-garlic-shrimp",
    name: "Honey Garlic Shrimp",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1563379091339-03246963d29a?auto=format&fit=crop&w=1200&q=80",
    categoryId: "cat-seafood",
    area: "Asian",
    instructions:
      "A fast shrimp dish with a glossy honey-garlic glaze and a little lime for freshness. The shrimp cook quickly, so it helps to have the sauce ingredients ready before the pan gets hot.\n\n1. Pat the shrimp dry and prepare the garlic, soy sauce, honey, and lime in advance.\n\n2. Saute the shrimp in a very hot pan until they just begin to turn pink and curl.\n\n3. Add the garlic and cook for a few seconds until fragrant.\n\n4. Pour in the soy sauce and honey, then toss until the shrimp are coated in a shiny glaze.\n\n5. Finish with lime juice and serve immediately over rice or noodles.",
    tags: ["Shrimp", "Seafood", "Fast"],
    youtubeUrl: null,
    sourceUrl: null,
    ingredients: [
      { name: "Shrimp", measure: "400 g" },
      { name: "Garlic", measure: "3 cloves" },
      { name: "Honey", measure: "2 tbsp" },
      { name: "Soy sauce", measure: "2 tbsp" },
      { name: "Lime", measure: "1" },
    ],
  },
  {
    id: "meal-herb-roast-chicken",
    name: "Herb Roast Chicken",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&w=1200&q=80",
    categoryId: "cat-chicken",
    area: "European",
    instructions:
      "A classic roast chicken with crisp skin, soft garlic, and fragrant herbs. It is simple enough for a weekend lunch but still feels special when served at the table whole.\n\n1. Rub the chicken all over with butter, garlic, rosemary, thyme, salt, and pepper.\n\n2. Place the chicken in a roasting pan and roast until the skin is golden and crisp.\n\n3. Continue cooking until the juices run clear and the thickest part is fully cooked.\n\n4. Rest the chicken before carving so the juices stay inside the meat.\n\n5. Serve with pan juices, roasted vegetables, or potatoes.",
    tags: ["Chicken", "Roast", "Family Dinner"],
    youtubeUrl: null,
    sourceUrl: null,
    ingredients: [
      { name: "Whole chicken", measure: "1.4 kg" },
      { name: "Butter", measure: "50 g" },
      { name: "Rosemary", measure: "2 sprigs" },
      { name: "Thyme", measure: "4 sprigs" },
      { name: "Garlic", measure: "1 bulb" },
    ],
  },
  {
    id: "meal-nyt-plum-cake",
    name: "Сливовый пирог из New York Times",
    thumbnailUrl: createThumb("Plum Cake", "#7c3aed"),
    categoryId: "cat-dessert",
    area: "Домашняя выпечка",
    instructions:
      "Мягкий сливовый пирог с масляным тестом и карамелизованными фруктами сверху. Его удобно печь в сезон слив и подавать теплым или остывшим к чаю.\n\n1. Вымойте сливы, удалите косточки и разрежьте их на половинки.\n\n2. Взбейте размягченное сливочное масло с сахаром до однородности, затем по одному добавьте яйца.\n\n3. В отдельной миске смешайте муку, разрыхлитель и щепотку соли, после чего постепенно вмешайте сухую смесь в тесто.\n\n4. Переложите тесто в смазанную форму диаметром около 23 см и разложите сверху сливы срезом вверх.\n\n5. Посыпьте сливы сахаром и корицей.\n\n6. Выпекайте при 175°C примерно 40–50 минут, пока пирог не станет золотистым и сухая шпажка не будет выходить чистой.\n\n7. Остудите пирог и подавайте с ванильным мороженым или чашкой чая.",
    tags: ["Десерт", "Выпечка", "Сливы"],
    youtubeUrl: null,
    sourceUrl: null,
    ingredients: [
      { name: "Сливы", measure: "700 г" },
      { name: "Мука", measure: "1 стакан" },
      { name: "Сахар", measure: "1 стакан + для посыпки" },
      { name: "Разрыхлитель", measure: "1 ч. л." },
      { name: "Соль", measure: "щепотка" },
      { name: "Яйца", measure: "2 шт." },
      { name: "Сливочное масло", measure: "120 г" },
      { name: "Корица", measure: "1 ч. л." },
    ],
  },
  {
    id: "meal-thin-milk-pancakes",
    name: "Тонкие блины на молоке",
    thumbnailUrl: createThumb("Blini", "#f59e0b"),
    categoryId: "cat-breakfast",
    area: "Русская кухня",
    instructions:
      "Тонкие эластичные блины для завтрака и сладких начинок. Тесто получается жидким и хорошо распределяется по сковороде.\n\n1. В глубокой миске взбейте яйца с сахаром и щепоткой соли.\n\n2. Добавьте половину молока, всыпьте просеянную муку и размешайте до гладкости без комочков.\n\n3. Влейте оставшееся молоко и снова перемешайте тесто.\n\n4. Добавьте кипяток, чтобы тесто стало более жидким, затем вмешайте растительное масло.\n\n5. Разогрейте сковороду и слегка смажьте ее маслом только перед первым блином.\n\n6. Наливайте тесто небольшими порциями и жарьте блины по 1–2 минуты с каждой стороны до румяности.\n\n7. Подавайте с медом, вареньем, сметаной или любимой начинкой.",
    tags: ["Завтрак", "Блины", "Домашнее"],
    youtubeUrl: null,
    sourceUrl: null,
    ingredients: [
      { name: "Молоко", measure: "500 мл" },
      { name: "Яйца", measure: "2 шт." },
      { name: "Мука", measure: "200 г" },
      { name: "Сахар", measure: "1–2 ст. л." },
      { name: "Соль", measure: "щепотка" },
      { name: "Растительное масло", measure: "2 ст. л." },
      { name: "Кипяток", measure: "100 мл" },
    ],
  },
  {
    id: "meal-blueberry-pie-filling",
    name: "Пирог с черникой и заливкой",
    thumbnailUrl: createThumb("Blueberry Pie", "#2563eb"),
    categoryId: "cat-dessert",
    area: "Домашняя выпечка",
    instructions:
      "Нежный пирог с песочной основой, черникой и сметанной заливкой. Сначала подпекается основа, а затем пирог доходит в духовке уже вместе с начинкой.\n\n1. Смешайте яйцо, сахар, мягкое сливочное масло, муку и разрыхлитель, чтобы получилось мягкое тесто для основы.\n\n2. Распределите тесто по форме диаметром 26 см, формируя дно и небольшие бортики.\n\n3. Выпекайте основу 10 минут при 180°C.\n\n4. Для заливки смешайте яйцо, ванилин, сахар, сметану и муку до однородности.\n\n5. Выложите на основу чернику и залейте подготовленной сметанной смесью.\n\n6. Верните пирог в духовку и выпекайте еще около 20 минут при 180°C, пока заливка не схватится.\n\n7. Дайте пирогу немного остыть перед нарезкой.",
    tags: ["Десерт", "Черника", "Пирог"],
    youtubeUrl: "https://www.youtube.com/watch?v=RLb06odoHao",
    sourceUrl: "https://www.youtube.com/watch?v=RLb06odoHao",
    ingredients: [
      { name: "Яйцо", measure: "2 шт." },
      { name: "Сахар", measure: "6 ст. л." },
      { name: "Сливочное масло", measure: "100 г" },
      { name: "Мука", measure: "1 стакан + 1,5 ст. л." },
      { name: "Разрыхлитель", measure: "1 ч. л." },
      { name: "Черника", measure: "250 г" },
      { name: "Ванилин", measure: "по вкусу" },
      { name: "Сметана", measure: "4 ст. л." },
    ],
  },
  {
    id: "meal-bacon-cheese-muffins",
    name: "Маффины с беконом и сыром",
    thumbnailUrl: createThumb("Savory Muffins", "#b45309"),
    categoryId: "cat-breakfast",
    area: "Домашняя кухня",
    instructions:
      "Сытные несладкие маффины для завтрака или перекуса. Бекон, сыр и зелень делают их ароматными и плотными.\n\n1. Взбейте яйца с молоком и сахаром до легкой пены.\n\n2. Просейте муку, затем смешайте ее с солью, разрыхлителем и перцем.\n\n3. Нарежьте бекон кубиками, натрите сыр и измельчите зелень.\n\n4. Соедините сухую смесь с беконом, сыром и зеленью.\n\n5. Влейте яично-молочную смесь и аккуратно перемешайте тесто до однородности.\n\n6. Разложите тесто по смазанным или силиконовым формам.\n\n7. Выпекайте при 180°C около 30 минут до подъема и румяной корочки.",
    tags: ["Завтрак", "Маффины", "Сыр"],
    youtubeUrl: null,
    sourceUrl: null,
    ingredients: [
      { name: "Бекон", measure: "200 г" },
      { name: "Сыр твердый", measure: "200 г" },
      { name: "Яйца", measure: "2 шт." },
      { name: "Молоко", measure: "1 стакан" },
      { name: "Сливочное масло", measure: "100 г" },
      { name: "Мука", measure: "2 стакана" },
      { name: "Разрыхлитель", measure: "1,5 ч. л." },
      { name: "Сахар", measure: "1 ч. л." },
      { name: "Соль", measure: "0,5 ч. л." },
      { name: "Перец и зелень", measure: "по вкусу" },
    ],
  },
  {
    id: "meal-home-borscht",
    name: "Борщ",
    thumbnailUrl: createThumb("Borscht", "#b91c1c"),
    categoryId: "cat-beef",
    area: "Русская кухня",
    instructions:
      "Домашний борщ с насыщенным бульоном, свеклой и капустой. Это базовая версия, которую можно готовить на мясе или на быстром бульоне.\n\n1. Залейте мясо холодной водой, доведите до кипения, снимите пену и варите до мягкости около 1,5–2 часов. Если нужно быстрее, можно использовать бульонный кубик.\n\n2. Пока варится бульон, нарежьте картофель, нашинкуйте капусту, измельчите лук и натрите морковь со свеклой.\n\n3. На сковороде разогрейте масло, обжарьте лук и морковь до мягкости, затем добавьте томатную пасту и немного воды или бульона.\n\n4. В бульон добавьте картофель, через 5–10 минут добавьте капусту, а затем поджарку и свеклу.\n\n5. Варите суп до готовности овощей.\n\n6. В конце добавьте соль, перец, лавровый лист, чеснок, зелень и по желанию немного уксуса, лимонного сока или сахара для баланса вкуса.\n\n7. Дайте борщу настояться и подавайте со сметаной и свежей зеленью.",
    tags: ["Суп", "Борщ", "Домашнее"],
    youtubeUrl: null,
    sourceUrl: null,
    ingredients: [
      { name: "Говядина", measure: "500 г" },
      { name: "Свекла", measure: "1–2 шт." },
      { name: "Картофель", measure: "2–3 шт." },
      { name: "Капуста", measure: "1/4 кочана" },
      { name: "Морковь", measure: "1 шт." },
      { name: "Лук", measure: "1 шт." },
      { name: "Томатная паста", measure: "1–2 ст. л." },
      {
        name: "Чеснок, лавровый лист, соль, перец, зелень",
        measure: "по вкусу",
      },
      { name: "Растительное масло", measure: "для обжарки" },
    ],
  },
];
