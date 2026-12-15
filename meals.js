// Shared meal data for Road to 85 (his day plan) and Shop & Prep (recipes for 2).
// All grams are raw or dry weight. Her box amounts follow the Lean & Strong targets.
(function () {
  'use strict';

  // k = kcal per 100 g, p = protein per 100 g, g = food group (sets her portion size).
  // A food with u is counted in pieces of u grams; ml foods show millilitres.
  var FOOD = {
    oats: { n: 'oats', k: 379, p: 13.2, g: 'carb' },
    milk: { n: 'milk 1.5 %', k: 47, p: 3.4, g: 'side', ml: true },
    kefir: { n: 'kefir', k: 50, p: 3.4, g: 'side', ml: true },
    pb: { n: 'peanut butter', k: 588, p: 25, g: 'fat' },
    whey: { k: 400, p: 80, u: 30, one: 'scoop whey (30 g)', many: 'scoops whey (30 g each)', g: 'side' },
    banana: { k: 89, p: 1.1, u: 120, one: 'banana', many: 'bananas', g: 'side' },
    apple: { k: 52, p: 0.3, u: 180, one: 'apple', many: 'apples', g: 'side' },
    egg: { k: 143, p: 12.6, u: 55, one: 'egg', many: 'eggs', g: 'pro' },
    bread: { k: 250, p: 9, u: 40, one: 'slice dark bread (40 g)', many: 'slices dark bread (40 g each)', g: 'carb' },
    cheese: { n: 'hard cheese', k: 400, p: 25, g: 'fat' },
    salad: { n: 'tomato and cucumber', k: 17, p: 0.8, g: 'veg' },
    leaves: { n: 'salad leaves', k: 17, p: 1.3, g: 'veg' },
    skyr: { n: 'skyr', k: 63, p: 11, g: 'side' },
    cottage: { n: 'cottage cheese', k: 98, p: 11, g: 'side' },
    berries: { n: 'frozen berries', k: 50, p: 0.8, g: 'side' },
    nuts: { n: 'nuts', k: 620, p: 18, g: 'fat' },
    thigh: { n: 'chicken thighs, skinless', k: 120, p: 20, g: 'pro' },
    breast: { n: 'chicken breast', k: 110, p: 23, g: 'pro' },
    mince: { n: 'beef mince 5–10 %', k: 150, p: 20.5, g: 'pro' },
    salmon: { n: 'salmon', k: 208, p: 20, g: 'pro' },
    cod: { n: 'cod', k: 82, p: 18, g: 'pro' },
    tuna: { n: 'tuna in water, drained', k: 116, p: 26, g: 'pro' },
    rice: { n: 'rice, dry', k: 360, p: 7, g: 'carb' },
    pasta: { n: 'pasta, dry', k: 360, p: 13, g: 'carb' },
    potato: { n: 'potatoes', k: 77, p: 2, g: 'carb' },
    beans: { n: 'beans or chickpeas, drained', k: 115, p: 7.5, g: 'side' },
    passata: { n: 'passata or canned tomatoes', k: 35, p: 1.5, g: 'side' },
    onion: { n: 'onion', k: 40, p: 1.1, g: 'side' },
    veg: { n: 'peppers, zucchini, carrots', k: 30, p: 1.5, g: 'veg' },
    peppers: { n: 'peppers', k: 30, p: 1, g: 'veg' },
    carrot: { n: 'carrot', k: 41, p: 0.9, g: 'veg' },
    broccoli: { n: 'broccoli', k: 34, p: 2.8, g: 'veg' },
    frozveg: { n: 'frozen vegetables', k: 40, p: 2.5, g: 'veg' },
    oil: { n: 'olive oil', k: 884, p: 0, g: 'fat' }
  };
  var HER_SCALE = { pro: 0.75, carb: 0.45, veg: 1.25, fat: 0.5, side: 0.75 };

  function ref(q) {
    return [
      { label: 'Recipes (BBC Good Food)', href: 'https://www.bbcgoodfood.com/search?q=' + encodeURIComponent(q) },
      { label: 'Video', href: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q + ' recipe') }
    ];
  }

  // his: one portion for him as [food, amount, note]. serves: portions each for him and her per cook.
  var RECIPES = {
    'chicken-tray': { name: 'Sheet-pan chicken thighs and potatoes', cook: 1, week: 'A', serves: 3, time: '55 min',
      his: [['thigh', 200], ['potato', 400], ['veg', 200], ['oil', 10]],
      extra: 'Paprika, garlic powder, salt, pepper.',
      steps: ['Oven to 200 °C. Line 2 trays with baking paper.', 'Cut the potatoes into wedges. Mix with half the oil, salt and paprika. Tray 1, 15 min.', 'Mix the chicken with the rest of the oil, paprika, garlic powder and salt. Put it on tray 1 next to the potatoes.', 'Tray 2: the vegetables in big pieces. Both trays 30–35 min more. The chicken is done when the juice is clear (75 °C inside).', 'Weigh into the boxes. Cool, lid on, fridge within 2 h.'],
      links: ref('chicken thigh potato traybake') },
    chili: { name: 'Beef and bean chili with rice', cook: 1, week: 'A', serves: 3, time: '45 min',
      his: [['mince', 180], ['onion', 50], ['beans', 100], ['passata', 150], ['rice', 80], ['oil', 5]],
      extra: '2 garlic cloves, 2 tsp cumin, 2 tsp paprika, 1 tsp chili, 1 stock cube.',
      steps: ['Start the rice: rice cooker, or a pot with 1 part rice and 1.5 parts water, 12 min with the lid on, then 10 min rest.', 'Big pot, oil, medium-high heat. Onion 5 min, garlic 1 min.', 'Add the mince. Break it up and brown it for 8 min.', 'Add the spices and the stock cube, 1 min. Add the tomatoes and the beans. Simmer 25 min with the lid half on. Stir sometimes.', 'Taste and add salt. Fill the boxes: chili on one side, rice on the other.'],
      links: ref('beef and bean chilli') },
    'salmon-rice': { name: 'Oven salmon with rice and broccoli', cook: 2, week: 'A', serves: 2, fish: true, time: '30 min',
      his: [['salmon', 180], ['rice', 90], ['broccoli', 200]],
      extra: 'Lemon, salt, pepper. Soy sauce if you like.',
      steps: ['Start the rice. Oven to 200 °C.', 'Salmon on a tray with baking paper, skin down. Salt, pepper, a little lemon. 12–15 min, until it flakes.', 'Broccoli: boil 4 min, or put it on the tray for the last 12 min.', 'Fill the boxes. Eat the fish first: Wednesday dinner and Thursday lunch.'],
      links: ref('oven baked salmon with rice and broccoli') },
    curry: { name: 'Chicken and chickpea curry with rice', cook: 2, week: 'A', serves: 4, time: '40 min',
      his: [['breast', 180], ['beans', 80, 'chickpeas'], ['onion', 50], ['frozveg', 150], ['passata', 120], ['rice', 75], ['oil', 10], ['skyr', 50, 'on top when you eat']],
      extra: '2 garlic cloves, 2 tbsp curry powder, salt. Fresh ginger if you have it.',
      steps: ['Start the rice. Cut the chicken into 3 cm pieces.', 'Big pan or pot, oil, onion 5 min. Garlic and curry powder 1 min.', 'Add the chicken, 5 min. Add the tomatoes, the drained chickpeas, the frozen vegetables and 200 ml water. Simmer 15 min, until the chicken is cooked through.', 'Fill the boxes. Put the skyr on top when you eat, after the microwave.'],
      links: ref('chicken and chickpea curry') },
    'chicken-potatoes': { name: 'Oven chicken breast and potatoes', cook: 1, week: 'B', serves: 3, time: '55 min',
      his: [['breast', 200], ['potato', 400], ['veg', 200], ['oil', 10]],
      extra: 'Paprika, oregano, garlic powder, salt.',
      steps: ['Oven to 200 °C. Line 2 trays with baking paper.', 'Potato wedges with half the oil, salt and paprika on tray 1, 20 min.', 'Mix the chicken with the rest of the oil and the spices. Tray 2 with the vegetables, 22–25 min. Turn the potatoes at the same time.', 'Chicken breast dries out fast: take it out when the middle is just white (75 °C).', 'Slice the chicken and weigh into the boxes.'],
      links: ref('chicken breast potato traybake') },
    bolognese: { name: 'Beef bolognese with pasta', cook: 1, week: 'B', serves: 3, time: '45 min',
      his: [['mince', 180], ['onion', 50], ['carrot', 80], ['passata', 150], ['pasta', 110], ['oil', 5], ['cheese', 15, 'grated on top when you eat']],
      extra: '2 garlic cloves, 1 tsp oregano, 1 stock cube.',
      steps: ['Chop the onion. Grate the carrot.', 'Big pot, oil, onion and carrot 6 min. Garlic 1 min. Add the mince and brown it for 8 min.', 'Add the tomatoes, oregano, stock cube and 100 ml water. Simmer 25–30 min.', 'Cook the pasta 1 min less than the pack says. Drain it. Mix in a drop of oil so it does not stick.', 'Fill the boxes: pasta and sauce. Cheese on top when you eat.'],
      links: ref('easy spaghetti bolognese') },
    'cod-potatoes': { name: 'Oven cod and potatoes', cook: 2, week: 'B', serves: 2, fish: true, time: '45 min',
      his: [['cod', 250], ['potato', 400], ['broccoli', 200], ['oil', 15]],
      extra: 'Lemon, paprika, dill or parsley, salt. Frozen cod: thaw it in the fridge overnight.',
      steps: ['Oven to 200 °C. Potato slices or wedges with half the oil and salt on a tray, 25 min.', 'Put the cod on the same tray. Rest of the oil, lemon, paprika, salt. 12–15 min, until it flakes.', 'Broccoli on the tray for the last 12 min, or boil it 4 min.', 'Fill the boxes. Eat the fish first: Wednesday dinner and Thursday lunch.'],
      links: ref('baked cod and potatoes traybake') },
    fajita: { name: 'Chicken and bean fajita tray with rice', cook: 2, week: 'B', serves: 4, time: '35 min',
      his: [['breast', 180], ['beans', 80, 'warm them in the microwave with the box'], ['peppers', 150], ['onion', 50], ['rice', 75], ['oil', 10], ['leaves', 30, 'on top when you eat'], ['cheese', 20, 'on top when you eat'], ['skyr', 50, 'in place of sour cream']],
      extra: '2 tsp paprika, 1 tsp cumin, 1 tsp garlic powder, chili, lemon or lime.',
      steps: ['Start the rice. Oven to 210 °C.', 'Cut the chicken, peppers and onion into strips. Mix with the oil and the spices on one tray.', '20–25 min, turn once halfway.', 'Squeeze lemon on top. Fill the boxes: chicken and peppers, rice, and the drained beans. Salad, cheese and skyr on top when you eat.'],
      links: ref('chicken and black bean fajita traybake') },
    omelette: { name: 'Vegetable cheese omelette with bread', cook: 0, serves: 1, time: '15 min',
      his: [['egg', 4], ['frozveg', 150], ['cheese', 30], ['bread', 2], ['oil', 5], ['leaves', 30, 'side salad']],
      extra: 'Salt, pepper.',
      steps: ['Beat the eggs with salt.', 'Pan, oil, medium heat. Frozen vegetables 4 min, until no water is left in the pan.', 'Eggs in. Lid on, low heat, 4–5 min. Cheese on top for the last minute.', 'Eat with the bread.'],
      links: ref('vegetable omelette') },
    'bean-salad': { name: 'Tuna and bean salad', cook: 0, serves: 1, time: '5 min',
      his: [['tuna', 60], ['beans', 100], ['salad', 150], ['leaves', 30], ['oil', 5], ['bread', 1], ['apple', 1]],
      extra: 'Lemon, salt, pepper. Red onion if you have it.',
      steps: ['Rinse the beans in a sieve.', 'Cut the tomato and cucumber. Mix with the leaves, beans and tuna.', 'Oil, lemon, salt, pepper on top.', 'Bread and the apple on the side.'],
      links: ref('tuna and bean salad') },
    'tuna-pasta': { name: 'Tuna tomato pasta', cook: 0, serves: 1, time: '15 min',
      his: [['tuna', 120], ['pasta', 110], ['onion', 50], ['passata', 150], ['frozveg', 100], ['oil', 10], ['cheese', 15]],
      extra: '1 garlic clove, oregano, salt. 1 can of tuna is about 120 g drained.',
      steps: ['Start the pasta.', 'Pan, oil, onion and vegetables 5 min. Garlic 1 min.', 'Tomatoes and oregano, 5 min. Add the tuna at the end, only to warm it.', 'Mix with the pasta. Cheese on top.'],
      links: ref('tuna tomato pasta') }
  };

  // Mon..Sun [lunch, dinner]. c1 = the Sunday cook, c2 = the Wednesday cook; "next" = next week's menu.
  var SLOTS = [['c1b', 'c1a'], ['c1b', 'c1a'], ['c1b', 'c2f'], ['c2f', 'c2b'], ['c2b', 'c2b'], ['c2b', 'omelette'], ['tuna-pasta', 'next-c1a']];
  var MENU = {
    A: { c1a: 'chicken-tray', c1b: 'chili', c2f: 'salmon-rice', c2b: 'curry' },
    B: { c1a: 'chicken-potatoes', c1b: 'bolognese', c2f: 'cod-potatoes', c2b: 'fajita' }
  };
  var SOURCE = {
    c1a: 'Box from the Sunday cook', c1b: 'Box from the Sunday cook', c2f: 'Box from the Wednesday cook', c2b: 'Box from the Wednesday cook',
    'next-c1a': 'Fresh from today\'s cook', omelette: 'Cook now, or your planned meal out', 'tuna-pasta': 'Cook now'
  };

  function letter(week) { return week % 2 ? 'A' : 'B'; }

  function slotRecipe(week, slot) {
    if (slot === 'next-c1a') return MENU[letter(week + 1)].c1a;
    return MENU[letter(week)][slot] || slot;
  }

  function roundG(x) { return x < 30 ? Math.max(5, Math.round(x / 5) * 5) : Math.round(x / 10) * 10; }

  function portion(rec, who) {
    if (who !== 'her') return rec.his;
    return rec.his.map(function (it) {
      var f = FOOD[it[0]], x = it[1] * HER_SCALE[f.g];
      return [it[0], f.u ? Math.max(1, Math.round(x)) : roundG(x), it[2]];
    });
  }

  function batch(rec) {
    var his = portion(rec, 'his'), her = portion(rec, 'her');
    return his.map(function (it, i) {
      var f = FOOD[it[0]], total = (it[1] + her[i][1]) * rec.serves;
      if (!f.u) total = total >= 500 ? Math.round(total / 50) * 50 : Math.round(total / 10) * 10;
      return { food: it[0], total: total, his: it[1], her: her[i][1], note: it[2] };
    });
  }

  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  function amountText(food, amt) {
    var f = FOOD[food];
    if (f.u) return amt + ' ' + (amt === 1 ? f.one : f.many);
    return fmt(amt) + (f.ml ? ' ml ' : ' g ') + f.n;
  }

  function totals(items) {
    return items.reduce(function (t, it) {
      var f = FOOD[it[0]], grams = f.u ? it[1] * f.u : it[1];
      t.kcal += grams * f.k / 100; t.protein += grams * f.p / 100;
      return t;
    }, { kcal: 0, protein: 0 });
  }

  var OATS = [['oats', 100], ['milk', 300, 'cook the oats in it'], ['whey', 1, 'stir in after cooking'], ['pb', 15], ['banana', 1]];
  var EGGS = [['egg', 3, 'any style'], ['bread', 2], ['cheese', 30], ['salad', 150], ['banana', 1]];
  var SHAKE = [['whey', 1], ['kefir', 300, 'or milk'], ['banana', 1]];
  var BEAN_SALAD = [['tuna', 60, 'half a can'], ['beans', 100], ['salad', 150], ['leaves', 30], ['oil', 5], ['bread', 1], ['apple', 1]];
  var SKYR_BOWL = [['skyr', 250], ['berries', 100], ['nuts', 20]];
  var COTTAGE_BOWL = [['cottage', 250], ['berries', 100], ['nuts', 20]];
  var OATS_DAYS = [0, 2, 4, 6];

  var CREATINE = 'Creatine 5 g — in the oats or a glass of water. Every day, also on rest days.';
  var D3 = 'Vitamin D3 1,000–2,000 IU — with lunch (Oct–Apr).';

  // kind: 'train' (gym or home session), 'easy' (easy run or walk), 'rest'
  function dayPlan(week, dayIdx, kind) {
    var oatsDay = OATS_DAYS.indexOf(dayIdx) !== -1;
    var slots = SLOTS[dayIdx];
    function main(slotName, slot) {
      var id = slotRecipe(week, slot), rec = RECIPES[id];
      return { slot: slotName, recipe: id, dish: rec.name, source: SOURCE[slot], items: rec.his, take: slotName === 'Lunch' ? [D3] : [] };
    }
    var meals = [
      { slot: 'Breakfast', dish: oatsDay ? 'Oats with whey' : 'Eggs and bread', items: oatsDay ? OATS : EGGS,
        take: oatsDay ? [CREATINE, 'Whey 1 scoop — stir it into the oats.'] : [CREATINE] },
      main('Lunch', slots[0]),
      kind === 'train'
        ? { slot: 'After training', dish: 'Protein shake', items: SHAKE, take: ['Whey 1 scoop — in the kefir, within 1 h after the session.'] }
        : { slot: 'Afternoon snack', dish: 'Tuna and bean salad', recipe: 'bean-salad', source: 'No cooking, 5 min', items: BEAN_SALAD, take: [] },
      main('Dinner', slots[1]),
      { slot: 'Evening', dish: oatsDay ? 'Skyr bowl' : 'Cottage cheese bowl', items: oatsDay ? SKYR_BOWL : COTTAGE_BOWL, take: [] }
    ];
    meals.forEach(function (m) { m.total = totals(m.items); });
    var day = meals.reduce(function (t, m) { return { kcal: t.kcal + m.total.kcal, protein: t.protein + m.total.protein }; }, { kcal: 0, protein: 0 });
    return { meals: meals, total: day, menu: letter(week) };
  }

  window.MEALS = { FOOD: FOOD, RECIPES: RECIPES, MENU: MENU, SLOTS: SLOTS, SOURCE: SOURCE, letter: letter, slotRecipe: slotRecipe,
    portion: portion, batch: batch, amountText: amountText, totals: totals, dayPlan: dayPlan, fmt: fmt };
})();
