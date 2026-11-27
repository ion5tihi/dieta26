import type {
  DietCompatibility,
  Ingredient,
  ProductDefinition,
  Recipe,
  RecipeSource,
} from '../../domain/types';
import {
  parseAppDataContainer,
  parseProductDefinitionCollection,
  parseRecipeCollection,
  parseRecipeSourceCollection,
} from '../../domain/validation';
import { dietProfiles, dietProfileSources } from './dietProfiles';

const accessedAt = '2026-07-13';

export const productionRecipeSources = parseRecipeSourceCollection([
  {
    id: 'gbc-how-to-make-rice-pudding',
    title: 'How to make rice pudding',
    publisher: 'Great British Chefs',
    author: 'Great British Chefs editorial team',
    url: 'https://www.greatbritishchefs.com/how-to-cook/how-to-make-rice-pudding',
    sourceType: 'culinary',
    accessedAt,
    verificationStatus: 'professional_verified',
    attribution: 'Оригінальний рецепт і кількості: Great British Chefs.',
    notesUk: 'Production імпортує оригінальну версію без адаптацій.',
  },
  {
    id: 'mayo-seasoned-baked-cod',
    title: 'Seasoned baked cod',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/seasoned-baked-cod/rcp-20049818',
    sourceType: 'culinary',
    accessedAt,
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: Mayo Clinic Staff.',
    notesUk: 'Production імпортує оригінальну версію без адаптацій.',
  },
  {
    id: 'umass-golden-applesauce',
    title: 'Golden Applesauce',
    publisher: 'UMass Chan Medical School, Center for Applied Nutrition',
    author: 'Rene Maserati',
    url: 'https://www.umassmed.edu/nutrition/ibd-aid/desserts/golden-applesauce/',
    sourceType: 'culinary',
    accessedAt,
    verificationStatus: 'institutional_verified',
    attribution:
      'Recipe & image credit: Rene Maserati; опубліковано UMass Chan Center for Applied Nutrition.',
    notesUk:
      'Оригінальний IBD-AID рецепт; джерело позначає Phase II/III та as tolerated.',
  },
  {
    id: 'mayo-pumpkin-soup',
    title: 'Pumpkin soup',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/pumpkin-soup/rcp-20049697',
    sourceType: 'culinary',
    accessedAt,
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: Mayo Clinic Staff.',
    notesUk: 'Production імпортує оригінальну версію без адаптацій.',
  },
  {
    id: 'mayo-garlic-mashed-potatoes',
    title: 'Garlic mashed potatoes',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/garlic-mashed-potatoes/rcp-20049783',
    sourceType: 'culinary',
    accessedAt,
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: Mayo Clinic Staff.',
    notesUk: 'Production імпортує оригінальну версію без адаптацій.',
  },
  {
    id: 'dbth-simple-porridge',
    title: 'Simple Recipes: Porridge',
    publisher:
      'Doncaster and Bassetlaw Teaching Hospitals NHS Foundation Trust',
    author: 'DBTH NHS Foundation Trust editorial team',
    url: 'https://www.dbth.nhs.uk/wp-content/uploads/2021/08/WPR48070-Porridge.pdf',
    sourceType: 'culinary',
    accessedAt,
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Doncaster and Bassetlaw Teaching Hospitals NHS Foundation Trust.',
    notesUk:
      'Production імпортує базову варену на плиті версію без запропонованих варіацій подачі.',
  },
  {
    id: 'nhs-easy-carrot-soup',
    title: 'Easy carrot soup',
    publisher: 'NHS Healthier Families',
    author: 'NHS editorial team',
    url: 'https://www.nhs.uk/healthier-families/recipes/easy-carrot-soup/',
    sourceType: 'culinary',
    accessedAt,
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: NHS Healthier Families.',
    notesUk:
      'Production імпортує оригінальний суп; optional pepper і coriander збережені у source-native pinch і small-bunch representation без конверсій.',
  },
  {
    id: 'gbc-how-to-poach-cod',
    title: 'How to poach cod',
    publisher: 'Great British Chefs',
    author: 'Great British Chefs editorial team',
    url: 'https://www.greatbritishchefs.com/how-to-cook/how-to-poach-cod',
    sourceType: 'culinary',
    accessedAt,
    verificationStatus: 'professional_verified',
    attribution:
      'Оригінальна технологія і кількості: Great British Chefs; заміна молока є редакційною адаптацією DIETA26.',
    notesUk:
      'Автор джерела не схвалював адаптацію: DIETA26 замінила незбиране молоко на нежирне.',
  },
  {
    id: 'north-wild-kitchen-semolina-porridge',
    title: 'Semolina Porridge (Semulegrynsgrøt)',
    publisher: 'North Wild Kitchen',
    author: 'Nevada Berg',
    url: 'https://northwildkitchen.com/semolina-porridge/',
    sourceType: 'culinary',
    accessedAt,
    verificationStatus: 'professional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Nevada Berg, North Wild Kitchen.',
    notesUk:
      'Production імпортує оригінальну базову кашу без варіантів подачі.',
  },
  {
    id: 'food52-steamed-water-egg-custard',
    title: 'Steamed “Water Egg” Custard',
    publisher: 'Food52',
    author: 'Hetty Lui McKinnon',
    url: 'https://food52.com/recipes/85413-steamed-egg-custard-recipe',
    sourceType: 'culinary',
    accessedAt,
    verificationStatus: 'professional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Hetty Lui McKinnon; Food52 Test Kitchen-Approved.',
    notesUk:
      'Production зберігає оригінальну яєчно-водяну суміш; 2 порції — редакційна нормалізація діапазону 1–4, не адаптація.',
  },
  {
    id: 'mayo-summer-vegetable-soup',
    title: 'Summer vegetable soup',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/summer-vegetable-soup/rcp-20049896',
    sourceType: 'culinary',
    accessedAt,
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: Mayo Clinic Staff.',
    notesUk:
      'Production імпортує оригінальний овочевий суп без перетворення на пюре.',
  },
  {
    id: 'mayo-potato-fennel-soup',
    title: 'Potato-fennel soup',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/potatofennel-soup/rcp-20049814',
    sourceType: 'culinary',
    accessedAt,
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: Mayo Clinic Staff.',
    notesUk:
      'Production зберігає фенхель, обсмажування й усі структурні компоненти оригіналу.',
  },
  {
    id: 'joc-japanese-rice-porridge-okayu',
    title: 'Japanese Rice Porridge (Okayu)',
    publisher: 'Just One Cookbook',
    author: 'Namiko Hirasawa Chen',
    url: 'https://www.justonecookbook.com/rice-porridge-okayu/',
    sourceType: 'culinary',
    accessedAt,
    verificationStatus: 'professional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Namiko Hirasawa Chen, Just One Cookbook.',
    notesUk:
      'Production імпортує лише plain okayu; запропоновані toppings не входять до базового складу.',
  },
  {
    id: 'mayo-chicken-sausage-meatballs',
    title: 'Chicken sausage meatballs',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Healthy Living Program',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/chicken-sausage-meatballs/rcp-20197692',
    sourceType: 'culinary',
    accessedAt,
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: executive wellness chef та registered dietitians Mayo Clinic Healthy Living Program.',
    notesUk:
      'Production зберігає повний склад, точну mass conversion і endpoint 165°F.',
  },
  {
    id: 'mayo-cod-lemon-capers',
    title: 'Baked cod with lemon and capers',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/cod-with-lemon-and-capers/rcp-20049653',
    sourceType: 'culinary',
    accessedAt,
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: Mayo Clinic Staff.',
    notesUk:
      'Production зберігає повний bouillon-butter-flour-caper sauce і source-defined fish endpoint.',
  },
  {
    id: 'mayo-carrot-soup',
    title: 'Carrot soup',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/carrot-soup/rcp-20049649',
    sourceType: 'culinary',
    accessedAt,
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: Mayo Clinic Staff.',
    notesUk:
      'Reserved cooking liquid походить із уже виміряних 2 cups water і не є другою закупівельною позицією.',
  },
  {
    id: 'mayo-cauliflower-mashed-potatoes',
    title: "Cauliflower mashed 'potatoes'",
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/cauliflower-mashed-potatoes/rcp-20049924',
    sourceType: 'culinary',
    accessedAt: '2026-07-21',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Mayo Clinic; recipe credited to Fix-It and Enjoy-It! Healthy Cookbook, Good Books.',
    notesUk:
      'Production зберігає цілі штуки овочів; невиміряна технологічна вода й pepper to taste не входять до shopping.',
  },
  {
    id: 'mayo-orange-rosemary-roasted-chicken',
    title: 'Orange-rosemary roasted chicken',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/orange-rosemary-roasted-chicken/rcp-20049687',
    sourceType: 'culinary',
    accessedAt: '2026-07-21',
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: Mayo Clinic Staff.',
    notesUk:
      'Production використовує source-authored fresh rosemary branch; dried rosemary лишається взаємовиключною приміткою. Endpoint — 165°F.',
  },
  {
    id: 'mayo-fish-tacos-tomatillo',
    title: 'Fish tacos with tomatillo sauce',
    publisher: 'Mayo Clinic',
    author: "Mayo Clinic's Dan Abraham Healthy Living Center chefs",
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/fish-tacos-with-tomatillo-sauce/rcp-20049956',
    sourceType: 'culinary',
    accessedAt: '2026-07-21',
    verificationStatus: 'institutional_verified',
    attribution:
      "Оригінальний рецепт і кількості: chefs at Mayo Clinic's Dan Abraham Healthy Living Center.",
    notesUk:
      'Production використовує source-authored cod option і baked branch до 145°F; cabbage fraction не дублюється cup equivalent.',
  },
  {
    id: 'nhs-banana-raspberry-porridge',
    title: 'Creamy banana porridge with mish-mash raspberries',
    publisher: 'NHS Healthier Families',
    author: 'NHS editorial team',
    url: 'https://www.nhs.uk/healthier-families/recipes/banana-and-raspberry-porridge/',
    sourceType: 'culinary',
    accessedAt: '2026-07-24',
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: NHS Healthier Families.',
    notesUk:
      'Production зберігає авторські штуки бананів і tablespoons yoghurt; вода лишається виміряним process material без закупівельної позиції.',
  },
  {
    id: 'mayo-cold-potato-leek-soup',
    title: 'Cold potato-leek soup (vichyssoise)',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/cold-potatoleek-soup-vichyssoise/rcp-20049767',
    sourceType: 'culinary',
    accessedAt: '2026-07-24',
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: Mayo Clinic Staff.',
    notesUk:
      'Production зберігає холодну подачу vichyssoise, exact liquid conversions і pepper to taste як невиміряну примітку.',
  },
  {
    id: 'mayo-balsamic-feta-chicken',
    title: 'Balsamic feta chicken',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/balsamic-feta-chicken/rcp-20197661',
    sourceType: 'culinary',
    accessedAt: '2026-07-24',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Mayo Clinic Healthy Living Program.',
    notesUk:
      'Production зберігає повний marinade composition, feta finish і endpoint 165°F; невиміряне покриття форми не входить до shopping.',
  },
  {
    id: 'mayo-blackened-sole',
    title: 'Blackened sole',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/blackened-sole/rcp-20197679',
    sourceType: 'culinary',
    accessedAt: '2026-07-24',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Mayo Clinic Healthy Living Program.',
    notesUk:
      'Production зберігає повний authored 16 tsp spice batch у технології, а shopping рахує лише фактично використані 2 tsp; endpoint — 145°F.',
  },
  {
    id: 'mayo-balsamic-roast-chicken',
    title: 'Balsamic roast chicken',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/balsamic-roast-chicken/rcp-20049638',
    sourceType: 'culinary',
    accessedAt: '2026-07-24',
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: Mayo Clinic Staff.',
    notesUk:
      'Production використовує source-authored fresh rosemary branch, зберігає whole-bird roast, 165°F endpoint і видалення шкіри перед подачею.',
  },
  {
    id: 'mayo-halibut-tomato-basil-salsa',
    title: 'Halibut with tomato basil salsa',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/halibut-with-tomato-basil-salsa/rcp-20049671',
    sourceType: 'culinary',
    accessedAt: '2026-07-24',
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: Mayo Clinic Staff.',
    notesUk:
      'Production зберігає 4 halibut fillets, повний tomato-herb topping і source-authored endpoint opaque throughout.',
  },
  {
    id: 'mayo-broiled-white-sea-bass',
    title: 'Broiled white sea bass',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/broiled-white-sea-bass/rcp-20049750',
    sourceType: 'culinary',
    accessedAt: '2026-07-24',
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: Mayo Clinic Staff.',
    notesUk:
      'Production використовує source-authored sea bass і broiler branch; cooking spray та pepper to taste лишаються невиміряними process notes.',
  },
  {
    id: 'mayo-roasted-cornish-hen',
    title: 'Roasted Cornish hen',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/roasted-cornish-hen/rcp-20197741',
    sourceType: 'culinary',
    accessedAt: '2026-07-24',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Mayo Clinic Healthy Living Program.',
    notesUk:
      'Production зберігає whole-bird roast, проміжний endpoint 160°F, відпочинок до 165°F і видалення шкіри перед подачею.',
  },
  {
    id: 'mayo-thyme-roasted-beets',
    title: 'Thyme roasted beets',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/thyme-roasted-beets/rcp-20197766',
    sourceType: 'culinary',
    accessedAt: '2026-07-24',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Mayo Clinic Healthy Living Program.',
    notesUk:
      'Production зберігає source-authored branch golden or red beets, два етапи запікання та точні ложки приправ.',
  },
  {
    id: 'mayo-orange-slices-citrus-syrup',
    title: 'Orange slices with citrus syrup',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/orange-slices-with-citrus-syrup/rcp-20049616',
    sourceType: 'culinary',
    accessedAt: '2026-07-24',
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: Mayo Clinic Staff.',
    notesUk:
      'Production зберігає optional orange liqueur, citrus syrup і measured mint garnish; технологічна вода не входить до shopping.',
  },
  {
    id: 'nhs-blueberry-banana-smoothie',
    title: 'Blueberry and banana smoothie recipe',
    publisher: 'NHS Healthier Families',
    author: 'NHS editorial team',
    url: 'https://www.nhs.uk/healthier-families/recipes/blueberry-and-banana-smoothie/',
    sourceType: 'culinary',
    accessedAt: '2026-07-24',
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: NHS Healthier Families.',
    notesUk:
      'Production зберігає fresh-or-frozen blueberry branch і source note, що виміряний vanilla extract можна не додавати.',
  },
  {
    id: 'nhs-pizza-crumpets',
    title: 'Pizza crumpets recipe',
    publisher: 'NHS Healthier Families',
    author: 'NHS editorial team',
    url: 'https://www.nhs.uk/healthier-families/recipes/pizza-crumpets/',
    sourceType: 'culinary',
    accessedAt: '2026-07-24',
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: NHS Healthier Families.',
    notesUk:
      'Production імпортує лише base crumpet recipe; substitution і додаткові toppings з information notes не входять до складу.',
  },
  {
    id: 'nhs-warm-bananas-yoghurt',
    title: 'Warm bananas and yoghurt recipe',
    publisher: 'NHS Healthier Families',
    author: 'NHS editorial team',
    url: 'https://www.nhs.uk/healthier-families/recipes/warm-bananas-and-yoghurt/',
    sourceType: 'culinary',
    accessedAt: '2026-07-24',
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: NHS Healthier Families.',
    notesUk:
      'Production зберігає чотири цілі банани, zest і juice з одного виміряного апельсина та yoghurt topping.',
  },
  {
    id: 'nhs-carrot-courgette-muffins',
    title: 'Carrot and courgette muffins recipe',
    publisher: 'NHS Healthier Families',
    author: 'NHS editorial team',
    url: 'https://www.nhs.uk/healthier-families/recipes/carrot-and-courgette-muffins/',
    sourceType: 'culinary',
    accessedAt: '2026-07-24',
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: NHS Healthier Families.',
    notesUk:
      'Production зберігає source-authored wholemeal flour, vegetable masses, 180°C oven і visual endpoint firm and golden.',
  },
  {
    id: 'nhs-three-bears-breakfast',
    title: 'Three bears breakfast recipe',
    publisher: 'NHS Healthier Families',
    author: 'NHS editorial team',
    url: 'https://www.nhs.uk/healthier-families/recipes/three-bears-breakfast/',
    sourceType: 'culinary',
    accessedAt: '2026-07-25',
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: NHS Healthier Families.',
    notesUk:
      'Production зберігає повний склад каші, виміряну воду, fruit branch і подачу одразу після приготування.',
  },
  {
    id: 'nhs-easy-overnight-oats',
    title: 'Easy overnight oats recipe',
    publisher: 'NHS Healthier Families',
    author: 'NHS editorial team',
    url: 'https://www.nhs.uk/healthier-families/recipes/easy-overnight-oats/',
    sourceType: 'culinary',
    accessedAt: '2026-07-25',
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: NHS Healthier Families.',
    notesUk:
      'Production зберігає всі сухофрукти, сік, measured berry branches і охолодження протягом ночі.',
  },
  {
    id: 'nhs-easy-banana-ice-cream',
    title: 'Easy banana ice cream recipe',
    publisher: 'NHS Healthier Families',
    author: 'NHS editorial team',
    url: 'https://www.nhs.uk/healthier-families/recipes/easy-frozen-banana-ice-cream/',
    sourceType: 'culinary',
    accessedAt: '2026-07-25',
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: NHS Healthier Families.',
    notesUk:
      'Production зберігає однокомпонентний рецепт із чотирьох дуже стиглих бананів; optional twist не входить до base recipe.',
  },
  {
    id: 'nhs-mediterranean-potato-tray-bake',
    title: 'Mediterranean potato tray bake recipe',
    publisher: 'NHS Healthier Families',
    author: 'NHS editorial team',
    url: 'https://www.nhs.uk/healthier-families/recipes/mediterranean-potato-bake/',
    sourceType: 'culinary',
    accessedAt: '2026-07-25',
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: NHS Healthier Families.',
    notesUk:
      'Production зберігає точну mandatory основу та всі п’ять виміряних swappable-or-optional ingredients як optional.',
  },
  {
    id: 'medlineplus-roasted-parsnips-carrots',
    title: 'Roasted Parsnips and Carrots',
    publisher: 'MedlinePlus, U.S. National Library of Medicine',
    author: 'Food Hero',
    url: 'https://medlineplus.gov/recipes/roasted-parsnips-and-carrots/',
    sourceType: 'culinary',
    accessedAt: '2026-07-25',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Food Hero; опубліковано MedlinePlus, U.S. National Library of Medicine.',
    notesUk:
      'Production зберігає точні маси коренеплодів, виміряні приправи, два етапи запікання та source-authored endpoint.',
  },
  {
    id: 'medlineplus-potato-wedges',
    title: 'Potato Wedges',
    publisher: 'MedlinePlus, U.S. National Library of Medicine',
    author: 'Food Hero',
    url: 'https://medlineplus.gov/recipes/potato-wedges/',
    sourceType: 'culinary',
    accessedAt: '2026-07-25',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Food Hero; опубліковано MedlinePlus, U.S. National Library of Medicine.',
    notesUk:
      'Production зберігає три великі картоплини, точну суміш приправ, шкірку та перевірку готовності виделкою.',
  },
  {
    id: 'medlineplus-perfect-hard-cooked-eggs',
    title: 'Perfect Hard-Cooked Eggs',
    publisher: 'MedlinePlus, U.S. National Library of Medicine',
    author: 'Food Hero',
    url: 'https://medlineplus.gov/recipes/perfect-hard-cooked-eggs/',
    sourceType: 'culinary',
    accessedAt: '2026-07-25',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і технологія: Food Hero; опубліковано MedlinePlus, U.S. National Library of Medicine.',
    notesUk:
      'Production зберігає залежність часу від розміру яйця, негайне охолодження та окремі строки зберігання.',
  },
  {
    id: 'medlineplus-apple-sandwiches',
    title: 'Apple Sandwiches',
    publisher: 'MedlinePlus, U.S. National Library of Medicine',
    author: 'Food Hero',
    url: 'https://medlineplus.gov/recipes/apple-sandwiches/',
    sourceType: 'culinary',
    accessedAt: '2026-07-25',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Food Hero; опубліковано MedlinePlus, U.S. National Library of Medicine.',
    notesUk:
      'Production зберігає сире неочищене яблуко, арахісову пасту, родзинки, точні source units і no-cook складання.',
  },
  {
    id: 'medlineplus-tofu-banana-pudding',
    title: 'Tofu Banana Pudding',
    publisher: 'MedlinePlus, U.S. National Library of Medicine',
    author: 'Food Hero',
    url: 'https://medlineplus.gov/recipes/tofu-banana-pudding/',
    sourceType: 'culinary',
    accessedAt: '2026-07-26',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Food Hero; опубліковано MedlinePlus, U.S. National Library of Medicine.',
    notesUk:
      'Production зберігає silken tofu, три стиглі банани, цукор, vanilla, гладке блендування та охолодження без адаптацій.',
  },
  {
    id: 'nhs-egg-shakshuka',
    title: 'Egg shakshuka',
    publisher: 'NHS Healthier Families',
    author: 'NHS editorial team',
    url: 'https://www.nhs.uk/healthier-families/recipes/shakshuka/',
    sourceType: 'culinary',
    accessedAt: '2026-07-27',
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: NHS Healthier Families.',
    notesUk:
      'Production зберігає повний source-original склад, optional salt і coriander, staged simmering та egg-white endpoint без адаптацій.',
  },
  {
    id: 'gbc-uguisu-tofu',
    title: 'Uguisu tofu',
    publisher: 'Great British Chefs',
    author: 'Hideki Hiwatashi',
    url: 'https://www.greatbritishchefs.com/recipes/egg-tofu-recipe',
    sourceType: 'culinary',
    accessedAt: '2026-07-27',
    verificationStatus: 'professional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Hideki Hiwatashi, Great British Chefs.',
    notesUk:
      'Production зберігає повну source-original формулу, окремі стадії dashi й edamame paste, source-native температури та cooked-through endpoint без адаптацій.',
  },
  {
    id: 'uclh-low-fibre-diet-smoothies',
    title: 'Low fibre diet',
    publisher: 'University College London Hospitals NHS Foundation Trust',
    author: 'UCLH Department of Nutrition and Dietetics',
    url: 'https://www.uclh.nhs.uk/patients-and-visitors/patient-information-pages/low-fibre-diet-sheet',
    sourceType: 'culinary',
    accessedAt: '2026-07-27',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальні рецепти й кількості: UCLH Department of Nutrition and Dietetics.',
    notesUk:
      'Production зберігає чотири окремі source-original смузі, точні кількості, вихід в одну порцію та блендування протягом 1 хвилини до однорідності.',
  },
  {
    id: 'food-network-basic-polenta',
    title: 'Basic Polenta',
    publisher: 'Food Network',
    author: 'Giada De Laurentiis',
    url: 'https://www.foodnetwork.com/recipes/giada-de-laurentiis/basic-polenta-recipe-1915185',
    sourceType: 'culinary',
    accessedAt: '2026-07-27',
    verificationStatus: 'professional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Giada De Laurentiis, Food Network.',
    notesUk:
      'Production зберігає чотири source-original інгредієнти, вихід у шість порцій, час 5/25/30 хвилин і endpoint густої polenta з м’якою крупою без адаптацій.',
  },
  {
    id: 'msk-low-fiber-diet',
    title: 'Low-Fiber Diet',
    publisher: 'Memorial Sloan Kettering Cancer Center',
    author: 'Memorial Sloan Kettering Cancer Center',
    url: 'https://www.mskcc.org/cancer-care/patient-education/low-fiber-diet',
    sourceType: 'culinary',
    accessedAt: '2026-07-27',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Memorial Sloan Kettering Cancer Center.',
    notesUk:
      'Production зберігає source-original Banana Bread Muffins: 12 мафінів, усі 12 інгредієнтів, 177°C, 20–25 хвилин і подвійний endpoint без адаптацій.',
  },
  {
    id: 'tamu-better-living-basics-rice-porridge',
    title: 'Rice Porridge',
    publisher: 'Texas A&M AgriLife Extension',
    author: 'Texas A&M AgriLife Extension',
    url: 'https://agrilifeextension.tamu.edu/wp-content/uploads/2025/04/Better-Living-Basics-Newsletter-February-2025_Compress.pdf',
    sourceType: 'culinary',
    accessedAt: '2026-07-27',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Texas A&M AgriLife Extension.',
    notesUk:
      'Production зберігає source-original Rice Porridge на 8 порцій без optional sweetener і toppings та без адаптацій.',
  },
  {
    id: 'nhs-scrambly-eggs-muffin',
    title: 'Scrambly eggs on muffins recipe',
    publisher: 'NHS Best Start in Life',
    author: 'NHS editorial team',
    url: 'https://www.nhs.uk/best-start-in-life/baby/recipes-and-meal-ideas/scrambly-egg-on-muffins/',
    sourceType: 'culinary',
    accessedAt: '2026-07-27',
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: NHS Best Start in Life.',
    notesUk:
      'Production зберігає source-original дитячу порцію, точний поділ спреду та cooked-through endpoint без адаптацій.',
  },
  {
    id: 'myplate-easy-chicken-dumplings',
    title: 'Easy Chicken and Dumplings',
    publisher: 'USDA MyPlate',
    author: 'University of Illinois Extension Service',
    url: 'https://www.myplate.gov/recipes/supplemental-nutrition-assistance-program-snap/easy-chicken-and-dumplings',
    sourceType: 'culinary',
    accessedAt: '2026-07-28',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Wellness Ways Resource Book, University of Illinois Extension Service; опубліковано USDA MyPlate.',
    notesUk:
      'Production зберігає source-original формулу на 2 порції без optional 1/4 tsp солі для супу та без адаптацій.',
  },
  {
    id: 'bwh-baked-stuffed-chicken-spinach-goat-cheese',
    title: 'Baked Stuffed Chicken with Spinach and Goat Cheese',
    publisher: 'Brigham and Women’s Hospital',
    author: 'BWH Pavilion',
    url: 'https://www.brighamandwomens.org/patients-and-families/meals-and-nutrition/bwh-nutrition-and-wellness-hub/recipes/baked-stuffed-chicken-with-spinach',
    sourceType: 'culinary',
    accessedAt: '2026-07-29',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: BWH Pavilion, Brigham and Women’s Hospital.',
    notesUk:
      'Production зберігає source-original формулу на 2 порції, підрум’янення, 20-хвилинне запікання та endpoint 165°F без адаптацій.',
  },
  {
    id: 'ahs-creamy-mashed-potatoes',
    title: 'Creamy Mashed Potatoes',
    publisher: 'Alberta Health Services',
    author: 'Alberta Health Services Nutrition Services',
    url: 'https://www.albertahealthservices.ca/assets/info/nutrition/if-nfs-hcp-creamy-mashed-potatoes.pdf',
    sourceType: 'culinary',
    accessedAt: '2026-07-29',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Alberta Health Services Nutrition Services.',
    notesUk:
      'Production зберігає source-original формулу на 3 порції по 1 cup/268 г, one-pot cream cooking і cheddar endpoint без адаптацій.',
  },
  {
    id: 'msk-sweet-potato-leek-soup',
    title: 'Sweet Potato and Leek Soup',
    publisher: 'Memorial Sloan Kettering Cancer Center',
    author: 'Memorial Sloan Kettering Cancer Center',
    url: 'https://www.mskcc.org/nutrition-cancer/recipes/sweet-potato-and-leek-soup',
    sourceType: 'culinary',
    accessedAt: '2026-07-29',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Memorial Sloan Kettering Cancer Center.',
    notesUk:
      'Production зберігає source-original fresh-steamed sweet-potato formula на 6 порцій і double-purée sequence; optional pumpkin oil виключено.',
  },
  {
    id: 'ada-easy-perfectly-poached-chicken-breast',
    title: 'Easy Perfectly Poached Chicken Breast',
    publisher: 'American Diabetes Association, Diabetes Food Hub',
    author: 'Homemade',
    url: 'https://diabetesfoodhub.org/recipes/easy-perfectly-poached-chicken-breast',
    sourceType: 'culinary',
    accessedAt: '2026-07-29',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Homemade; опубліковано American Diabetes Association Diabetes Food Hub.',
    notesUk:
      'Production зберігає source-original формулу на 4 грудки по 4 oz, covered-low poaching sequence та endpoint 165°F без адаптацій.',
  },
  {
    id: 'illinois-extension-white-rice-vegetables',
    title: 'White Rice with Vegetables',
    publisher: 'University of Illinois Extension',
    author: 'University of Illinois Extension',
    url: 'https://extension.illinois.edu/diabetes/recipes/white-rice-vegetables',
    sourceType: 'culinary',
    accessedAt: '2026-07-29',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: University of Illinois Extension.',
    notesUk:
      'Production зберігає fixed source-original base на 6 порцій по 1/2 cup; source-explicit optional vegetables не входять до computational formula.',
  },
  {
    id: 'nmfs-fishery-leaflet-269-steamed-cod',
    title: 'Steamed Cod',
    publisher:
      'National Marine Fisheries Service, U.S. Fish and Wildlife Service',
    author: 'Rose G. Kerr',
    url: 'https://spo.nmfs.noaa.gov/Fishery%20Leaflets/leaflet269.pdf',
    sourceType: 'culinary',
    accessedAt: '2026-07-30',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Fishery Leaflet 269, U.S. Fish and Wildlife Service.',
    notesUk:
      'Production зберігає 2 lb cod як NIST-supported 907.18474 г, exact pressure-steam process 8 хвилин при 15 lb pressure і zero-pressure endpoint.',
  },
  {
    id: 'boland-handbook-invalid-cooking',
    title: 'A Handbook of Invalid Cooking',
    publisher: 'The Century Co.; Project Gutenberg',
    author: 'Mary A. Boland',
    url: 'https://www.gutenberg.org/cache/epub/54568/pg54568-images.html',
    sourceType: 'historical',
    accessedAt: '2026-07-30',
    verificationStatus: 'professional_verified',
    attribution:
      'Оригінальні рецепти й кількості: Mary A. Boland, instructor in cooking at the Johns Hopkins Hospital Training-School for Nurses.',
    notesUk:
      'Production зберігає source-original Arrowroot Gruel і Oyster-Tea No. 1; historical saltspoon нормалізовано за перевіреною таблицею 4 saltspoonfuls = 1 teaspoonful.',
  },
  {
    id: 'quaker-quick-grits',
    title: 'Quick Grits: Original',
    publisher: 'Quaker Oats',
    author: 'Quaker Oats',
    url: 'https://www.quakeroats.com/products/hot-cereals/grits/quick-grits',
    sourceType: 'culinary',
    accessedAt: '2026-07-30',
    verificationStatus: 'professional_verified',
    attribution: 'Оригінальна формула й інструкція: Quaker Oats.',
    notesUk:
      'Production зберігає окрему Quick Grits identity, 4-serving water formula, 5–7-minute window і thickened endpoint; optional salt виключено.',
  },
  {
    id: 'quaker-old-fashioned-standard-grits',
    title: 'Old Fashioned: Standard Grits',
    publisher: 'Quaker Oats',
    author: 'Quaker Oats',
    url: 'https://www.quakeroats.com/products/hot-cereals/grits/grits-old-fashioned',
    sourceType: 'culinary',
    accessedAt: '2026-07-30',
    verificationStatus: 'professional_verified',
    attribution: 'Оригінальна формула й інструкція: Quaker Oats.',
    notesUk:
      'Production зберігає окрему Old Fashioned Standard Grits identity, 4-serving water formula, 15–20-minute window і thickened endpoint; optional salt виключено.',
  },
  {
    id: 'act-mixing-bowl-healthy-recipes',
    title: 'The Mixing Bowl — Healthy Recipes for One or Two',
    publisher: 'ACT Government',
    author: 'ACT Government',
    url: 'https://www.act.gov.au/__data/assets/pdf_file/0004/2163388/The-Mixing-Bowl_-Healthy-Recipes-for-One-or-Two.pdf',
    sourceType: 'culinary',
    accessedAt: '2026-07-30',
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: ACT Government.',
    notesUk:
      'Production зберігає Boiled Potatoes на 2 порції: 3 peeled quartered medium potatoes, 1 litre water, around 15 minutes until soft through.',
  },
  {
    id: 'mayo-black-bean-burgers-chipotle-ketchup',
    title: 'Black bean burgers with chipotle ketchup',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/black-bean-burgers-with-chipotle-ketchup/rcp-20049605',
    sourceType: 'culinary',
    accessedAt: '2026-07-30',
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: Mayo Clinic Staff.',
    notesUk:
      'Production зберігає повну source-original формулу шести бургерів, включно з chipotle ketchup, усіма toppings і bounded 60–70/7–9-minute stages.',
  },
  {
    id: 'medlineplus-watermelon-cooler',
    title: 'Watermelon Cooler',
    publisher: 'MedlinePlus, U.S. National Library of Medicine',
    author: 'Food Hero',
    url: 'https://medlineplus.gov/recipes/watermelon-cooler/',
    sourceType: 'culinary',
    accessedAt: '2026-07-30',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Food Hero; опубліковано MedlinePlus, U.S. National Library of Medicine.',
    notesUk:
      'Production зберігає точну двокомпонентну формулу, 3 порції по 1 cup, smooth endpoint і правило охолодити залишки протягом 2 годин.',
  },
  {
    id: 'nhs-mini-apple-banana-muffins',
    title: 'Mini apple and banana muffins recipe',
    publisher: 'NHS Healthier Families',
    author: 'NHS editorial team',
    url: 'https://www.nhs.uk/healthier-families/recipes/mini-apple-and-banana-muffins/',
    sourceType: 'culinary',
    accessedAt: '2026-07-30',
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: NHS Healthier Families.',
    notesUk:
      'Production зберігає fixed base на 12 мафінів; vanilla та mixed-spice-or-cinnamon choice лишаються optional, а 20–25-minute range і risen/golden endpoint не скорочені.',
  },
  {
    id: 'mayo-watermelon-cranberry-agua-fresca',
    title: 'Watermelon-cranberry agua fresca',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/watermeloncranberry-agua-fresca/rcp-20049628',
    sourceType: 'culinary',
    accessedAt: '2026-07-30',
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: Mayo Clinic Staff.',
    notesUk:
      'Production зберігає 2 1/2 lb watermelon із source-authored about-7-cup equivalent, fine-sieve process і 6 servings about 3/4 cup без false precision.',
  },
  {
    id: 'mayo-tofu-bok-choy',
    title: 'Tofu with bok choy',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/tofu-hoisin-with-baby-bok-choy/rcp-20049904',
    sourceType: 'culinary',
    accessedAt: '2026-07-30',
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: Mayo Clinic Staff.',
    notesUk:
      'Production зберігає fixed formula на 4 тарілки, 10-хвилинне пресування, 450°F, 10–15 хвилин запікання та 6–8 хвилин готування bok choy на парі.',
  },
  {
    id: 'mayo-quinoa-risotto-arugula-parmesan',
    title: 'Quinoa risotto with arugula and Parmesan',
    publisher: 'Mayo Clinic',
    author: 'Mayo Clinic Staff',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/recipes/quinoa-risotto-with-arugula-and-parmesan/rcp-20049874',
    sourceType: 'culinary',
    accessedAt: '2026-07-30',
    verificationStatus: 'institutional_verified',
    attribution: 'Оригінальний рецепт і кількості: Mayo Clinic Staff.',
    notesUk:
      'Production зберігає всі 11 ingredients, approximately-one-cup serving, повну послідовність і endpoints quinoa without adaptation.',
  },
  {
    id: 'medlineplus-baked-apple-chips',
    title: 'Baked Apple Chips',
    publisher: 'MedlinePlus, U.S. National Library of Medicine',
    author: 'Food Hero',
    url: 'https://medlineplus.gov/recipes/baked-apple-chips/',
    sourceType: 'culinary',
    accessedAt: '2026-07-30',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Food Hero; опубліковано MedlinePlus, U.S. National Library of Medicine.',
    notesUk:
      'Production зберігає 2 large apples, optional cinnamon/core handling, 200°F, two one-hour stages plus open-ended dryness endpoint and storage guidance.',
  },
  {
    id: 'medlineplus-baked-tortilla-chips',
    title: 'Baked Tortilla Chips',
    publisher: 'MedlinePlus, U.S. National Library of Medicine',
    author: 'Food Hero',
    url: 'https://medlineplus.gov/recipes/baked-tortilla-chips/',
    sourceType: 'culinary',
    accessedAt: '2026-07-30',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Food Hero; опубліковано MedlinePlus, U.S. National Library of Medicine.',
    notesUk:
      'Production зберігає plain baseline і всі optional salt/oil-or-spray/seasoning branches, authored 375–450°F та 5–10-minute ranges.',
  },
  {
    id: 'medlineplus-banana-boats',
    title: 'Banana Boats',
    publisher: 'MedlinePlus, U.S. National Library of Medicine',
    author: 'Food Hero',
    url: 'https://medlineplus.gov/recipes/banana-boats/',
    sourceType: 'culinary',
    accessedAt: '2026-07-30',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Food Hero; опубліковано MedlinePlus, U.S. National Library of Medicine.',
    notesUk:
      'Production зберігає primary grill/campfire formula, medium-high heat about 5 minutes until warm, cooling and two-hour leftover rule; foil is equipment.',
  },
  {
    id: 'medlineplus-frozen-strawberry-yogurt',
    title: 'Frozen Strawberry Yogurt',
    publisher: 'MedlinePlus, U.S. National Library of Medicine',
    author: 'Food Hero',
    url: 'https://medlineplus.gov/recipes/frozen-strawberry-yogurt/',
    sourceType: 'culinary',
    accessedAt: '2026-11-27',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Food Hero; опубліковано MedlinePlus, U.S. National Library of Medicine.',
    notesUk:
      'Production зберігає fixed formula на 7 порцій по 1/2 cup (126 г), blend 2–4 хвилини та правило зберігання в морозильнику до 1 місяця.',
  },
  {
    id: 'spectrum-sweet-potato-carrot-puree',
    title: 'Sweet Potato and Carrot Puree',
    publisher: 'Spectrum Health Culinary Medicine',
    author: 'Health Meets Food',
    url: 'https://assets.contentstack.io/v3/assets/blt7b132cfc09cf5e18/bltf6444cc5e24ef654/Sweet_Potato_and_Carrot_Puree.pdf',
    sourceType: 'culinary',
    accessedAt: '2026-11-27',
    verificationStatus: 'institutional_verified',
    attribution:
      'Оригінальний рецепт і кількості: Health Meets Food; представлено Spectrum Health Culinary Medicine (© Spectrum Health 09.2018).',
    notesUk:
      'Production зберігає 1 1/2 lb батату, 1 cup моркви та 1/4 cup води на 8 порцій по 1/2 cup; 3 quarts води для варіння є process water без закупівельної позиції.',
  },
] satisfies RecipeSource[]);

function product(
  id: string,
  canonicalNameUk: string,
  shoppingCategory: ProductDefinition['shoppingCategory'],
  defaultPurchaseUnit: ProductDefinition['defaultPurchaseUnit'],
  allowedUnits: ProductDefinition['allowedUnits'] = [defaultPurchaseUnit],
  notesUk?: string,
): ProductDefinition {
  return {
    id,
    canonicalNameUk,
    shoppingCategory,
    defaultPurchaseUnit,
    allowedUnits,
    aliasesUk: [],
    ...(notesUk ? { notesUk } : {}),
  };
}

export const productionProducts = parseProductDefinitionCollection([
  product('rice-pudding-dry', 'рис для пудингу', 'grains', 'g'),
  product('milk-whole', 'незбиране молоко', 'dairy', 'ml', ['ml', 'tbsp']),
  product('sugar-caster', 'дрібний цукор', 'other', 'g'),
  product('vanilla-pod', 'стручок ванілі', 'spices', 'piece'),
  product(
    'cod-fillet',
    'філе тріски',
    'fish',
    'piece',
    ['piece', 'g'],
    'Batch 01 використовує штуки з діапазоном 113–142 г; Batch 02 має точні 2 філе по 150 г і використовує загальну масу 300 г.',
  ),
  product('lemon', 'лимон', 'fruits', 'piece'),
  product('seafood-seasoning-blend', 'суміш приправ Old Bay', 'spices', 'tsp'),
  product('apple', 'яблуко', 'fruits', 'piece', ['piece', 'g']),
  product('cinnamon-ground', 'мелена кориця', 'spices', 'tsp'),
  product('turmeric-ground', 'мелена куркума', 'spices', 'tsp'),
  product('nutmeg-ground', 'мелений мускатний горіх', 'spices', 'tsp'),
  product('ginger-fresh', 'свіжий імбир', 'spices', 'tsp', ['tsp', 'g']),
  product('water', 'вода', 'other', 'ml', ['ml', 'l', 'cup', 'tbsp']),
  product('onion-yellow', 'ріпчаста цибуля', 'vegetables', 'piece', [
    'piece',
    'cup',
  ]),
  product('pumpkin-puree', 'гарбузове пюре', 'vegetables', 'g'),
  product(
    'vegetable-broth-unsalted',
    'несолоний овочевий бульйон',
    'other',
    'ml',
  ),
  product('milk-fat-free', 'знежирене молоко', 'dairy', 'ml', ['ml', 'tbsp']),
  product('green-onion-top', 'зелена цибуля', 'herbs', 'piece'),
  product('potato-russet', 'картопля Russet', 'vegetables', 'g', [
    'g',
    'kg',
    'piece',
  ]),
  product('garlic-clove', 'зубчик часнику', 'vegetables', 'piece', [
    'piece',
    'tsp',
    'tbsp',
  ]),
  product(
    'margarine-trans-fat-free',
    'маргарин без трансжирів',
    'oils',
    'tbsp',
  ),
  product('parsley-fresh', 'свіжа петрушка', 'herbs', 'tbsp'),
  product('oats', 'вівсяні пластівці', 'grains', 'g'),
  product('milk-unspecified', 'молоко (жирність не визначена)', 'dairy', 'ml', [
    'ml',
    'l',
    'cup',
  ]),
  product('carrot', 'морква', 'vegetables', 'g', ['g', 'kg', 'piece', 'cup']),
  product(
    'vegetable-stock-reduced-salt',
    'овочевий бульйон зі зниженим вмістом солі',
    'other',
    'ml',
    ['ml', 'cup'],
  ),
  product(
    'soft-cheese-lower-fat',
    'м’який сир зі зниженим вмістом жиру',
    'dairy',
    'g',
  ),
  product('black-pepper-ground', 'мелений чорний перець', 'spices', 'pinch', [
    'pinch',
    'tsp',
  ]),
  product('coriander-fresh', 'свіжий коріандр', 'herbs', 'bunch', [
    'bunch',
    'tbsp',
    'g',
  ]),
  product('milk-low-fat', 'нежирне молоко', 'dairy', 'ml', ['ml', 'cup']),
  product('semolina-durum', 'манна крупа з твердої пшениці', 'grains', 'g'),
  product('sugar-granulated', 'цукор-пісок', 'other', 'tbsp', ['tbsp', 'tsp']),
  product('butter', 'вершкове масло', 'oils', 'tbsp', ['tbsp', 'tsp', 'cup']),
  product('salt', 'сіль', 'spices', 'tsp', ['tsp', 'pinch']),
  product('egg', 'куряче яйце', 'eggs', 'piece'),
  product('olive-oil', 'оливкова олія', 'oils', 'tsp', ['tsp', 'tbsp', 'ml']),
  product('tomato-roma', 'помідор Roma', 'vegetables', 'piece'),
  product('oregano-fresh', 'свіжий орегано', 'herbs', 'tbsp', ['tbsp', 'tsp']),
  product('cumin-ground', 'мелений кумин', 'spices', 'tsp'),
  product('bay-leaf', 'лавровий лист', 'spices', 'piece'),
  product(
    'bell-pepper-yellow',
    'жовтий солодкий перець',
    'vegetables',
    'piece',
  ),
  product('zucchini', 'кабачок цукіні', 'vegetables', 'piece', ['piece', 'g']),
  product('lemon-zest', 'лимонна цедра', 'fruits', 'tbsp'),
  product('kosher-salt', 'кошерна сіль', 'spices', 'tsp'),
  product('fennel-bulb', 'цибулина фенхелю', 'vegetables', 'piece'),
  product('onion-red-chopped', 'нарізана червона цибуля', 'vegetables', 'ml'),
  product(
    'chicken-broth-reduced-sodium',
    'курячий бульйон зі зниженим вмістом натрію',
    'other',
    'ml',
    ['ml', 'cup'],
  ),
  product('lemon-juice', 'лимонний сік', 'fruits', 'tsp', ['tsp', 'tbsp']),
  product('fennel-seeds', 'насіння фенхелю', 'spices', 'tsp'),
  product(
    'rice-short-grain-japanese',
    'короткозернистий японський рис',
    'grains',
    'g',
  ),
  product('chicken-breast-ground', 'фарш із курячої грудки', 'poultry', 'g'),
  product('parmesan-grated', 'тертий пармезан', 'dairy', 'tbsp', [
    'tbsp',
    'cup',
  ]),
  product('italian-seasoning', 'італійська суміш трав', 'spices', 'tsp'),
  product(
    'chicken-bouillon-low-sodium-granules',
    'гранули курячого бульйону зі зниженим вмістом натрію',
    'other',
    'tsp',
  ),
  product(
    'all-purpose-flour',
    'пшеничне борошно загального призначення',
    'grains',
    'tbsp',
    ['tbsp', 'cup', 'g'],
  ),
  product('capers', 'каперси', 'vegetables', 'tsp'),
  product('cauliflower-head', 'головка цвітної капусти', 'vegetables', 'piece'),
  product('leek', 'цибуля-порей', 'vegetables', 'piece', ['piece', 'tbsp']),
  product(
    'chicken-breast-bone-in-skinless',
    'куряча грудка без шкіри, на кістці',
    'poultry',
    'g',
    ['g'],
    'Source quantity: 3 грудки по 8 oz; shopping mass зберігає bone-in purchase identity.',
  ),
  product(
    'chicken-leg-thigh-bone-in-skinless',
    'куряча ніжка зі стегном без шкіри, на кістці',
    'poultry',
    'g',
    ['g'],
    'Source quantity: 3 ніжки зі стегном по 8 oz; не агрегувати з грудкою.',
  ),
  product('orange-juice', 'апельсиновий сік', 'fruits', 'ml', ['ml', 'cup']),
  product('rosemary-fresh', 'свіжий розмарин', 'herbs', 'tsp', [
    'tsp',
    'tbsp',
    'piece',
  ]),
  product('cabbage-napa', 'пекінська капуста Napa', 'vegetables', 'piece'),
  product('paprika-ground', 'мелена паприка', 'spices', 'tsp', ['tsp', 'tbsp']),
  product('chili-powder', 'порошок чилі', 'spices', 'tsp'),
  product('pepper-fresno-red', 'червоний перець Fresno', 'vegetables', 'piece'),
  product('lime', 'лайм', 'fruits', 'piece'),
  product('tomatillo-salsa', 'сальса з томатільйо', 'other', 'tbsp'),
  product(
    'wheat-tortilla-6-inch',
    'пшенична тортилья 6 inch',
    'bakery',
    'piece',
  ),
  product('banana-large-ripe', 'великий стиглий банан', 'fruits', 'piece'),
  product('raspberry', 'малина', 'fruits', 'g'),
  product(
    'greek-yoghurt-fat-free',
    'грецький йогурт 0% жирності',
    'dairy',
    'tbsp',
  ),
  product('chicken-broth-unsalted', 'несолоний курячий бульйон', 'other', 'ml'),
  product(
    'evaporated-skim-milk',
    'концентроване знежирене молоко',
    'dairy',
    'ml',
  ),
  product('mace-ground', 'мелений мацис', 'spices', 'tsp'),
  product('chives-fresh', 'свіжа шніт-цибуля', 'herbs', 'tbsp'),
  product('potato-medium', 'середня картоплина', 'vegetables', 'piece'),
  product(
    'chicken-breast-boneless-skinless',
    'куряча грудка без кістки та шкіри',
    'poultry',
    'g',
    ['g', 'piece'],
  ),
  product('balsamic-vinegar', 'бальзамічний оцет', 'other', 'ml'),
  product('brown-sugar', 'коричневий цукор', 'other', 'tbsp', [
    'tbsp',
    'tsp',
    'cup',
  ]),
  product('thyme-fresh', 'свіжий чебрець', 'herbs', 'tsp'),
  product('mustard-dry', 'суха гірчиця', 'spices', 'tsp'),
  product('feta-crumbled', 'кришена фета', 'dairy', 'tbsp'),
  product('sole-fillet', 'філе камбали sole', 'fish', 'g'),
  product('onion-powder', 'цибулевий порошок', 'spices', 'tsp'),
  product('garlic-powder', 'часниковий порошок', 'spices', 'tsp'),
  product('thyme-dried', 'сушений чебрець', 'herbs', 'tsp'),
  product('oregano-dried', 'сушений орегано', 'herbs', 'tsp'),
  product('cayenne-pepper', 'кайєнський перець', 'spices', 'tsp'),
  product('chicken-whole', 'ціла курка', 'poultry', 'g'),
  product('tomato-fresh', 'свіжий помідор', 'vegetables', 'piece'),
  product('basil-fresh', 'свіжий базилік', 'herbs', 'tbsp'),
  product('halibut-fillet', 'філе палтуса', 'fish', 'g'),
  product('white-sea-bass-fillet', 'філе білого морського окуня', 'fish', 'g'),
  product(
    'salt-free-herb-seasoning-blend',
    'безсольова суміш трав',
    'spices',
    'tsp',
  ),
  product('cornish-hen-whole', 'ціла корнішська курка', 'poultry', 'g'),
  product('orange-fresh', 'свіжий апельсин', 'fruits', 'piece'),
  product(
    'beet-medium',
    'середній буряк (золотистий або червоний)',
    'vegetables',
    'piece',
  ),
  product('honey-dark', 'темний мед', 'other', 'tbsp'),
  product('orange-liqueur', 'апельсиновий лікер', 'other', 'tbsp'),
  product('mint-fresh', 'свіжа м’ята', 'herbs', 'piece'),
  product(
    'blueberry-fresh-or-frozen',
    'чорниця свіжа або заморожена',
    'fruits',
    'g',
  ),
  product('banana-small-ripe', 'малий стиглий банан', 'fruits', 'piece', [
    'piece',
    'g',
  ]),
  product('vanilla-extract', 'ванільний екстракт', 'spices', 'tsp'),
  product('crumpet', 'крампет', 'bakery', 'piece'),
  product('tomato-puree', 'томатне пюре', 'vegetables', 'tbsp'),
  product('mixed-herbs-dried', 'суміш сушених трав', 'herbs', 'tsp'),
  product(
    'hard-cheese-reduced-fat',
    'твердий сир зі зниженим вмістом жиру',
    'dairy',
    'g',
  ),
  product('spread-lower-fat', 'спред зі зниженим вмістом жиру', 'oils', 'g'),
  product('banana-ripe', 'стиглий банан', 'fruits', 'piece'),
  product(
    'greek-yoghurt-low-fat-natural',
    'натуральний грецький йогурт зі зниженим вмістом жиру',
    'dairy',
    'tbsp',
  ),
  product(
    'wholemeal-self-raising-flour',
    'цільнозернове самопідіймальне борошно',
    'grains',
    'g',
  ),
  product('baking-powder', 'розпушувач', 'other', 'tsp'),
  product(
    'yoghurt-low-fat-natural',
    'натуральний йогурт зі зниженим вмістом жиру',
    'dairy',
    'tbsp',
  ),
  product('cranberries-dried', 'сушена журавлина', 'fruits', 'g'),
  product(
    'apricots-ready-to-eat',
    'готова до споживання курага',
    'fruits',
    'g',
  ),
  product('sultanas', 'родзинки султана', 'fruits', 'g'),
  product(
    'apple-juice-unsweetened',
    'несолоджений яблучний сік',
    'fruits',
    'ml',
  ),
  product('salad-potatoes', 'салатна картопля', 'vegetables', 'g'),
  product('pine-nuts', 'кедрові горіхи', 'other', 'g'),
  product('aubergine', 'баклажан', 'vegetables', 'piece'),
  product('bell-pepper-red', 'червоний солодкий перець', 'vegetables', 'piece'),
  product('red-pesto', 'червоний песто', 'other', 'tbsp'),
  product('parsnip', 'пастернак', 'vegetables', 'g', ['g', 'kg']),
  product('vegetable-oil', 'рослинна олія', 'oils', 'tbsp', ['tbsp', 'tsp']),
  product(
    'potato-baking-large',
    'велика картоплина для запікання',
    'vegetables',
    'piece',
  ),
  product('peanut-butter', 'арахісова паста', 'other', 'tbsp', ['tbsp', 'tsp']),
  product('raisins', 'родзинки', 'fruits', 'tbsp', ['tbsp', 'tsp']),
  product(
    'tofu-silken',
    'шовковий тофу',
    'dairy_alternatives',
    'g',
    ['g', 'kg'],
    'Silken tofu є окремою м’якою identity; не зливається з extra-firm або іншими видами тофу.',
  ),
  product(
    'vanilla-unspecified',
    'ваніль (вид не уточнено)',
    'spices',
    'tsp',
    ['tsp'],
    'Source називає vanilla без уточнення extract; identity не підміняється на vanilla extract або vanilla pod.',
  ),
  product(
    'tomatoes-chopped-tinned',
    'нарізані консервовані помідори',
    'vegetables',
    'g',
    ['g', 'kg'],
  ),
  product(
    'chickpeas-tinned-drained',
    'консервований нут без рідини',
    'vegetables',
    'g',
    ['g', 'kg'],
  ),
  product('spinach', 'шпинат', 'vegetables', 'g', ['g', 'kg']),
  product('soy-sauce-light', 'світлий соєвий соус', 'other', 'ml'),
  product('mirin', 'мірін', 'other', 'ml'),
  product('kombu', 'комбу', 'other', 'g', ['g', 'kg']),
  product('shiitake-dried', 'сушені гриби шіїтаке', 'vegetables', 'g', [
    'g',
    'kg',
  ]),
  product('edamame', 'едамаме', 'vegetables', 'g', ['g', 'kg']),
  product('mango', 'манго', 'fruits', 'g', ['g', 'kg']),
  product('avocado', 'авокадо', 'fruits', 'g', ['g', 'kg']),
  product('pineapple-fresh', 'свіжий ананас', 'fruits', 'g', ['g', 'kg']),
  product('coconut-water', 'кокосова вода', 'other', 'ml', ['ml', 'l']),
  product('beetroot-small-raw', 'малий сирий буряк', 'vegetables', 'g', [
    'g',
    'kg',
  ]),
  product(
    'peach-canned-in-juice',
    'персик, консервований у соку',
    'fruits',
    'g',
    ['g', 'kg'],
  ),
  product(
    'yoghurt-plain-unspecified-fat',
    'натуральний йогурт (жирність не визначена)',
    'dairy',
    'g',
    ['g', 'kg'],
  ),
  product(
    'cornmeal-yellow',
    'жовта кукурудзяна крупа',
    'grains',
    'ml',
    ['ml'],
    'Source quantity 1 3/4 US cups збережено як точний об’єм 414.02935 мл за чинною NIST-конвенцією; cup→g не застосовано.',
  ),
  product(
    'greek-yoghurt-plain-unspecified-fat',
    'натуральний грецький йогурт (жирність не визначена)',
    'dairy',
    'cup',
  ),
  product('flour-unspecified', 'борошно (тип не визначено)', 'grains', 'cup'),
  product('baking-soda', 'харчова сода', 'other', 'tsp'),
  product('ginger-ground', 'мелений імбир', 'spices', 'tsp'),
  product(
    'banana-overripe-mashed',
    'перестиглий банан, розім’ятий у пюре',
    'fruits',
    'cup',
  ),
  product(
    'white-rice-unspecified',
    'білий рис (сорт не визначено)',
    'grains',
    'cup',
  ),
  product('vegetable-oil-spread', 'спред на рослинній олії', 'oils', 'tsp'),
  product('cherry-tomato', 'помідор чері', 'vegetables', 'piece'),
  product(
    'mushroom-unspecified',
    'гриб (вид не визначено)',
    'vegetables',
    'piece',
  ),
  product(
    'yoghurt-plain-full-fat',
    'натуральний жирний йогурт',
    'dairy',
    'tbsp',
  ),
  product('english-muffin-white', 'білий англійський мафін', 'bakery', 'piece'),
  product('coriander-ground', 'мелений коріандр', 'spices', 'tsp'),
  product(
    'soy-sauce-low-sodium',
    'соєвий соус зі зниженим вмістом натрію',
    'other',
    'tbsp',
  ),
  product('sugar-unspecified', 'цукор (вид не визначено)', 'other', 'tbsp'),
  product('curry-powder', 'порошок карі', 'spices', 'tsp'),
  product(
    'coconut-milk-unspecified-fat',
    'кокосове молоко (жирність не визначена)',
    'dairy_alternatives',
    'cup',
  ),
  product(
    'cooked-chicken-diced-unspecified',
    'готова курятина, нарізана кубиками (частина не визначена)',
    'poultry',
    'cup',
    ['cup'],
    'Джерело визначає cooked diced chicken без уточнення частини туші; не агрегувати з сирою курячою грудкою.',
  ),
  product('goat-cheese', 'козячий сир', 'dairy', 'g'),
  product(
    'mrs-dash-seasoning-unspecified',
    'суміш приправ Mrs. Dash (варіант не визначено)',
    'spices',
    'tsp',
  ),
  product('skim-milk-powder', 'сухе знежирене молоко', 'dairy', 'cup'),
  product('half-and-half-cream', 'вершки half-and-half', 'dairy', 'cup'),
  product(
    'cheddar-cheese-grated-unspecified',
    'тертий сир чедер (вид не визначено)',
    'dairy',
    'cup',
  ),
  product(
    'sweet-potato-medium-steamed',
    'середній батат, приготований на парі',
    'vegetables',
    'piece',
  ),
  product(
    'vegetable-stock-unspecified',
    'овочевий бульйон (вміст натрію не визначено)',
    'other',
    'cup',
  ),
  product(
    'celery-stalk',
    'стебло селери',
    'vegetables',
    'piece',
    ['piece'],
    'Підготовчий стан (нарізане стебло) зберігається на ingredient record.',
  ),
  product(
    'rice-long-grain-white-dry',
    'довгозернистий білий рис',
    'grains',
    'cup',
    ['cup'],
    'Суха long-grain white rice identity; не агрегувати з cooked або unspecified white rice.',
  ),
  product(
    'arrowroot-starch-dry',
    'сухий арорутовий крохмаль',
    'grains',
    'tbsp',
    ['tbsp'],
    'Source-native dry arrowroot identity; не агрегувати з кукурудзяним або іншим крохмалем.',
  ),
  product(
    'oyster-fresh',
    'свіжа устриця',
    'fish',
    'piece',
    ['piece'],
    'Count-based fresh oyster identity; масу з кількості не виводити.',
  ),
  product(
    'quaker-quick-grits-dry',
    'суха крупа Quaker Quick Grits',
    'grains',
    'cup',
    ['cup'],
    'Branded quick hominy grits; не агрегувати з cornmeal, polenta або old-fashioned grits.',
  ),
  product(
    'quaker-old-fashioned-standard-grits-dry',
    'суха крупа Quaker Old Fashioned Standard Grits',
    'grains',
    'cup',
    ['cup'],
    'Branded old-fashioned hominy grits; не агрегувати з cornmeal, polenta або quick grits.',
  ),
  product(
    'black-beans-dry',
    'суха чорна квасоля',
    'vegetables',
    'cup',
    ['cup'],
    'Source-native dry black beans; не агрегувати з cooked, canned або drained beans.',
  ),
  product('tomato-paste', 'томатна паста', 'vegetables', 'tbsp'),
  product('wine-vinegar', 'винний оцет', 'other', 'tbsp'),
  product(
    'chipotle-chili-adobo',
    'перець чипотле в соусі адобо',
    'spices',
    'piece',
  ),
  product('canola-oil', 'канолова олія', 'oils', 'tbsp'),
  product(
    'brown-rice-cooked',
    'готовий коричневий рис',
    'grains',
    'cup',
    ['cup'],
    'Cooked brown-rice identity; не агрегувати із dry або white rice.',
  ),
  product('pecan', 'горіх пекан', 'other', 'cup'),
  product(
    'whole-grain-breadcrumbs-fresh',
    'свіжі цільнозернові хлібні крихти',
    'bakery',
    'cup',
  ),
  product(
    'whole-grain-hamburger-bun',
    'цільнозернова булочка для бургера',
    'bakery',
    'piece',
  ),
  product('tomato-slice', 'скибочка помідора', 'vegetables', 'piece'),
  product('red-onion-slice', 'скибочка червоної цибулі', 'vegetables', 'piece'),
  product('bibb-lettuce-leaf', 'лист салату Bibb', 'vegetables', 'piece'),
  product(
    'watermelon-seedless-prepared',
    'підготовлений кавун без насіння',
    'fruits',
    'cup',
    ['cup'],
    'Cup-based source quantity після видалення шкірки/насіння; mass-volume conversion не застосовувати.',
  ),
  product('banana-medium', 'середній банан', 'fruits', 'piece'),
  product(
    'mixed-spice-or-cinnamon-ground',
    'мелена суміш спецій або мелена кориця',
    'spices',
    'tsp',
    ['tsp'],
    'Source-authored optional choice; не перетворювати на required ingredient і не вибирати одну гілку.',
  ),
  product(
    'cranberry-juice-fruit-sweetened',
    'підсолоджений фруктами журавлинний сік або нектар',
    'fruits',
    'cup',
  ),
  product('lime-juice-fresh', 'свіжий сік лайма', 'fruits', 'cup'),
  product(
    'tofu-firm-drained',
    'твердий тофу, відціджений',
    'dairy_alternatives',
    'lb',
    ['lb'],
    'Firm drained tofu; не агрегувати із silken tofu або extra-firm tofu.',
  ),
  product('hoisin-sauce', 'соус хойсін', 'other', 'tbsp'),
  product('rice-vinegar', 'рисовий оцет', 'other', 'tbsp'),
  product('dijon-mustard', 'діжонська гірчиця', 'spices', 'tsp'),
  product('chili-garlic-sauce', 'чилі-часниковий соус', 'spices', 'tsp'),
  product('baby-bok-choy-head', 'головка бейбі бок-чой', 'vegetables', 'piece'),
  product('sesame-oil', 'кунжутна олія', 'oils', 'tsp'),
  product(
    'quinoa-dry',
    'суха кіноа',
    'grains',
    'cup',
    ['cup'],
    'Source quantity виміряно до варіння; добре промити перед приготуванням.',
  ),
  product('arugula-fresh', 'свіжа рукола', 'vegetables', 'cup'),
  product(
    'shiitake-fresh',
    'свіжі гриби шіїтаке',
    'vegetables',
    'cup',
    ['cup'],
    'Fresh sliced shiitake; не агрегувати із dried shiitake.',
  ),
  product(
    'whole-grain-corn-tortilla-6-to-8-inch',
    'цільнозернова кукурудзяна тортилья 6–8 inch',
    'bakery',
    'piece',
  ),
  product(
    'oil-unspecified',
    'олія (вид не визначено)',
    'oils',
    'tsp',
    ['tsp'],
    'Source optional branch називає oil без уточнення виду; не підміняти vegetable, olive або canola oil.',
  ),
  product(
    'tortilla-chip-seasoning-choice',
    'приправа для тортилья-чипсів (варіант не визначено)',
    'spices',
    'tsp',
    ['tsp'],
    'Source-authored optional choice: garlic powder, onion powder, cumin, chili powder або їхня суміш.',
  ),
  product(
    'banana-unspecified',
    'банан (розмір і стиглість не визначені)',
    'fruits',
    'piece',
  ),
  product(
    'pineapple-crushed-unspecified',
    'подрібнений ананас (вид не визначено)',
    'fruits',
    'tbsp',
    ['tbsp'],
    'Source не уточнює fresh або canned identity; не агрегувати з fresh pineapple.',
  ),
  product('coconut-flakes', 'кокосові пластівці', 'other', 'tbsp'),
  product(
    'strawberries-frozen-unsweetened',
    'заморожена полуниця без цукру',
    'fruits',
    'cup',
    ['cup'],
    'Frozen unsweetened strawberries; не агрегувати зі свіжою полуницею.',
  ),
  product(
    'yogurt-nonfat-plain',
    'натуральний знежирений йогурт',
    'dairy',
    'cup',
    ['cup'],
  ),
  product(
    'sweet-potato-raw',
    'батат сирий',
    'vegetables',
    'lb',
    ['lb'],
    'Source quantity у фунтах до очищення; не конвертувати і не агрегувати з бататом на парі.',
  ),
] satisfies ProductDefinition[]);

const profiles = {
  table4: 'classic-table-4',
  table5: 'classic-table-5',
  table5p: 'table-5p-pancreatitis',
  table8: 'classic-table-8',
  table9: 'classic-table-9',
  table10: 'classic-table-10',
  table12: 'classic-table-12',
  ucFlare: 'uc-flare',
  ucRemission: 'uc-remission',
} as const;

const historicalSources = [
  'mnau-dietology-2023',
  'nuph-therapeutical-nutrition',
];
const table5Sources = [...historicalSources, 'moz-order-931'];
const pancreatitisSources = [
  'espen-pancreatitis-2024',
  'moz-instruction-931',
  'mnau-dietology-2023',
];
const flareSources = [
  'ecco-ibd-diet-consensus-2025',
  'ccf-what-should-i-eat-ibd',
  'stanford-low-fiber-diet',
];
const remissionSources = [
  'ecco-ibd-diet-consensus-2025',
  'ccf-what-should-i-eat-ibd',
];

function compatibility(
  dietId: string,
  status: DietCompatibility['status'],
  rationaleUk: string,
  sourceIds: string[],
): DietCompatibility {
  return { dietId, status, rationaleUk, sourceIds };
}

function ingredient(
  productId: string,
  displayNameUk: string,
  amount: number,
  unit: Ingredient['unit'],
  shoppingCategory: Ingredient['shoppingCategory'],
  options: Partial<Pick<Ingredient, 'state' | 'optional' | 'noteUk'>> = {},
): Ingredient {
  return {
    productId,
    displayNameUk,
    amount,
    unit,
    shoppingCategory,
    state: options.state ?? 'unspecified',
    optional: options.optional ?? false,
    ...(options.noteUk ? { noteUk: options.noteUk } : {}),
  };
}

function auditedCompatibility(
  entries: readonly [DietCompatibility['status'], string][],
): DietCompatibility[] {
  const profileEvidence = [
    [profiles.table4, historicalSources],
    [profiles.table5, table5Sources],
    [profiles.table5p, pancreatitisSources],
    [profiles.table8, historicalSources],
    [profiles.table9, historicalSources],
    [profiles.table10, historicalSources],
    [profiles.table12, historicalSources],
    [profiles.ucFlare, flareSources],
    [profiles.ucRemission, remissionSources],
  ] as const;

  return profileEvidence.map(([dietId, sourceIds], index) => {
    const entry = entries[index];
    if (!entry)
      throw new Error('Audited compatibility має містити 9 клітинок.');
    return compatibility(dietId, entry[0], entry[1], [...sourceIds]);
  });
}

const rawRecipes = [
  {
    id: 'recipe-rice-pudding-gbc',
    slug: 'rysovyi-pudynh',
    titleUk: 'Рисовий пудинг',
    summaryUk:
      'Оригінальний рисовий пудинг Great British Chefs на незбираному молоці з ваніллю.',
    category: 'dessert',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk:
      '4 порції (миски); точний масовий або об’ємний вихід джерелом не визначено.',
    prepMinutes: 0,
    cookMinutes: 30,
    timeNotesUk:
      'Джерело не публікує окремий час підготовки; приготування триває приблизно 30 хвилин.',
    ingredients: [
      ingredient('rice-pudding-dry', 'Рис для пудингу', 100, 'g', 'grains', {
        state: 'dry',
      }),
      ingredient('milk-whole', 'Незбиране молоко', 400, 'ml', 'dairy', {
        state: 'raw',
      }),
      ingredient('sugar-caster', 'Дрібний цукор', 50, 'g', 'other', {
        state: 'dry',
      }),
      ingredient('vanilla-pod', 'Стручок ванілі', 1, 'piece', 'spices', {
        state: 'whole',
        noteUk: 'Використати насіння.',
      }),
    ],
    stepsUk: [
      'З’єднати рис, молоко, цукор і насіння ванілі та довести до слабкого кипіння.',
      'Готувати на малому вогні, регулярно перемішуючи, доки рис повністю не розм’якне.',
    ],
    technologyNotesUk: [
      'Якщо рис іще твердий, за потреби додати трохи молока. Джерело не визначає кількість; примітка не масштабується і не входить до закупівель.',
    ],
    warningsUk: [
      'Оригінал містить незбиране молоко й доданий цукор; сумісність залежить від конкретного профілю та переносимості.',
    ],
    dietCompatibility: [
      compatibility(
        profiles.table4,
        'individual_tolerance',
        'М’яка текстура, але переносимість молока й цукру різниться.',
        historicalSources,
      ),
      compatibility(
        profiles.table5,
        'not_compatible',
        'Оригінал містить незбиране молоко; погодженої нежирної адаптації немає.',
        table5Sources,
      ),
      compatibility(
        profiles.table5p,
        'individual_tolerance',
        'М’яка текстура можлива лише за дозволом фахівця; молоко й цукор не універсальні.',
        pancreatitisSources,
      ),
      compatibility(
        profiles.table8,
        'not_compatible',
        'Оригінал містить незбиране молоко та 50 г цукру.',
        historicalSources,
      ),
      compatibility(
        profiles.table9,
        'not_compatible',
        'Оригінал містить доданий цукор.',
        historicalSources,
      ),
      compatibility(
        profiles.table10,
        'not_compatible',
        'Для позитивного статусу потрібна непогоджена нежирна адаптація.',
        historicalSources,
      ),
      compatibility(
        profiles.table12,
        'compatible',
        'М’яка варена страва без смаження та гострих добавок.',
        historicalSources,
      ),
      compatibility(
        profiles.ucFlare,
        'individual_tolerance',
        'Грубої клітковини мало, але переносимість лактози й солодкого різниться.',
        flareSources,
      ),
      compatibility(
        profiles.ucRemission,
        'individual_tolerance',
        'Молочні продукти й солодкість потребують індивідуальної оцінки.',
        remissionSources,
      ),
    ],
    allergens: ['молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['gbc-how-to-make-rice-pudding'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-seasoned-baked-cod-mayo',
    slug: 'zapechena-triska',
    titleUk: 'Запечена тріска',
    summaryUk:
      'Оригінальне філе тріски Mayo Clinic, запечене у фользі з лимоном і сумішшю Old Bay.',
    category: 'main',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk: '4 порції: по одному філе на порцію.',
    prepMinutes: 0,
    cookMinutes: 10,
    timeNotesUk:
      'Джерело не публікує окремий час підготовки; запікання триває приблизно 10 хвилин.',
    temperatureC: 176.666666667,
    ingredients: [
      ingredient('cod-fillet', 'Філе тріски', 4, 'piece', 'fish', {
        state: 'fillet',
        noteUk:
          'Кожне приблизно 4–5 oz (113–142 г); діапазон не замінено вигаданою загальною масою.',
      }),
      ingredient('lemon', 'Лимон', 1, 'piece', 'fruits', {
        state: 'whole',
        noteUk: 'Розрізати на 4 часточки.',
      }),
      ingredient(
        'seafood-seasoning-blend',
        'Суміш приправ Old Bay',
        1,
        'tsp',
        'spices',
        { state: 'dry' },
      ),
    ],
    stepsUk: [
      'Підготувати чотири шматки фольги кулінарним спреєм або так само підготувати форму.',
      'Покласти на кожен шматок філе, додати лимон і рівномірно розподілити суміш приправ.',
      'Закрити пакети й запікати до готовності риби приблизно 10 хвилин.',
    ],
    technologyNotesUk: [
      'Кулінарний спрей не має числової кількості в джерелі, тому не масштабується і не входить до закупівель.',
    ],
    warningsUk: [
      'Old Bay та лимон не прийнятні для частини суворих профілів; версію без них у цьому batch не створено.',
    ],
    dietCompatibility: [
      compatibility(
        profiles.table4,
        'not_compatible',
        'Для оригіналу треба було б прибрати Old Bay і лимон, але адаптації немає.',
        historicalSources,
      ),
      compatibility(
        profiles.table5,
        'not_compatible',
        'Для позитивного статусу потрібна непогоджена зміна суміші приправ.',
        table5Sources,
      ),
      compatibility(
        profiles.table5p,
        'not_compatible',
        'Оригінальна суміш спецій і лимон не дають універсального позитивного статусу.',
        pancreatitisSources,
      ),
      compatibility(
        profiles.table8,
        'not_compatible',
        'Склад і натрій готової суміші приправ не визначені.',
        historicalSources,
      ),
      compatibility(
        profiles.table9,
        'not_compatible',
        'Позитивний статус вимагав би зміни суміші приправ.',
        historicalSources,
      ),
      compatibility(
        profiles.table10,
        'not_compatible',
        'Потрібен контроль натрію та приправ через адаптацію, якої немає.',
        historicalSources,
      ),
      compatibility(
        profiles.table12,
        'not_compatible',
        'Для позитивного статусу треба прибрати стимулювальну суміш приправ.',
        historicalSources,
      ),
      compatibility(
        profiles.ucFlare,
        'not_compatible',
        'Для загострення потрібне вилучення приправи й лимона; адаптації немає.',
        flareSources,
      ),
      compatibility(
        profiles.ucRemission,
        'individual_tolerance',
        'Риба може входити до різноманітного раціону, але переносимість приправи й лимона індивідуальна.',
        remissionSources,
      ),
    ],
    allergens: ['риба'],
    lactoseStatus: 'lactose_free',
    sourceIds: ['mayo-seasoned-baked-cod'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-golden-applesauce-umass',
    slug: 'yabluchne-piure',
    titleUk: 'Яблучне пюре',
    summaryUk:
      'Оригінальне Golden Applesauce UMass Chan з очищених яблук, кориці, куркуми, мускатного горіха й імбиру.',
    category: 'dessert',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk:
      'Джерело дає приблизно 2 cups; редакційно нормалізовано як 4 порції приблизно по 1/2 cup.',
    prepMinutes: 10,
    cookMinutes: 15,
    timeNotesUk:
      'Джерело вказує 15–20 хвилин приготування; поле часу зберігає нижню межу, а повний діапазон показано тут.',
    ingredients: [
      ingredient('apple', 'Яблука середні', 3, 'piece', 'fruits', {
        state: 'peeled',
        noteUk: 'Очищені, без серцевини, нарізані.',
      }),
      ingredient('cinnamon-ground', 'Мелена кориця', 1.5, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient('turmeric-ground', 'Мелена куркума', 0.5, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient(
        'nutmeg-ground',
        'Мелений мускатний горіх',
        0.5,
        'tsp',
        'spices',
        { state: 'dry' },
      ),
      ingredient('ginger-fresh', 'Свіжий тертий імбир', 1, 'tsp', 'spices', {
        state: 'raw',
      }),
    ],
    stepsUk: [
      'Покласти підготовлені яблука в каструлю, додати приблизно 3/4 cup води як технологічний орієнтир і довести до кипіння.',
      'Варити під кришкою 15–20 хвилин до м’якості; за потреби злити частину води.',
      'Додати спеції та збити яблука з потрібною частиною рідини до пюре.',
    ],
    technologyNotesUk: [
      'Приблизно 3/4 cup води є process water: її немає у вихідному списку інгредієнтів, кількість приблизна, частину можна злити; до закупівель вона не входить.',
    ],
    warningsUk: [
      'Джерело IBD-AID позначає рецепт для Phase II/III та as tolerated; це не безумовна сумісність під час загострення.',
    ],
    dietCompatibility: [
      compatibility(
        profiles.table4,
        'not_compatible',
        'Оригінал містить активні спеції; погодженої спрощеної версії немає.',
        historicalSources,
      ),
      compatibility(
        profiles.table5,
        'not_compatible',
        'Позитивний статус вимагав би вилучення спецій.',
        table5Sources,
      ),
      compatibility(
        profiles.table5p,
        'not_compatible',
        'Оригінальні імбир, мускатний горіх і куркума не дають універсального позитивного статусу.',
        pancreatitisSources,
      ),
      compatibility(
        profiles.table8,
        'not_compatible',
        'Для позитивного статусу потрібне непогоджене спрощення спецій.',
        historicalSources,
      ),
      compatibility(
        profiles.table9,
        'not_compatible',
        'Відсутність цукру не скасовує потребу змінити спеції.',
        historicalSources,
      ),
      compatibility(
        profiles.table10,
        'not_compatible',
        'Позитивний статус вимагав би вилучення активних спецій.',
        historicalSources,
      ),
      compatibility(
        profiles.table12,
        'not_compatible',
        'Оригінал містить активні спеції без погодженої адаптації.',
        historicalSources,
      ),
      compatibility(
        profiles.ucFlare,
        'not_compatible',
        'Джерело обмежує рецепт Phase II/III та as tolerated; для загострення безумовний статус не обґрунтований.',
        flareSources,
      ),
      compatibility(
        profiles.ucRemission,
        'individual_tolerance',
        'Переносимість фруктів і спецій індивідуальна.',
        remissionSources,
      ),
    ],
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['umass-golden-applesauce'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-pumpkin-soup-mayo',
    slug: 'harbuzovyi-sup',
    titleUk: 'Гарбузовий суп',
    summaryUk:
      'Оригінальний гарбузовий суп Mayo Clinic із цибулею, несолоним бульйоном, корицею, мускатним горіхом і знежиреним молоком.',
    category: 'soup',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk: '4 порції приблизно по 1 cup.',
    prepMinutes: 0,
    cookMinutes: 8,
    timeNotesUk:
      'Джерело дає 3 хвилини для цибулі й 5 хвилин кипіння основи; фінальне нагрівання після молока не має окремої тривалості.',
    ingredients: [
      ingredient('water', 'Вода', 177.44115, 'ml', 'other'),
      ingredient(
        'onion-yellow',
        'Мала ріпчаста цибуля',
        1,
        'piece',
        'vegetables',
        { state: 'raw', noteUk: 'Нарізана.' },
      ),
      ingredient(
        'pumpkin-puree',
        'Гарбузове пюре',
        425.2428,
        'g',
        'vegetables',
      ),
      ingredient(
        'vegetable-broth-unsalted',
        'Несолоний овочевий бульйон',
        473.1764,
        'ml',
        'other',
      ),
      ingredient('cinnamon-ground', 'Мелена кориця', 0.5, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient(
        'nutmeg-ground',
        'Мелений мускатний горіх',
        0.25,
        'tsp',
        'spices',
        { state: 'dry' },
      ),
      ingredient('milk-fat-free', 'Знежирене молоко', 236.5882, 'ml', 'dairy', {
        state: 'raw',
      }),
      ingredient('green-onion-top', 'Зелена цибуля', 1, 'piece', 'herbs', {
        state: 'raw',
        optional: true,
        noteUk: 'Точний необов’язковий гарнір.',
      }),
    ],
    stepsUk: [
      'Розм’якшити нарізану цибулю в частині води приблизно 3 хвилини, не обсмажуючи.',
      'Додати гарбузове пюре, решту води, бульйон і спеції; проварити приблизно 5 хвилин.',
      'Додати молоко й нагріти суп до гарячого стану, але не кип’ятити.',
    ],
    technologyNotesUk: [
      'Чорний перець за смаком є необов’язковою приміткою для подачі без визначеної кількості; він не масштабується і не входить до закупівель.',
    ],
    warningsUk: [
      'Оригінал містить цибулю, спеції й молоко; onion-free версію в цьому batch не створено.',
    ],
    dietCompatibility: [
      compatibility(
        profiles.table4,
        'individual_tolerance',
        'Пюреподібна текстура м’яка, але переносимість цибулі, гарбуза й молока різниться.',
        historicalSources,
      ),
      compatibility(
        profiles.table5,
        'not_compatible',
        'Позитивний статус вимагав би вилучення гарніру; окремої адаптації немає.',
        table5Sources,
      ),
      compatibility(
        profiles.table5p,
        'individual_tolerance',
        'Знежирена основа можлива, але цибуля й молоко не універсальні.',
        pancreatitisSources,
      ),
      compatibility(
        profiles.table8,
        'compatible',
        'Оригінал нежирний, із несолоним бульйоном і визначеною порцією.',
        historicalSources,
      ),
      compatibility(
        profiles.table9,
        'compatible',
        'Доданого цукру немає; визначена порція не є персональною вуглеводною ціллю.',
        historicalSources,
      ),
      compatibility(
        profiles.table10,
        'not_compatible',
        'Для позитивного статусу треба прибрати перцевий гарнір, але адаптації немає.',
        historicalSources,
      ),
      compatibility(
        profiles.table12,
        'not_compatible',
        'Позитивний статус вимагав би вилучення гарніру.',
        historicalSources,
      ),
      compatibility(
        profiles.ucFlare,
        'individual_tolerance',
        'Текстура пюре м’яка, але переносимість цибулі, клітковини гарбуза й молока різниться.',
        flareSources,
      ),
      compatibility(
        profiles.ucRemission,
        'individual_tolerance',
        'Переносимість овочів і молочних продуктів індивідуальна.',
        remissionSources,
      ),
    ],
    allergens: ['молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['mayo-pumpkin-soup'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-garlic-mashed-potatoes-mayo',
    slug: 'kartopliane-piure-z-chasnykom',
    titleUk: 'Картопляне пюре з часником',
    summaryUk:
      'Оригінальне картопляне пюре Mayo Clinic з окремо відвареним часником, знежиреним молоком і маргарином.',
    category: 'side',
    baseServings: 8,
    yieldAmount: 8,
    yieldUnit: 'piece',
    yieldDescriptionUk: '8 порцій приблизно по 1 cup.',
    prepMinutes: 0,
    cookMinutes: 15,
    timeNotesUk:
      'Картопля вариться приблизно 15 хвилин, часник — приблизно 10 хвилин; процеси можуть іти паралельно й не складаються в 25 хвилин.',
    ingredients: [
      ingredient(
        'potato-russet',
        'Картопля Russet',
        1360.7772,
        'g',
        'vegetables',
        { state: 'peeled', noteUk: 'Очищена й нарізана кубиками.' },
      ),
      ingredient('garlic-clove', 'Зубчики часнику', 6, 'piece', 'vegetables', {
        state: 'peeled',
      }),
      ingredient('milk-fat-free', 'Знежирене молоко', 118.2941, 'ml', 'dairy', {
        state: 'raw',
      }),
      ingredient(
        'margarine-trans-fat-free',
        'Маргарин без трансжирів',
        1,
        'tbsp',
        'oils',
      ),
      ingredient('parsley-fresh', 'Свіжа петрушка', 2, 'tbsp', 'herbs', {
        state: 'raw',
        optional: true,
        noteUk: 'Нарізаний необов’язковий гарнір.',
      }),
    ],
    stepsUk: [
      'Відварити картоплю до м’якості приблизно 15 хвилин і злити воду.',
      'Окремо відварити часник до м’якості приблизно 10 хвилин; це можна робити паралельно з картоплею.',
      'З’єднати картоплю й часник із молоком та маргарином і розім’яти до бажаної однорідності.',
    ],
    technologyNotesUk: [
      'Вода для варіння картоплі й часнику є невиміряним process water, зливається та не входить до закупівель.',
      'Чорний перець за смаком — необов’язкова примітка для подачі без кількості; він не масштабується і не входить до закупівель.',
    ],
    warningsUk: [
      'Оригінал містить шість зубчиків часнику й молоко; garlic-free версію в цьому batch не створено.',
    ],
    dietCompatibility: [
      compatibility(
        profiles.table4,
        'individual_tolerance',
        'Очищене пюре м’яке, але шість зубчиків часнику й молоко можуть не переноситися.',
        historicalSources,
      ),
      compatibility(
        profiles.table5,
        'not_compatible',
        'Позитивний статус вимагав би зміни часнику й перцю; адаптації немає.',
        table5Sources,
      ),
      compatibility(
        profiles.table5p,
        'individual_tolerance',
        'Пюре м’яке й нежирне, але часник і молоко не універсальні.',
        pancreatitisSources,
      ),
      compatibility(
        profiles.table8,
        'compatible',
        'Оригінал нежирний і без доданої солі; персональної цілі порцій не створено.',
        historicalSources,
      ),
      compatibility(
        profiles.table9,
        'individual_tolerance',
        'Тег джерела не доводить універсальної сумісності картопляної порції.',
        historicalSources,
      ),
      compatibility(
        profiles.table10,
        'not_compatible',
        'Для позитивного статусу треба прибрати перець; окремої адаптації немає.',
        historicalSources,
      ),
      compatibility(
        profiles.table12,
        'not_compatible',
        'Позитивний статус вимагав би спрощення часнику й перцю.',
        historicalSources,
      ),
      compatibility(
        profiles.ucFlare,
        'individual_tolerance',
        'Очищене пюре має мало грубої клітковини, але переносимість часнику й молока різниться.',
        flareSources,
      ),
      compatibility(
        profiles.ucRemission,
        'individual_tolerance',
        'Переносимість часнику й молочних продуктів індивідуальна.',
        remissionSources,
      ),
    ],
    allergens: ['молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['mayo-garlic-mashed-potatoes'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-simple-porridge-dbth',
    slug: 'prosta-vivsyana-kasha',
    titleUk: 'Проста вівсяна каша',
    summaryUk:
      'Оригінальна базова вівсяна каша DBTH NHS Foundation Trust із молоком, без добавок для подачі.',
    category: 'breakfast',
    baseServings: 1,
    yieldAmount: 1,
    yieldUnit: 'piece',
    yieldDescriptionUk:
      '1 порція; масовий або об’ємний вихід готової каші джерелом не визначено.',
    prepMinutes: 0,
    cookMinutes: 5,
    timeNotesUk:
      'Джерело не відокремлює час підготовки; обрана варена на плиті гілка передбачає 5 хвилин слабкого кипіння.',
    ingredients: [
      ingredient('oats', 'Вівсяні пластівці', 40, 'g', 'grains', {
        state: 'dry',
        noteUk: 'Тип і розмір пластівців джерелом не уточнено.',
      }),
      ingredient(
        'milk-unspecified',
        'Молоко (жирність не визначена)',
        275,
        'ml',
        'dairy',
        { state: 'raw' },
      ),
    ],
    stepsUk: [
      'З’єднати вівсяні пластівці з молоком у каструлі та довести до кипіння.',
      'Зменшити нагрівання й варити 5 хвилин, перемішуючи, після чого подати.',
    ],
    technologyNotesUk: [
      'Фрукти, сухофрукти, спеції та горіхова паста наведені джерелом лише як варіації подачі й не входять до базового рецепта або закупівель.',
      'Джерело також дозволяє воду замість молока, але production зберігає одну оригінальну гілку з точними 275 мл молока.',
    ],
    warningsUk: [
      'Жирність молока й структура вівсяних пластівців не уточнені, тому сувора сумісність із профілями №4 і №5п не заявляється.',
    ],
    dietCompatibility: [
      compatibility(
        profiles.table4,
        'individual_tolerance',
        'Тип і структура вівсяних пластівців не підтверджені як механічно щадні; молоко також потребує індивідуальної оцінки.',
        historicalSources,
      ),
      compatibility(
        profiles.table5,
        'individual_tolerance',
        'Каша вариться без обсмаження, але жирність молока джерелом не визначена.',
        table5Sources,
      ),
      compatibility(
        profiles.table5p,
        'individual_tolerance',
        'Вівсяні волокна, структура пластівців, молоко й момент розширення раціону індивідуальні.',
        pancreatitisSources,
      ),
      compatibility(
        profiles.table8,
        'individual_tolerance',
        'Базовий склад не має підсолоджувачів, але жирність молока не визначена.',
        historicalSources,
      ),
      compatibility(
        profiles.table9,
        'compatible',
        'У базовій версії немає доданого цукру; застосунок не встановлює персональну вуглеводну норму.',
        historicalSources,
      ),
      compatibility(
        profiles.table10,
        'individual_tolerance',
        'Страва не солиться, однак тип молока не дозволяє заявити безумовну сумісність.',
        historicalSources,
      ),
      compatibility(
        profiles.table12,
        'compatible',
        'Проста варена каша без спецій, смаження та додаткових topping.',
        historicalSources,
      ),
      compatibility(
        profiles.ucFlare,
        'individual_tolerance',
        'Волокна вівса та молоко можуть переноситися по-різному під час активних симптомів.',
        flareSources,
      ),
      compatibility(
        profiles.ucRemission,
        'individual_tolerance',
        'Овес і молочні продукти повертаються до раціону відповідно до особистої переносимості.',
        remissionSources,
      ),
    ],
    allergens: ['молоко', 'овес'],
    lactoseStatus: 'contains',
    sourceIds: ['dbth-simple-porridge'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-easy-carrot-soup-nhs',
    slug: 'morkvyanyi-krem-sup',
    titleUk: 'Морквяний крем-суп',
    summaryUk:
      'Оригінальний морквяний суп NHS Healthier Families із цибулею, бульйоном зі зниженим вмістом солі та м’яким сиром.',
    category: 'soup',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk:
      '4 порції; точний об’єм готового супу джерелом не визначено.',
    prepMinutes: 15,
    cookMinutes: 25,
    timeNotesUk:
      'Джерело вказує 15 хвилин підготовки та 25 хвилин приготування.',
    ingredients: [
      ingredient(
        'onion-yellow',
        'Велика ріпчаста цибуля',
        1,
        'piece',
        'vegetables',
        {
          state: 'raw',
          noteUk: 'Нарізати.',
        },
      ),
      ingredient('carrot', 'Морква', 8, 'piece', 'vegetables', {
        state: 'raw',
        noteUk:
          'Джерело: 8 морквин (приблизно 500 г); маса є лише нечисловою довідкою. Вимити й нарізати.',
      }),
      ingredient(
        'vegetable-stock-reduced-salt',
        'Овочевий бульйон зі зниженим вмістом солі',
        1200,
        'ml',
        'other',
      ),
      ingredient(
        'soft-cheese-lower-fat',
        'М’який сир зі зниженим вмістом жиру',
        100,
        'g',
        'dairy',
      ),
      ingredient(
        'black-pepper-ground',
        'Мелений чорний перець',
        1,
        'pinch',
        'spices',
        {
          state: 'dry',
          optional: true,
          noteUk: 'Необов’язково, для подачі.',
        },
      ),
      ingredient('coriander-fresh', 'Свіжий коріандр', 1, 'bunch', 'herbs', {
        state: 'raw',
        optional: true,
        noteUk: 'Невеликий пучок; нарізати, необов’язково для подачі.',
      }),
    ],
    stepsUk: [
      'Покласти цибулю й моркву в каструлю, залити бульйоном і довести до кипіння.',
      'Зменшити нагрівання та варити під частково накритою кришкою 20–25 хвилин, доки овочі не стануть м’якими.',
      'Подрібнити суп до однорідного пюре, додати більшу частину м’якого сиру й знову перемішати блендером.',
      'Обережно прогріти; подати з рештою сиру та, за бажанням, меленим чорним перцем і свіжим коріандром.',
    ],
    technologyNotesUk: [
      '8 морквин є computational quantity; «приблизно 500 г» не агрегується в закупівлях і не створює mass–piece conversion.',
      'Запропонований джерелом хліб не є частиною базового рецепта й не входить до закупівель.',
      'Альтернативні коренеплоди є лише source suggestion і не входять до імпортованої формули.',
      'Black pepper і coriander є optional serving ingredients у source-native одиницях pinch і small bunch та виключені із закупівель за замовчуванням.',
    ],
    warningsUk: [
      'Оригінал зберігає цибулю й м’який сир; це не суворо щадна переробка.',
      'Опубліковані значення на порцію використовуються лише як контекст сумісності, а не як персональна медична рекомендація.',
    ],
    dietCompatibility: [
      compatibility(
        profiles.table4,
        'individual_tolerance',
        'Гладке пюре й варені овочі механічно м’які, але цибуля, 4,9 г клітковини на порцію та молочний сир потребують індивідуальної оцінки.',
        historicalSources,
      ),
      compatibility(
        profiles.table5,
        'individual_tolerance',
        'Суп не обсмажується й використовує lower-fat cheese, але цибуля та молочний продукт потребують оцінки.',
        table5Sources,
      ),
      compatibility(
        profiles.table5p,
        'individual_tolerance',
        'Після дозволу на пероральне харчування гладка нежирна страва можлива, але клітковина, цибуля, сир і склад готового бульйону потребують індивідуальної оцінки.',
        pancreatitisSources,
      ),
      compatibility(
        profiles.table8,
        'compatible',
        'Суп готується без смаження, з lower-fat cheese та контрольованими порціями без персональної цілі схуднення.',
        historicalSources,
      ),
      compatibility(
        profiles.table9,
        'individual_tolerance',
        'Доданого цукру немає, але морква й порція оцінюються індивідуально без вуглеводного призначення.',
        historicalSources,
      ),
      compatibility(
        profiles.table10,
        'not_compatible',
        'Попри reduced-salt stock і lower-fat cheese, опубліковані 1 г солі на порцію не дають підстав для безумовної сумісності з історичним серцево-судинним профілем.',
        historicalSources,
      ),
      compatibility(
        profiles.table12,
        'individual_tolerance',
        'Пюреподібна текстура м’яка, але цибуля й молочний компонент можуть переноситися по-різному.',
        historicalSources,
      ),
      compatibility(
        profiles.ucFlare,
        'individual_tolerance',
        'Варіння й гладке пюре допомагають текстурі, але моркву не наказано чистити, а блендування не усуває 4,9 г клітковини; цибуля, сир і бульйон лишаються індивідуальними чинниками.',
        flareSources,
      ),
      compatibility(
        profiles.ucRemission,
        'individual_tolerance',
        'Цибуля, морква й soft cheese оцінюються за особистою переносимістю.',
        remissionSources,
      ),
    ],
    allergens: ['молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['nhs-easy-carrot-soup'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-poached-cod-low-fat-milk-gbc',
    slug: 'pashotovana-triska-v-nezhyrnomu-molotsi',
    titleUk: 'Пашотована тріска в нежирному молоці',
    summaryUk:
      'Редакційно адаптована DIETA26 версія техніки Great British Chefs: тріска пашотується в нежирному замість незбираного молока.',
    category: 'main',
    baseServings: 2,
    yieldAmount: 2,
    yieldUnit: 'piece',
    yieldDescriptionUk: '2 порції: по одному філе тріски масою 150 г.',
    prepMinutes: 0,
    cookMinutes: 5,
    timeNotesUk:
      'Джерело не відокремлює час підготовки; пашотування триває 5–8 хвилин залежно від товщини філе.',
    ingredients: [
      ingredient('cod-fillet', 'Філе тріски', 300, 'g', 'fish', {
        state: 'fillet',
        noteUk: '2 філе по 150 г.',
      }),
      ingredient('milk-low-fat', 'Нежирне молоко', 500, 'ml', 'dairy', {
        state: 'raw',
        noteUk: 'Середовище для пашотування; заміна незбираного молока.',
      }),
    ],
    stepsUk: [
      'Налити нежирне молоко в широку каструлю й нагріти на малому вогні до легкого кипіння.',
      'Покласти філе тріски в молоко та готувати 5–8 хвилин залежно від товщини.',
      'Перевірити найтовстішу частину шпажкою: готове філе не повинно чинити опору; обережно вийняти рибу.',
    ],
    technologyNotesUk: [
      'Джерело дозволяє щіпку солі, але не дає вимірюваної кількості. Сіль є необов’язковою process note, не масштабується й не входить до закупівель.',
      'Молоко є середовищем для пашотування; використаний об’єм 500 мл входить до закупівель навіть якщо частина не подається.',
    ],
    warningsUk: [
      'Це редакційна адаптація DIETA26. Great British Chefs не схвалювали заміну незбираного молока на нежирне.',
      'Кулінарне джерело підтверджує технологію, але не медичну сумісність.',
    ],
    dietCompatibility: [
      compatibility(
        profiles.table4,
        'compatible',
        'Поточна версія має порційне нежирне філе, gentle poaching і нежирне молоко без спецій.',
        historicalSources,
      ),
      compatibility(
        profiles.table5,
        'compatible',
        'Нежирна риба пашотується без смаження; production-версія вже використовує нежирне молоко.',
        table5Sources,
      ),
      compatibility(
        profiles.table5p,
        'individual_tolerance',
        'Нежирне філе має м’яку текстуру, але момент введення їжі й переносимість молока індивідуальні.',
        pancreatitisSources,
      ),
      compatibility(
        profiles.table8,
        'compatible',
        'Порційна нежирна риба готується без доданого жиру; персональна energy goal не задається.',
        historicalSources,
      ),
      compatibility(
        profiles.table9,
        'compatible',
        'Страва не містить доданого цукру або крохмального гарніру; персональна порція не призначається.',
        historicalSources,
      ),
      compatibility(
        profiles.table10,
        'compatible',
        'Нежирне молоко й відсутність вимірюваної солі відповідають простій low-sodium технології.',
        historicalSources,
      ),
      compatibility(
        profiles.table12,
        'compatible',
        'М’яка риба готується без смаження, спецій або ароматичних гарнірів.',
        historicalSources,
      ),
      compatibility(
        profiles.ucFlare,
        'individual_tolerance',
        'Flaky low-fibre fish може переноситися, але молоко й розмір порції оцінюються індивідуально.',
        flareSources,
      ),
      compatibility(
        profiles.ucRemission,
        'individual_tolerance',
        'Риба й молочні продукти можуть входити до різноманітного раціону за особистою переносимістю.',
        remissionSources,
      ),
    ],
    allergens: ['риба', 'молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['gbc-how-to-poach-cod'],
    originStatus: 'adapted',
    adaptations: [
      {
        id: 'dieta26-low-fat-poaching-milk',
        descriptionUk:
          'Оригінальний інгредієнт: незбиране молоко. Заміна DIETA26: нежирне молоко. Вплив: молоко лишається середовищем для пашотування.',
        reasonUk:
          'Причина: профільна сумісність. Рівень адаптації: minor. Це редакційне рішення DIETA26, не схвалення автора джерела.',
        relatedDietIds: Object.values(profiles),
      },
    ],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-semolina-porridge-nwk',
    slug: 'manna-kasha',
    titleUk: 'Манна каша',
    summaryUk:
      'Оригінальна манна каша Nevada Berg на молоці з цукром, вершковим маслом і сіллю.',
    category: 'breakfast',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk:
      '4 порції; точний масовий або об’ємний вихід джерелом не визначено.',
    prepMinutes: 0,
    cookMinutes: 10,
    timeNotesUk:
      'Джерело вказує 10 хвилин слабкого кипіння або до загущення; окремий час підготовки не наведено.',
    ingredients: [
      ingredient(
        'milk-unspecified',
        'Молоко (жирність не визначена)',
        1,
        'l',
        'dairy',
        { state: 'raw', noteUk: 'Джерело дозволяє будь-який тип молока.' },
      ),
      ingredient(
        'semolina-durum',
        'Манна крупа з твердої пшениці',
        120,
        'g',
        'grains',
        {
          state: 'dry',
        },
      ),
      ingredient('sugar-granulated', 'Цукор-пісок', 3, 'tbsp', 'other', {
        state: 'dry',
      }),
      ingredient('butter', 'Вершкове масло', 2, 'tbsp', 'oils'),
      ingredient('salt', 'Сіль', 0.25, 'tsp', 'spices', { state: 'dry' }),
    ],
    stepsUk: [
      'Нагріти молоко в середній каструлі на середньому вогні.',
      'Поступово ввести манну крупу вінчиком, зменшити нагрівання й готувати приблизно 10 хвилин, часто перемішуючи, до загущення.',
      'Зняти з вогню, ретельно вмішати цукор, вершкове масло й сіль та одразу розподілити на порції.',
    ],
    servingSuggestionsUk: [
      'Кориця, додатковий цукор і масло, компот, горіхи або мед наведені джерелом лише як варіанти подачі без єдиної виміряної конфігурації й не входять до закупівель.',
    ],
    warningsUk: [
      'Оригінал містить молоко, 3 столові ложки цукру та 2 столові ложки масла; ці компоненти не вилучалися.',
    ],
    dietCompatibility: [
      compatibility(
        profiles.table4,
        'individual_tolerance',
        'М’яка текстура можлива, але молоко, цукор і масло потребують індивідуальної оцінки.',
        historicalSources,
      ),
      compatibility(
        profiles.table5,
        'individual_tolerance',
        'Каша вариться без обсмажування, але фактичні молоко, цукор і масло не дають безумовної сумісності.',
        table5Sources,
      ),
      compatibility(
        profiles.table5p,
        'individual_tolerance',
        'Момент введення молочної каші після гострого панкреатиту визначає фахівець; рецепт не адаптований.',
        pancreatitisSources,
      ),
      compatibility(
        profiles.table8,
        'not_compatible',
        'Оригінал містить цукор і вершкове масло; версії без них немає.',
        historicalSources,
      ),
      compatibility(
        profiles.table9,
        'not_compatible',
        'Оригінал містить 3 столові ложки доданого цукру.',
        historicalSources,
      ),
      compatibility(
        profiles.table10,
        'individual_tolerance',
        'Сіль виміряна, але молоко, цукор і масло лишаються в оригіналі.',
        historicalSources,
      ),
      compatibility(
        profiles.table12,
        'individual_tolerance',
        'М’яка каша може переноситися по-різному через молоко, цукор і жир.',
        historicalSources,
      ),
      compatibility(
        profiles.ucFlare,
        'individual_tolerance',
        'Молоко, пшениця, цукор і масло оцінюються за особистою переносимістю під час активних симптомів.',
        flareSources,
      ),
      compatibility(
        profiles.ucRemission,
        'individual_tolerance',
        'Повернення молочних продуктів і пшениці залежить від особистої переносимості.',
        remissionSources,
      ),
    ],
    allergens: ['молоко', 'пшениця'],
    lactoseStatus: 'contains',
    sourceIds: ['north-wild-kitchen-semolina-porridge'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-steamed-water-egg-custard-food52',
    slug: 'parovyi-yaiechnyi-kastard',
    titleUk: 'Паровий яєчний кастард',
    summaryUk:
      'Оригінальна парова страва Hetty Lui McKinnon з двох яєць, води й солі, приготована до повністю схопленого центру.',
    category: 'breakfast',
    baseServings: 2,
    yieldAmount: 2,
    yieldUnit: 'piece',
    yieldDescriptionUk:
      '2 редакційно нормалізовані порції — по одному яйцю на порцію; джерело наводить діапазон 1–4.',
    prepMinutes: 0,
    cookMinutes: 10,
    timeNotesUk:
      'Джерело вказує приблизно 10 хвилин на парі, за потреби ще 1 хвилину до схоплення центру, а потім 5 хвилин відпочинку під кришкою.',
    ingredients: [
      ingredient('egg', 'Куряче яйце', 2, 'piece', 'eggs', { state: 'raw' }),
      ingredient('water', 'Вода', 125, 'ml', 'other'),
      ingredient('salt', 'Сіль', 0.5, 'tsp', 'spices', { state: 'dry' }),
    ],
    stepsUk: [
      'Збити яйця з водою та сіллю до однорідності й перелити суміш у жаростійкий посуд.',
      'Поставити посуд у підготовлену пароварку, накрити й готувати на найменшому нагріванні приблизно 10 хвилин.',
      'Перевірити центр: він має повністю схопитися без рідкої середини; за потреби готувати ще 1 хвилину.',
      'Вимкнути нагрівання й залишити кастард під кришкою ще на 5 хвилин.',
    ],
    servingSuggestionsUk: [
      'Рис та інші невиміряні додатки, запропоновані джерелом для подачі, не є частиною базового кастарду й не входять до закупівель.',
    ],
    technologyNotesUk: [
      'Дві порції — редакційна нормалізація опублікованого діапазону 1–4, а не зміна складу чи технології.',
      'Невелике коливання всього кастарду допустиме лише за умови, що центр повністю схопився й не лишився рідким.',
    ],
    warningsUk: [
      'Оригінальні 1/2 чайної ложки солі збережено; безсольної адаптації не створено.',
    ],
    dietCompatibility: [
      compatibility(
        profiles.table4,
        'compatible',
        'Повністю приготована парова яєчна страва без смаження; базовий склад збережено.',
        historicalSources,
      ),
      compatibility(
        profiles.table5,
        'compatible',
        'Страва готується на парі до повного схоплення без доданого жиру.',
        table5Sources,
      ),
      compatibility(
        profiles.table5p,
        'individual_tolerance',
        'Яйця вводять відповідно до етапу розширення раціону й особистої переносимості.',
        pancreatitisSources,
      ),
      compatibility(
        profiles.table8,
        'compatible',
        'Порційна парова страва без доданого жиру чи цукру; персональна енергетична ціль не задається.',
        historicalSources,
      ),
      compatibility(
        profiles.table9,
        'compatible',
        'Базова суміш не містить доданого цукру або крохмалистого гарніру.',
        historicalSources,
      ),
      compatibility(
        profiles.table10,
        'individual_tolerance',
        'Оригінал містить 1/2 чайної ложки солі, тому безумовний low-sodium статус не заявляється.',
        historicalSources,
      ),
      compatibility(
        profiles.table12,
        'compatible',
        'М’яка повністю приготована яєчна страва без смаження та гострих добавок.',
        historicalSources,
      ),
      compatibility(
        profiles.ucFlare,
        'individual_tolerance',
        'Яйця та момент їх введення під час активних симптомів оцінюються індивідуально.',
        flareSources,
      ),
      compatibility(
        profiles.ucRemission,
        'individual_tolerance',
        'Яйця можуть повертатися до раціону відповідно до особистої переносимості.',
        remissionSources,
      ),
    ],
    allergens: ['яйця'],
    lactoseStatus: 'lactose_free',
    sourceIds: ['food52-steamed-water-egg-custard'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-summer-vegetable-soup-mayo',
    slug: 'litnii-ovochevyi-sup',
    titleUk: 'Літній овочевий суп',
    summaryUk:
      'Оригінальний літній суп Mayo Clinic зі шматочками томатів, моркви, перцю й цукіні, обсмаженими ароматичними компонентами та зеленню.',
    category: 'soup',
    baseServings: 8,
    yieldAmount: 8,
    yieldUnit: 'piece',
    yieldDescriptionUk:
      '8 порцій приблизно по 3/4 cup; точний загальний об’єм джерелом не наведено.',
    prepMinutes: 0,
    cookMinutes: 14,
    timeNotesUk:
      'Джерело не наводить загального часу: окремі етапи тривають приблизно 4 хв, 30 с, 4 хв, 2 хв і 3 хв.',
    ingredients: [
      ingredient('olive-oil', 'Оливкова олія', 1, 'tbsp', 'oils'),
      ingredient(
        'onion-yellow',
        'Жовта ріпчаста цибуля',
        1,
        'piece',
        'vegetables',
        {
          state: 'raw',
          noteUk: 'Нарізати; джерело також описує об’єм як приблизно 1 cup.',
        },
      ),
      ingredient('garlic-clove', 'Зубчик часнику', 3, 'piece', 'vegetables', {
        state: 'raw',
        noteUk: 'Нарізати.',
      }),
      ingredient('tomato-roma', 'Помідор Roma', 4, 'piece', 'vegetables', {
        state: 'raw',
        noteUk: 'Очистити від шкірки й насіння та нарізати кубиками.',
      }),
      ingredient('oregano-fresh', 'Свіжий орегано', 1, 'tbsp', 'herbs', {
        state: 'raw',
        noteUk: 'Джерело дозволяє альтернативу: 1 tsp сушеного орегано.',
      }),
      ingredient('cumin-ground', 'Мелений кумин', 1, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient(
        'vegetable-broth-unsalted',
        'Овочевий бульйон без доданої солі',
        946.3528,
        'ml',
        'other',
        { noteUk: '4 US cups, нормалізовано за підтвердженим NIST-підходом.' },
      ),
      ingredient('bay-leaf', 'Лавровий лист', 1, 'piece', 'spices', {
        state: 'whole',
      }),
      ingredient('carrot', 'Морква', 1, 'piece', 'vegetables', {
        state: 'peeled',
        noteUk:
          'Розрізати вздовж і тонко нарізати; джерело також дає приблизно 1 cup.',
      }),
      ingredient(
        'bell-pepper-yellow',
        'Жовтий солодкий перець',
        1,
        'piece',
        'vegetables',
        {
          state: 'raw',
          noteUk: 'Видалити насіння й нарізати кубиками.',
        },
      ),
      ingredient('zucchini', 'Кабачок цукіні', 1, 'piece', 'vegetables', {
        state: 'raw',
        noteUk: 'Розрізати вздовж і тонко нарізати.',
      }),
      ingredient('lemon-zest', 'Лимонна цедра', 1, 'tbsp', 'fruits'),
      ingredient('coriander-fresh', 'Свіжий коріандр', 2, 'tbsp', 'herbs', {
        state: 'raw',
      }),
      ingredient('kosher-salt', 'Кошерна сіль', 0.25, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient(
        'black-pepper-ground',
        'Мелений чорний перець',
        0.25,
        'tsp',
        'spices',
        {
          state: 'dry',
        },
      ),
    ],
    stepsUk: [
      'Нагріти оливкову олію в великій каструлі, додати цибулю й пасерувати приблизно 4 хвилини до м’якості та прозорості.',
      'Додати часник і готувати 30 секунд, не допускаючи підрум’янення.',
      'Додати томати, орегано й кумин та пасерувати приблизно 4 хвилини до розм’якшення томатів.',
      'Влити бульйон, додати лавровий лист, довести до кипіння, зменшити нагрівання й перейти до слабкого кипіння.',
      'Додати моркву та солодкий перець, готувати 2 хвилини; додати цукіні й готувати ще приблизно 3 хвилини до м’якості овочів.',
      'Вмішати лимонну цедру, коріандр, сіль і перець, видалити лавровий лист та подати суп шматочками, не подрібнюючи в пюре.',
    ],
    warningsUk: [
      'Оригінал містить пасерування, цибулю, часник, томати, кумин, перець і лимонну цедру; щадну версію-пюре не створено.',
    ],
    dietCompatibility: [
      compatibility(
        profiles.table4,
        'not_compatible',
        'Оригінал містить пасерування, цибулю, часник, томати, кумин, перець і шматочки овочів.',
        historicalSources,
      ),
      compatibility(
        profiles.table5,
        'individual_tolerance',
        'Овочевий склад і відсутність м’яса можливі лише з урахуванням пасерування, часнику, спецій і текстури.',
        table5Sources,
      ),
      compatibility(
        profiles.table5p,
        'not_compatible',
        'Оригінальний суп не є механічно щадною ранньою стравою та містить пасерування й ароматичні компоненти.',
        pancreatitisSources,
      ),
      compatibility(
        profiles.table8,
        'compatible',
        'Овочевий суп має контрольовані порції; профіль №8 лишається довідковим без цілі схуднення.',
        historicalSources,
      ),
      compatibility(
        profiles.table9,
        'compatible',
        'У складі немає доданого цукру; персональна вуглеводна норма не призначається.',
        historicalSources,
      ),
      compatibility(
        profiles.table10,
        'compatible',
        'Використано бульйон без доданої солі та виміряну кількість солі; склад оцінено як оригінал.',
        historicalSources,
      ),
      compatibility(
        profiles.table12,
        'not_compatible',
        'Пасерування, томати, часник, кумин, перець і лимонна цедра не відповідають суворій історичній версії.',
        historicalSources,
      ),
      compatibility(
        profiles.ucFlare,
        'not_compatible',
        'Шматочки овочів, часник, перець, томати й спеції не позиціонуються як тимчасова low-fibre страва.',
        flareSources,
      ),
      compatibility(
        profiles.ucRemission,
        'individual_tolerance',
        'Овочі, часник, томати й спеції повертають відповідно до особистої переносимості.',
        remissionSources,
      ),
    ],
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['mayo-summer-vegetable-soup'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-potato-fennel-soup-mayo',
    slug: 'kartopliano-fenkhelevyi-sup',
    titleUk: 'Картопляно-фенхелевий суп',
    summaryUk:
      'Оригінальний суп-пюре Mayo Clinic з великою цибулиною фенхелю, картоплею Russet, червоною цибулею, молоком і підсмаженим насінням фенхелю.',
    category: 'soup',
    baseServings: 8,
    yieldAmount: 8,
    yieldUnit: 'piece',
    yieldDescriptionUk:
      '8 порцій приблизно по 3/4 cup; точний загальний об’єм джерелом не наведено.',
    prepMinutes: 0,
    cookMinutes: 20,
    timeNotesUk:
      'Фенхель і цибулю пасерують приблизно 5 хвилин, картоплю тушкують приблизно 15 хвилин; фінальне прогрівання не має окремого часу.',
    ingredients: [
      ingredient('olive-oil', 'Оливкова олія', 1, 'tsp', 'oils'),
      ingredient(
        'fennel-bulb',
        'Велика цибулина фенхелю',
        1,
        'piece',
        'vegetables',
        {
          state: 'raw',
          noteUk:
            'Нарізати; джерело дає орієнтир маси приблизно 2 lb, але shopping unit лишено piece.',
        },
      ),
      ingredient(
        'onion-red-chopped',
        'Нарізана червона цибуля',
        236.5882,
        'ml',
        'vegetables',
        {
          state: 'raw',
          noteUk:
            '1 US cup, нормалізовано як об’єм за підтвердженим NIST-підходом; у грами не перераховано.',
        },
      ),
      ingredient(
        'potato-russet',
        'Велика картоплина Russet',
        2,
        'piece',
        'vegetables',
        {
          state: 'peeled',
          noteUk: 'Очистити й нарізати скибками; масу джерело не визначає.',
        },
      ),
      ingredient(
        'chicken-broth-reduced-sodium',
        'Курячий бульйон зі зниженим вмістом натрію',
        709.7646,
        'ml',
        'other',
        { noteUk: '3 US cups, нормалізовано за підтвердженим NIST-підходом.' },
      ),
      ingredient('milk-fat-free', 'Знежирене молоко', 236.5882, 'ml', 'dairy', {
        state: 'raw',
        noteUk: '1 US cup, нормалізовано за підтвердженим NIST-підходом.',
      }),
      ingredient('lemon-juice', 'Лимонний сік', 2, 'tsp', 'fruits'),
      ingredient(
        'fennel-seeds',
        'Підсмажене насіння фенхелю',
        2,
        'tsp',
        'spices',
        {
          state: 'dry',
          noteUk:
            'Для завершення й подачі; точна кількість є частиною оригіналу.',
        },
      ),
    ],
    stepsUk: [
      'Нагріти оливкову олію в великій суповій каструлі, додати фенхель і червону цибулю та пасерувати приблизно 5 хвилин до м’якості.',
      'Додати картоплю, курячий бульйон, молоко й лимонний сік, накрити, зменшити нагрівання та варити приблизно 15 хвилин до м’якості картоплі.',
      'Обережно подрібнити гарячий суп порціями до однорідності, не наповнюючи чашу блендера більш ніж на третину.',
      'Повернути суп у каструлю, прогріти, розлити на порції та завершити підсмаженим насінням фенхелю.',
    ],
    technologyNotesUk: [
      'Фенхель є структурним компонентом і збережений у назві, складі, описі та закупівлях.',
      'Червону цибулю збережено у вихідному об’ємі; універсальне cup→g перетворення не застосовувалося.',
    ],
    warningsUk: [
      'Оригінал містить фенхель, червону цибулю, пасерування, молоко, лимонний сік і насіння фенхелю; просту картопляну версію не створено.',
    ],
    dietCompatibility: [
      compatibility(
        profiles.table4,
        'not_compatible',
        'Оригінал містить пасерування, червону цибулю, фенхель, молоко, лимон і насіння фенхелю.',
        historicalSources,
      ),
      compatibility(
        profiles.table5,
        'individual_tolerance',
        'Пюреподібна текстура м’яка, але фенхель, цибуля, молоко й пасерування потребують індивідуальної оцінки.',
        table5Sources,
      ),
      compatibility(
        profiles.table5p,
        'not_compatible',
        'Фенхель, цибуля, молоко, лимон і пасерування не дають підстав для ранньої універсальної сумісності.',
        pancreatitisSources,
      ),
      compatibility(
        profiles.table8,
        'individual_tolerance',
        'Порційний суп містить молоко й крохмалисту картоплю; профіль №8 не задає персональну ціль.',
        historicalSources,
      ),
      compatibility(
        profiles.table9,
        'individual_tolerance',
        'Картопля й молоко потребують індивідуального врахування без персональної вуглеводної норми.',
        historicalSources,
      ),
      compatibility(
        profiles.table10,
        'compatible',
        'Оригінал використовує reduced-sodium broth і fat-free milk та не містить доданої солі.',
        historicalSources,
      ),
      compatibility(
        profiles.table12,
        'individual_tolerance',
        'Пюреподібна текстура м’яка, але фенхель, цибуля, молоко й лимон можуть переноситися по-різному.',
        historicalSources,
      ),
      compatibility(
        profiles.ucFlare,
        'not_compatible',
        'Фенхель, цибуля й молоко не позиціонуються як нейтральна тимчасова low-fibre страва.',
        flareSources,
      ),
      compatibility(
        profiles.ucRemission,
        'individual_tolerance',
        'Фенхель, цибуля, картопля й молоко повертають відповідно до особистої переносимості.',
        remissionSources,
      ),
    ],
    allergens: ['молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['mayo-potato-fennel-soup'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-japanese-rice-porridge-okayu-joc',
    slug: 'yaponska-rysova-kasha-okayu',
    titleUk: 'Японська рисова каша окаю',
    summaryUk:
      'Оригінальна plain okayu з короткозернистого японського рису та води без toppings.',
    category: 'breakfast',
    baseServings: 1,
    yieldAmount: 1,
    yieldUnit: 'piece',
    yieldDescriptionUk: '1 порція м’якої густої рисової каші.',
    prepMinutes: 30,
    cookMinutes: 40,
    timeNotesUk:
      '30 хв замочування, приблизно 30 хв тихого варіння та 10 хв відпочинку під кришкою.',
    ingredients: [
      ingredient(
        'rice-short-grain-japanese',
        'Короткозернистий японський рис',
        50,
        'g',
        'grains',
        { state: 'dry' },
      ),
      ingredient('water', 'Вода', 250, 'ml', 'other'),
    ],
    stepsUk: [
      'Промити рис чистою водою; воду для промивання не вимірювати та не включати до закупівель.',
      'Залити рис відміряними 250 мл води й замочувати 30 хвилин.',
      'Накрити, довести до кипіння, трохи відсунути кришку та варити на тихому вогні приблизно 30 хвилин.',
      'Зняти з вогню, щільно накрити й залишити під кришкою на 10 хвилин.',
    ],
    servingSuggestionsUk: [
      'Джерело перелічує toppings окремо; вони не входять до базового рецепта й закупівель.',
    ],
    technologyNotesUk: [
      'Вода для промивання є process water; єдина shopping-кількість води — 250 мл.',
    ],
    warningsUk: [
      'Статуси сумісності описують історичні профілі й не є персональною медичною рекомендацією.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'compatible',
        'Plain розварені рис і вода відповідають м’якій протертій основі профілю №4.',
      ],
      [
        'compatible',
        'Plain варена каша без жиру, молока й приправ відповідає базовим принципам №5.',
      ],
      [
        'individual_tolerance',
        'За панкреатиту обсяг і етап харчування визначають індивідуально, навіть для plain каші.',
      ],
      [
        'compatible',
        'Страва не містить доданого цукру чи жиру; профіль №8 не задає персональну калорійність.',
      ],
      [
        'compatible',
        'У складі немає доданого цукру; порцію вуглеводів усе одно враховують індивідуально.',
      ],
      ['compatible', 'Plain каша не містить доданої солі та насичених жирів.'],
      [
        'compatible',
        'М’яка варена текстура без смаження й гострих добавок відповідає №12.',
      ],
      [
        'individual_tolerance',
        'Під час загострення НЯК навіть low-fibre рис вводять за симптомами й переносимістю.',
      ],
      [
        'compatible',
        'Plain добре розварений рис є простим low-fibre варіантом у ремісії.',
      ],
    ]),
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['joc-japanese-rice-porridge-okayu'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-chicken-sausage-meatballs-mayo',
    slug: 'kuriachi-tefteli-z-fenkhelem-i-parmezanom',
    titleUk: 'Курячі тефтелі з фенхелем і пармезаном',
    summaryUk:
      'Оригінальні тефтелі Mayo Clinic з фаршу курячої грудки, пармезану, фенхелю та ароматичних приправ.',
    category: 'main',
    baseServings: 5,
    yieldAmount: 5,
    yieldUnit: 'piece',
    yieldDescriptionUk:
      '5 порцій по 3 oz; тефтелі формують приблизно по 3/4 oz.',
    prepMinutes: 7,
    cookMinutes: 15,
    timeNotesUk:
      'Цибулю й часник готують 5–7 хв; сформовані тефтелі запікають приблизно 15 хв до 165°F усередині.',
    temperatureC: 176.666666667,
    ingredients: [
      ingredient(
        'onion-yellow',
        'Велика ріпчаста цибуля',
        0.25,
        'piece',
        'vegetables',
        {
          state: 'raw',
          noteUk:
            'Нарізати; точна потреба 0,25 шт., suggested purchase округлюється до 1 шт.',
        },
      ),
      ingredient(
        'garlic-clove',
        'Подрібнений часник',
        1.75,
        'tsp',
        'vegetables',
        { state: 'raw' },
      ),
      ingredient('parmesan-grated', 'Тертий пармезан', 4, 'tbsp', 'dairy'),
      ingredient(
        'italian-seasoning',
        'Італійська суміш трав',
        0.75,
        'tsp',
        'spices',
        { state: 'dry' },
      ),
      ingredient('fennel-seeds', 'Мелений фенхель', 0.75, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient('kosher-salt', 'Кошерна сіль', 0.25, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient(
        'black-pepper-ground',
        'Мелений чорний перець',
        0.125,
        'tsp',
        'spices',
        { state: 'dry' },
      ),
      ingredient(
        'chicken-breast-ground',
        'Фарш із курячої грудки',
        453.59237,
        'g',
        'poultry',
        { state: 'raw', noteUk: 'Точне перетворення вихідного 1 lb.' },
      ),
    ],
    stepsUk: [
      'Нагріти духовку до 350°F. Деко змастити cooking spray; spray без кількості не включати до закупівель.',
      'У невеликій каструлі готувати цибулю й часник до м’якості 5–7 хвилин, потім перекласти в миску.',
      'Додати пармезан, італійські трави, мелений фенхель, сіль і перець та добре перемішати.',
      'Додати курячий фарш і обережно перемішати руками лише до поєднання.',
      'Сформувати тефтелі діаметром 1 inch, приблизно по 3/4 oz, і запікати близько 15 хвилин.',
      'Завершити приготування лише коли внутрішня температура тефтель досягне 165°F (приблизно 74°C).',
    ],
    technologyNotesUk: [
      '1/4 cup Parmesan нормалізовано як 4 tbsp без вигаданої маси в грамах.',
      'Cooking spray не має source quantity і не є shopping-інгредієнтом.',
    ],
    warningsUk: [
      'Для сирого курячого фаршу обов’язковий температурний endpoint 165°F (приблизно 74°C).',
      'Дробова потреба цибулі 0,25 шт. у shopping дає попередження та suggested purchase 1 шт.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Цибуля, часник, сир, фенхель і запікання не відповідають щадній основі №4.',
      ],
      [
        'individual_tolerance',
        'Нежирна куряча основа можлива, але цибуля, часник, пармезан і фенхель оцінюються індивідуально.',
      ],
      [
        'not_compatible',
        'Повний оригінал із сиром, ароматичними овочами й спеціями не є універсальним для №5п.',
      ],
      [
        'individual_tolerance',
        'Фарш із грудки нежирний, але пармезан і порція залежать від індивідуального плану №8.',
      ],
      [
        'individual_tolerance',
        'Доданого цукру немає, однак сир і порцію білкової страви враховують індивідуально.',
      ],
      [
        'individual_tolerance',
        'Є кошерна сіль і пармезан; натрієве навантаження залежить від порції.',
      ],
      [
        'individual_tolerance',
        'Запечена нежирна птиця можлива, але часник, цибуля та спеції переносяться по-різному.',
      ],
      [
        'not_compatible',
        'Цибуля, часник, сир і спеції не є нейтральною low-fibre стравою для загострення НЯК.',
      ],
      [
        'individual_tolerance',
        'У ремісії курятину, сир та ароматичні приправи повертають за особистою переносимістю.',
      ],
    ]),
    allergens: ['молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['mayo-chicken-sausage-meatballs'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-cod-lemon-capers-mayo',
    slug: 'zapechena-triska-z-lymonom-i-kapersamy',
    titleUk: 'Запечена тріска з лимоном і каперсами',
    summaryUk:
      'Оригінальна запечена тріска Mayo Clinic з лимоном і повним соусом із bouillon, масла, борошна та каперсів.',
    category: 'main',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk: '4 порції: по одному філе 6 oz на порцію.',
    prepMinutes: 0,
    cookMinutes: 20,
    timeNotesUk:
      'Джерело задає приблизно 20 хв запікання; окремий час загущення соусу не визначено.',
    temperatureC: 176.666666667,
    ingredients: [
      ingredient(
        'cod-fillet',
        'Філе тріски (4 × 6 oz)',
        680.38848,
        'g',
        'fish',
        {
          state: 'fillet',
          noteUk:
            'Точна нормалізація 24 oz за чинним коефіцієнтом 28.34952 g/oz.',
        },
      ),
      ingredient('lemon', 'Лимон', 1, 'piece', 'fruits', { state: 'whole' }),
      ingredient(
        'chicken-bouillon-low-sodium-granules',
        'Гранули курячого бульйону зі зниженим вмістом натрію',
        1,
        'tsp',
        'other',
        { state: 'dry' },
      ),
      ingredient('water', 'Гаряча вода', 236.5882, 'ml', 'other'),
      ingredient('butter', 'Розм’якшене вершкове масло', 1, 'tbsp', 'oils'),
      ingredient('all-purpose-flour', 'Пшеничне борошно', 1, 'tbsp', 'grains', {
        state: 'dry',
      }),
      ingredient(
        'capers',
        'Промиті й обсушені каперси',
        4,
        'tsp',
        'vegetables',
        { state: 'drained' },
      ),
    ],
    stepsUk: [
      'Нагріти духовку до 350°F. Чотири квадрати фольги змастити cooking spray; spray без кількості не включати до закупівель.',
      'Покласти по філе на кожен квадрат. Половиною лимона полити рибу, другу половину нарізати й викласти зверху; запечатати фольгу.',
      'Запікати приблизно 20 хвилин, доки риба стане непрозорою по всій товщині й легко розділятиметься; сторінка також наводить 145°F (приблизно 63°C).',
      'Розчинити bouillon granules у гарячій воді.',
      'Змішати масло з борошном, розтопити суміш у важкій каструлі на помірному вогні, додати бульйон і мішати до загущення.',
      'Додати каперси, зняти соус із вогню, полити ним рибу й подати.',
    ],
    technologyNotesUk: [
      '4 × 6 oz нормалізовано як 680.38848 г без довільного округлення вихідної маси.',
      'Cooking spray без кількості не є shopping-інгредієнтом.',
    ],
    warningsUk: [
      'Source endpoint: 145°F (приблизно 63°C) або непрозора риба, що легко розділяється.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Лимон, каперси та bouillon-butter-flour sauce не відповідають щадній основі №4.',
      ],
      [
        'individual_tolerance',
        'Нежирна запечена риба можлива, але лимон, каперси й соус оцінюються індивідуально.',
      ],
      [
        'not_compatible',
        'Масло, борошняний соус, каперси й bouillon не дають універсальної сумісності з №5п.',
      ],
      [
        'individual_tolerance',
        'Тріска нежирна, але масло й соус потребують індивідуального врахування порції.',
      ],
      [
        'individual_tolerance',
        'Доданого цукру немає; борошняний соус і порцію визначають індивідуально.',
      ],
      [
        'not_compatible',
        'Bouillon і каперси є солоними компонентами повного оригіналу.',
      ],
      [
        'individual_tolerance',
        'Запікання без смаження прийнятне, але лимон, каперси й соус можуть подразнювати.',
      ],
      [
        'not_compatible',
        'Каперси, лимон і повний соус не є нейтральною стравою для загострення НЯК.',
      ],
      [
        'individual_tolerance',
        'У ремісії нежирну рибу та компоненти соусу повертають за переносимістю.',
      ],
    ]),
    allergens: ['риба', 'молоко', 'глютен'],
    lactoseStatus: 'contains',
    sourceIds: ['mayo-cod-lemon-capers'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-carrot-soup-mayo',
    slug: 'morkvianyi-sup-piure-na-molotsi',
    titleUk: 'Морквяний суп-пюре на молоці',
    summaryUk:
      'Оригінальний морквяний суп Mayo Clinic із молочним білим соусом, цукром, перцем, мускатним горіхом і петрушкою.',
    category: 'soup',
    baseServings: 6,
    yieldAmount: 6,
    yieldUnit: 'piece',
    yieldDescriptionUk: '6 порцій приблизно по 1 1/2 cups.',
    prepMinutes: 0,
    cookMinutes: 20,
    timeNotesUk:
      'Моркву тушкують приблизно 20 хв; джерело не задає окремий час загущення білого соусу.',
    ingredients: [
      ingredient('carrot', 'Морква', 10, 'piece', 'vegetables', {
        state: 'peeled',
        noteUk: 'Очистити й нарізати.',
      }),
      ingredient('sugar-granulated', 'Цукор-пісок', 1.5, 'tbsp', 'other', {
        state: 'dry',
      }),
      ingredient('water', 'Вода', 473.1764, 'ml', 'other', {
        noteUk: '2 cups; частину цієї ж рідини зарезервувати після варіння.',
      }),
      ingredient('all-purpose-flour', 'Пшеничне борошно', 3, 'tbsp', 'grains', {
        state: 'dry',
      }),
      ingredient(
        'black-pepper-ground',
        'Мелений чорний перець',
        0.25,
        'tsp',
        'spices',
        { state: 'dry' },
      ),
      ingredient(
        'nutmeg-ground',
        'Мелений мускатний горіх',
        0.25,
        'tsp',
        'spices',
        { state: 'dry' },
      ),
      ingredient('milk-fat-free', 'Знежирене молоко', 946.3528, 'ml', 'dairy', {
        state: 'raw',
      }),
      ingredient(
        'parsley-fresh',
        'Нарізана свіжа петрушка',
        2,
        'tbsp',
        'herbs',
        {
          optional: true,
          noteUk: 'Garnish; джерело задає по 1 tsp на порцію.',
        },
      ),
    ],
    stepsUk: [
      'У великій каструлі з’єднати моркву, цукор і відміряні 2 cups води; накрити й тушкувати до м’якості приблизно 20 хвилин.',
      'Злити моркву, зберігши частину тієї самої рідини; окрему воду не додавати.',
      'В іншій каструлі на середньо-сильному вогні збити борошно, перець, мускатний горіх і молоко; постійно мішати до загущення білого соусу.',
      'Подрібнити варену моркву з білим соусом до однорідності.',
      'Додавати зарезервовану варильну рідину лише до бажаної консистенції, розлити по мисках і за бажанням прикрасити петрушкою.',
    ],
    technologyNotesUk: [
      'Reserved liquid є частиною вже виміряних 473.1764 мл води й не дублюється у shopping.',
    ],
    warningsUk: [
      'Оригінал містить молоко, цукор, борошно, перець і мускатний горіх; щадну адаптацію не створено.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'compatible',
        'Пюреподібний суп без обсмажування відповідає механічно щадній основі №4.',
      ],
      [
        'compatible',
        'Знежирене молоко, варена морква й відсутність обсмажування відповідають базовим принципам №5.',
      ],
      [
        'individual_tolerance',
        'Молоко, цукор і спеції при панкреатиті потребують індивідуальної оцінки етапу харчування.',
      ],
      [
        'individual_tolerance',
        'Суп знежирений, але містить молоко, борошно й доданий цукор; порцію визначають індивідуально.',
      ],
      [
        'individual_tolerance',
        'Є доданий цукор і молочні вуглеводи, тому порція потребує індивідуального врахування.',
      ],
      [
        'individual_tolerance',
        'Доданої солі немає, але молоко й склад порції оцінюють у загальному раціоні.',
      ],
      [
        'compatible',
        'Пюреподібна варена страва без смаження та грубої текстури відповідає №12.',
      ],
      [
        'individual_tolerance',
        'Під час загострення НЯК молоко, цукор і спеції можуть переноситися по-різному.',
      ],
      [
        'individual_tolerance',
        'У ремісії моркву, молоко та спеції повертають за особистою переносимістю.',
      ],
    ]),
    allergens: ['молоко', 'глютен'],
    lactoseStatus: 'contains',
    sourceIds: ['mayo-carrot-soup'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-cauliflower-mash-mayo',
    slug: 'piure-z-tsvitnoi-kapusty',
    titleUk: 'Пюре з цвітної капусти',
    summaryUk:
      'Оригінальне пюре Mayo Clinic із цвітної капусти, порею, часнику, вершкового масла та оливкової олії.',
    category: 'side',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk: '4 порції приблизно по 1 cup.',
    prepMinutes: 0,
    cookMinutes: 30,
    timeNotesUk:
      'Овочі готують на парі приблизно 20–30 хвилин до повної м’якості.',
    ingredients: [
      ingredient(
        'cauliflower-head',
        'Головка цвітної капусти',
        1,
        'piece',
        'vegetables',
        { state: 'whole', noteUk: 'Розібрати на невеликі шматочки.' },
      ),
      ingredient('garlic-clove', 'Зубчик часнику', 1, 'piece', 'vegetables', {
        state: 'whole',
      }),
      ingredient(
        'leek',
        'Цибуля-порей, лише біла частина',
        1,
        'piece',
        'vegetables',
        {
          state: 'raw',
          noteUk: 'Розрізати на 4 частини.',
        },
      ),
      ingredient('butter', 'Вершкове масло', 1, 'tsp', 'oils'),
      ingredient('olive-oil', 'Оливкова олія', 2, 'tsp', 'oils'),
    ],
    stepsUk: [
      'Розібрати цвітну капусту на невеликі шматочки, а білу частину порею розрізати на чотири частини.',
      'Готувати цвітну капусту, часник і порей на парі у воді до повної м’якості приблизно 20–30 хвилин.',
      'Пюрирувати овочі невеликими порціями в кухонному комбайні до консистенції картопляного пюре; для більш гладкої текстури можна використати блендер.',
      'Якщо овочі сухі, додати трохи гарячої води; кількість джерелом не визначена й у shopping не входить.',
      'Вмішати вершкове масло й оливкову олію. Pepper to taste лишається невиміряною source note.',
    ],
    technologyNotesUk: [
      'Вода для steaming і optional hot water є невиміряними process materials, а не shopping ingredients.',
      'Маса однієї головки цвітної капусти або одного порею не вигадується: обидва продукти збережено у piece.',
    ],
    warningsUk: [
      'Дробове масштабування головки капусти або порею зберігає exact piece amount і дає rounded-up purchase warning.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Порей, часник і цвітна капуста можуть подразнювати; визначальні компоненти — alliums і cauliflower.',
      ],
      [
        'individual_tolerance',
        'Пюре м’яке, але переносимість порею й часнику індивідуальна; визначальні компоненти — leek і garlic.',
      ],
      [
        'not_compatible',
        'Газоутворювальні овочі й додана олія не дають універсальної сумісності; визначальні компоненти — cauliflower і leek.',
      ],
      [
        'individual_tolerance',
        'Овочеве пюре містить мало жиру, але cauliflower та oil оцінюються індивідуально.',
      ],
      [
        'individual_tolerance',
        'Метод м’який, однак переносимість cauliflower і alliums індивідуальна.',
      ],
      [
        'compatible',
        'Доданої солі немає, а pepper optional; визначальний компонент — відсутність base salt.',
      ],
      [
        'individual_tolerance',
        'Пюреподібна texture м’яка, але leek і garlic потребують індивідуальної оцінки.',
      ],
      [
        'not_compatible',
        'Цвітна капуста, порей і часник не є нейтральними під час загострення; визначальні компоненти — fermentable vegetables.',
      ],
      [
        'individual_tolerance',
        'У ремісії пюре можливе за переносимістю cauliflower й alliums.',
      ],
    ]),
    allergens: ['молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['mayo-cauliflower-mashed-potatoes'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-orange-rosemary-roasted-chicken-mayo',
    slug: 'zapechena-kurka-z-apelsynom-i-rozmarynom',
    titleUk: 'Запечена курка з апельсином і розмарином',
    summaryUk:
      'Оригінальна запечена курка Mayo Clinic з двома окремими bone-in cuts, апельсиновим соком, часником і свіжим розмарином.',
    category: 'main',
    baseServings: 6,
    yieldAmount: 6,
    yieldUnit: 'piece',
    yieldDescriptionUk:
      '6 порцій: 3 грудки й 3 ніжки зі стегном, кожна source piece по 8 oz.',
    prepMinutes: 0,
    cookMinutes: 45,
    timeNotesUk:
      '30 хвилин під кришкою, потім приблизно 10–15 хвилин без кришки до 165°F.',
    temperatureC: 232.222222222,
    ingredients: [
      ingredient(
        'chicken-breast-bone-in-skinless',
        'Курячі грудки без шкіри, на кістці (3 × 8 oz)',
        680.38872,
        'g',
        'poultry',
        {
          state: 'raw',
          noteUk: '3 source pieces × 226.79624 г; bone-in purchase mass.',
        },
      ),
      ingredient(
        'chicken-leg-thigh-bone-in-skinless',
        'Курячі ніжки зі стегном без шкіри, на кістці (3 × 8 oz)',
        680.38872,
        'g',
        'poultry',
        {
          state: 'raw',
          noteUk: '3 source pieces × 226.79624 г; не агрегувати з грудкою.',
        },
      ),
      ingredient('garlic-clove', 'Зубчики часнику', 2, 'piece', 'vegetables', {
        state: 'raw',
      }),
      ingredient('olive-oil', 'Оливкова олія extra-virgin', 1.5, 'tsp', 'oils'),
      ingredient(
        'rosemary-fresh',
        'Свіжий подрібнений розмарин',
        3,
        'tsp',
        'herbs',
        {
          state: 'raw',
          noteUk:
            'Source alternative — 1 tsp dried rosemary; production використовує fresh branch, не обидві форми.',
        },
      ),
      ingredient(
        'black-pepper-ground',
        'Свіжомелений чорний перець',
        0.125,
        'tsp',
        'spices',
        { state: 'dry' },
      ),
      ingredient(
        'orange-juice',
        'Апельсиновий сік',
        78.862733,
        'ml',
        'fruits',
        {
          state: 'raw',
          noteUk: '1/3 US cup.',
        },
      ),
    ],
    stepsUk: [
      'Нагріти духовку до 450°F. Форму легко вкрити cooking spray; невиміряний spray не включати до shopping.',
      'Натерти курячі шматки часником, легко вкрити оливковою олією, рівномірно посипати свіжим розмарином і перцем.',
      'Викласти курку у форму, полити апельсиновим соком, накрити й запікати 30 хвилин.',
      'Перевернути щипцями й запікати без кришки ще приблизно 10–15 хвилин до підрум’янення та внутрішньої температури 165°F (приблизно 74°C).',
      'Під час завершення поливати соком із форми; подати одразу з цим соком.',
    ],
    technologyNotesUk: [
      'Кожний 8 oz source piece нормалізовано як 226.79624 г; три pieces кожного cut — 680.38872 г.',
      'Fresh rosemary 3 tsp і dried rosemary 1 tsp є взаємовиключними source alternatives; імпортовано fresh branch.',
      'Cooking spray без source quantity не є shopping ingredient.',
    ],
    warningsUk: [
      'Для обох chicken cuts обов’язковий source endpoint 165°F (приблизно 74°C).',
      'Bone-in breast і leg-with-thigh мають різну identity й не агрегуються.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Часник, pepper, citrus і roasting не відповідають щадній основі; визначальні — aromatics і high heat.',
      ],
      [
        'individual_tolerance',
        'Курятина допустима, але mixed bone-in cuts і rosemary оцінюються індивідуально.',
      ],
      [
        'not_compatible',
        'Roasted seasoned bone-in pieces не є універсально сумісними; визначальні — roast, garlic і pepper.',
      ],
      [
        'individual_tolerance',
        'Курка без шкіри, але orange juice і rosemary потребують індивідуальної оцінки.',
      ],
      [
        'individual_tolerance',
        'Lean protein прийнятний, але mixed cuts і seasoning оцінюються індивідуально.',
      ],
      [
        'individual_tolerance',
        'Доданої солі немає, однак orange juice і garlic можуть переноситися по-різному.',
      ],
      [
        'individual_tolerance',
        'Запікання зберігає chicken skinless, але bone-in cuts і aromatics потребують індивідуальної оцінки.',
      ],
      [
        'not_compatible',
        'Garlic, pepper, citrus і roast не є нейтральними під час загострення НЯК.',
      ],
      [
        'individual_tolerance',
        'У ремісії orange-rosemary chicken можлива за переносимістю citrus та aromatics.',
      ],
    ]),
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['mayo-orange-rosemary-roasted-chicken'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-fish-tacos-tomatillo-mayo',
    slug: 'tako-z-biloiu-ryboiu-i-tomatilio',
    titleUk: 'Тако з білою рибою та томатільйо',
    summaryUk:
      'Оригінальні Mayo Clinic tacos із запеченою тріскою, Napa cabbage, гострими спеціями, Fresno pepper, lime і tomatillo salsa.',
    category: 'main',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk: '4 порції: по одній наповненій 6-inch tortilla.',
    prepMinutes: 0,
    cookMinutes: 20,
    timeNotesUk: 'Рибу запікають приблизно 20 хвилин до 145°F.',
    temperatureC: 190.555555556,
    ingredients: [
      ingredient(
        'cod-fillet',
        'Філе тріски (source option whitefish)',
        340.19424,
        'g',
        'fish',
        {
          state: 'fillet',
          noteUk:
            '12 oz; source також дозволяє tilapia, production обирає cod.',
        },
      ),
      ingredient(
        'cabbage-napa',
        'Головка пекінської капусти Napa',
        0.25,
        'piece',
        'vegetables',
        {
          state: 'raw',
          noteUk:
            '1/4 head; 1 1/2 cups у джерелі — описовий еквівалент, не друга quantity.',
        },
      ),
      ingredient('cumin-ground', 'Мелений кумин', 1, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient('paprika-ground', 'Мелена паприка', 2, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient('chili-powder', 'Порошок чилі', 0.5, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient(
        'onion-yellow',
        'Мала жовта цибулина',
        0.5,
        'piece',
        'vegetables',
        { state: 'raw', noteUk: '1/2 small onion; source equivalent 1/4 cup.' },
      ),
      ingredient(
        'coriander-fresh',
        'Подрібнений свіжий коріандр',
        2,
        'tbsp',
        'herbs',
        { state: 'raw' },
      ),
      ingredient(
        'pepper-fresno-red',
        'Червоний перець Fresno',
        2,
        'piece',
        'vegetables',
        { state: 'raw', noteUk: 'Нарізати кубиками.' },
      ),
      ingredient('lime', 'Лайм: цедра та сік', 1, 'piece', 'fruits', {
        state: 'whole',
        noteUk:
          'Source equivalent: 1/2 tsp zest і 1 tbsp juice з того самого lime.',
      }),
      ingredient('tomatillo-salsa', 'Сальса з томатільйо', 4, 'tbsp', 'other'),
      ingredient(
        'wheat-tortilla-6-inch',
        'Пшеничні тортильї діаметром 6 inch',
        4,
        'piece',
        'bakery',
        { noteUk: 'Злегка підсмажити на грилі або підрум’янити.' },
      ),
    ],
    stepsUk: [
      'За бажанням приправити рибу salt і pepper to taste; кількості не визначені, тому вони не є shopping ingredients.',
      'Запікати тріску при 375°F приблизно 20 хвилин, доки внутрішня температура не досягне 145°F (приблизно 63°C).',
      'Змішати Napa cabbage, кумин, паприку, chili powder, жовту цибулю, коріандр, Fresno peppers, цедру й сік lime та tomatillo salsa.',
      'Розділити рибу на шматочки, викласти на чотири злегка grilled або toasted tortillas, додати cabbage-salsa mixture й подати одразу.',
    ],
    technologyNotesUk: [
      '12 oz fish нормалізовано як 340.19424 г за погодженим коефіцієнтом.',
      '1/4 Napa cabbage є єдиною shopping quantity; 1 1/2 cups не дублюється.',
      'Salt і pepper to taste не мають source amount і лишаються видимою process note.',
    ],
    warningsUk: [
      'Source endpoint для риби — 145°F (приблизно 63°C).',
      'Оригінал містить raw cabbage, chili powder, Fresno peppers, lime і salsa; це не щадна страва.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Raw cabbage, chili, Fresno pepper і tomatillo salsa не відповідають №4; визначальний компонент — spicy fibrous topping.',
      ],
      [
        'not_compatible',
        'Гострі spices і toasted tortilla не відповідають щадній основі №5; визначальні — chili, paprika й tortilla.',
      ],
      [
        'not_compatible',
        'Raw cabbage, peppers і spices не є універсально сумісними з №5п; визначальний компонент — topping.',
      ],
      [
        'individual_tolerance',
        'Lean baked fish допустима, але tortilla, cabbage й salsa оцінюються індивідуально.',
      ],
      [
        'individual_tolerance',
        'Білок допустимий, однак chili і cabbage залежать від індивідуальної переносимості.',
      ],
      [
        'individual_tolerance',
        'Salt optional, але sodium у salsa й tortilla залежить від продукту; визначальні — processed components.',
      ],
      [
        'not_compatible',
        'Toasted tortilla й raw cabbage не утворюють просту м’яку fish dish; визначальні — texture і topping.',
      ],
      [
        'not_compatible',
        'Raw cabbage, hot peppers і lime не є нейтральними під час загострення НЯК.',
      ],
      [
        'individual_tolerance',
        'У ремісії taco topping можливий лише за переносимістю гострого й сирого.',
      ],
    ]),
    allergens: ['риба', 'глютен'],
    lactoseStatus: 'lactose_free',
    sourceIds: ['mayo-fish-tacos-tomatillo'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-banana-raspberry-porridge-nhs',
    slug: 'vivsiana-kasha-z-bananom-i-malynoiu',
    titleUk: 'Вівсяна каша з бананом і малиною',
    summaryUk:
      'Оригінальна каша NHS зі знежиреним молоком, бананом, малиною та грецьким йогуртом 0%.',
    category: 'breakfast',
    baseServings: 6,
    yieldAmount: 6,
    yieldUnit: 'piece',
    yieldDescriptionUk: '6 теплих мисок.',
    prepMinutes: 10,
    cookMinutes: 10,
    timeNotesUk:
      'Після загущення каша готується на слабкому вогні ще 3–4 хвилини.',
    ingredients: [
      ingredient('oats', 'Вівсяні пластівці', 200, 'g', 'grains', {
        state: 'dry',
      }),
      ingredient('milk-fat-free', 'Знежирене молоко', 300, 'ml', 'dairy', {
        state: 'raw',
      }),
      ingredient(
        'banana-large-ripe',
        'Великі стиглі банани',
        2,
        'piece',
        'fruits',
        { state: 'whole' },
      ),
      ingredient('raspberry', 'Малина', 200, 'g', 'fruits', {
        state: 'raw',
        noteUk: 'Заморожену малину попередньо розморозити.',
      }),
      ingredient(
        'greek-yoghurt-fat-free',
        'Грецький йогурт 0% жирності',
        4,
        'tbsp',
        'dairy',
        { state: 'raw' },
      ),
    ],
    stepsUk: [
      'З’єднати вівсяні пластівці, молоко та 750 мл води, нагрівати з постійним помішуванням до загущення.',
      'Зменшити вогонь і готувати 3–4 хвилини, продовжуючи помішувати.',
      'Розім’яти банани; половину вмішати в кашу, а решту змішати з трохи розчавленою малиною.',
      'Розділити кашу на 6 теплих мисок, додати йогурт і суміш банана з малиною.',
    ],
    technologyNotesUk: [
      '750 мл води — точна source quantity, доступна в методі як process material; окремої закупівельної позиції для води немає.',
      'Банани збережено у штуках, а йогурт — у столових ложках: source не дає маси для цих кількостей.',
    ],
    warningsUk: [
      'Малина з насінням, вівсяні пластівці та кисломолочний topping можуть підходити не всім профілям.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Raspberry seeds, oats і кисломолочний topping не є суворо щадною однорідною кашею; determinants — berries, oats і yoghurt.',
      ],
      [
        'individual_tolerance',
        'Каша нежирна, але berry acidity, seed fiber і yoghurt індивідуальні; determinants — berries і lactose.',
      ],
      [
        'not_compatible',
        'Непротерті oats, berry seeds і cold yoghurt не відповідають №5п; determinants — texture і fiber.',
      ],
      [
        'individual_tolerance',
        'Skim dairy має мало жиру, але banana, oats і розмір порції оцінюються індивідуально.',
      ],
      [
        'individual_tolerance',
        'Два банани й oats визначають carbohydrate load; determinants — banana і cereal.',
      ],
      [
        'compatible',
        'Доданої солі немає, а жирність молочних компонентів мінімальна; determinants — no salt і skim dairy.',
      ],
      [
        'individual_tolerance',
        'Каша м’яка, але кислі berries і холодний topping індивідуальні; determinants — acidity і temperature.',
      ],
      [
        'not_compatible',
        'Berry seeds, oats і lactose під час flare не є нейтральними; determinants — insoluble fiber і lactose.',
      ],
      [
        'individual_tolerance',
        'У ремісії oats, berries і yoghurt можливі лише за особистою переносимістю fiber і lactose.',
      ],
    ]),
    allergens: ['молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['nhs-banana-raspberry-porridge'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-cold-potato-leek-soup-mayo',
    slug: 'kholodnyi-kartopliano-poreievyi-sup',
    titleUk: 'Холодний картопляно-порейний суп-пюре',
    summaryUk:
      'Оригінальний vichyssoise Mayo Clinic із пореєм, картоплею, несолоним бульйоном і концентрованим знежиреним молоком.',
    category: 'soup',
    baseServings: 6,
    yieldAmount: 6,
    yieldUnit: 'piece',
    yieldDescriptionUk: '6 порцій, приблизно по 1 cup.',
    prepMinutes: 0,
    cookMinutes: 0,
    timeNotesUk:
      'Джерело задає 5–7 хвилин для порею й цибулі, але не публікує повний час варіння картоплі та охолодження.',
    ingredients: [
      ingredient('leek', 'Цибуля-порей', 4, 'piece', 'vegetables', {
        state: 'raw',
        noteUk: 'Біла частина та трохи зеленої.',
      }),
      ingredient(
        'onion-yellow',
        'Середня ріпчаста цибулина',
        1,
        'piece',
        'vegetables',
        { state: 'raw' },
      ),
      ingredient('olive-oil', 'Оливкова олія', 14.7868, 'ml', 'oils'),
      ingredient(
        'potato-medium',
        'Середні картоплини',
        4,
        'piece',
        'vegetables',
        { state: 'raw', noteUk: 'Очистити й тонко нарізати.' },
      ),
      ingredient(
        'chicken-broth-unsalted',
        'Несолоний курячий бульйон',
        946.3528,
        'ml',
        'other',
      ),
      ingredient('mace-ground', 'Мелений мацис', 0.25, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient(
        'evaporated-skim-milk',
        'Охолоджене концентроване знежирене молоко',
        473.1764,
        'ml',
        'dairy',
        { state: 'raw' },
      ),
      ingredient(
        'chives-fresh',
        'Подрібнена свіжа шніт-цибуля',
        6,
        'tbsp',
        'herbs',
        { state: 'raw' },
      ),
    ],
    stepsUk: [
      'Подрібнити порей і цибулю в кухонному комбайні.',
      'Нагріти олію на середньому вогні й готувати порей із цибулею 5–7 хвилин до м’якості та прозорості, не підрум’янюючи.',
      'Додати картоплю, несолоний курячий бульйон і мацис; варити, доки картопля не стане м’якою.',
      'Збити суп до однорідності, перелити в ємність і охолодити в холодильнику.',
      'Перед подачею вмішати охолоджене концентроване молоко; розділити на 6 порцій, додати по 1 ст. л. шніт-цибулі та мелений чорний перець до смаку.',
    ],
    technologyNotesUk: [
      '4 US cups broth точно нормалізовано як 946.3528 мл, 2 cups milk — як 473.1764 мл, 1 tbsp oil — як 14.7868 мл.',
      'Ground black pepper to taste не має source amount і не входить до shopping.',
      'Суп залишається холодним vichyssoise; тривалість охолодження джерелом не визначена.',
    ],
    warningsUk: [
      'Холодна подача, порей, цибуля, молочний компонент і мацис суттєво обмежують сумісність.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Cold serving, leek, onion, pepper і sauté суперечать щадному напряму; determinants — temperature, alliums і sauté.',
      ],
      [
        'individual_tolerance',
        'Soup low-fat, але alliums, oil і dairy індивідуальні; determinants — leek, onion і milk.',
      ],
      [
        'not_compatible',
        'Cold dairy soup з alliums, oil і mace не відповідає №5п; determinants — temperature, fat і spice.',
      ],
      [
        'individual_tolerance',
        'Skim dairy й moderate oil, але creamy starch portion індивідуальна; determinants — potato і milk.',
      ],
      [
        'individual_tolerance',
        'Potato й evaporated milk визначають carbohydrate load; determinants — starch і milk.',
      ],
      [
        'compatible',
        'Unsalted broth, skim milk і лише 1 tbsp oil на 6 підтримують low-sodium low-fat profile.',
      ],
      [
        'individual_tolerance',
        'Texture smooth, але cold serving, alliums і mace індивідуальні; determinants — temperature й aromatics.',
      ],
      [
        'not_compatible',
        'Leek, onion, lactose і cold serving під час flare не є нейтральними; determinants — alliums і lactose.',
      ],
      [
        'individual_tolerance',
        'У ремісії smooth soup можлива лише за переносимістю alliums і dairy.',
      ],
    ]),
    allergens: ['молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['mayo-cold-potato-leek-soup'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-balsamic-feta-chicken-mayo',
    slug: 'zapechena-kuriacha-hrudka-z-balzamikom-i-fetoiu',
    titleUk: 'Запечена куряча грудка з бальзаміком і фетою',
    summaryUk:
      'Оригінальні курячі грудки Mayo Clinic у бальзамічному marinade з паприкою, чебрецем, гірчицею та фетою.',
    category: 'main',
    baseServings: 6,
    yieldAmount: 6,
    yieldUnit: 'piece',
    yieldDescriptionUk: '6 порцій: по одній курячій грудці 4 oz.',
    prepMinutes: 20,
    cookMinutes: 15,
    timeNotesUk:
      'Маринувати в холодильнику щонайменше 20 хвилин; випікати приблизно 15 хвилин або до 165°F.',
    temperatureC: 190.555555556,
    ingredients: [
      ingredient(
        'chicken-breast-boneless-skinless',
        'Курячі грудки без кістки та шкіри (6 × 4 oz)',
        680.38848,
        'g',
        'poultry',
        { state: 'raw', noteUk: '24 oz точно нормалізовано як 680.38848 г.' },
      ),
      ingredient(
        'balsamic-vinegar',
        'Бальзамічний оцет',
        118.2941,
        'ml',
        'other',
      ),
      ingredient('brown-sugar', 'Коричневий цукор', 2, 'tbsp', 'other', {
        state: 'dry',
      }),
      ingredient('olive-oil', 'Оливкова олія', 14.7868, 'ml', 'oils'),
      ingredient('paprika-ground', 'Мелена паприка', 1, 'tbsp', 'spices', {
        state: 'dry',
      }),
      ingredient(
        'thyme-fresh',
        'Подрібнений свіжий чебрець',
        1,
        'tsp',
        'herbs',
        {
          state: 'raw',
        },
      ),
      ingredient('kosher-salt', 'Кошерна сіль', 0.5, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient('mustard-dry', 'Суха гірчиця', 0.25, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient('feta-crumbled', 'Кришена фета', 6, 'tbsp', 'dairy'),
    ],
    stepsUk: [
      'Розігріти духовку до 375°F (приблизно 191°C). Легко покрити деко cooking spray або оливковою олією; source quantity для покриття не визначена.',
      'Змішати курячі грудки з оцтом, коричневим цукром, відміряною олією, паприкою, чебрецем, сіллю та сухою гірчицею; щипцями рівномірно покрити курку.',
      'Маринувати в холодильнику щонайменше 20 хвилин.',
      'Перекласти курку на деко й випікати приблизно 15 хвилин або до 165°F (приблизно 74°C) у найтовстішій частині.',
      'Посипати кожну грудку 1 ст. л. кришеної фети й подати.',
    ],
    technologyNotesUk: [
      '1/2 US cup vinegar точно нормалізовано як 118.2941 мл, а 1 tbsp oil — як 14.7868 мл.',
      'Cooking spray або oil для легкого покриття форми є невиміряним process alternative й не входить до shopping.',
      'Маринад не обліковується як окремий соус і не отримує вигаданої retained quantity.',
    ],
    warningsUk: [
      'Безпечний endpoint курки — 165°F (приблизно 74°C) у найтовстішій частині.',
      'Оригінал містить оцет, паприку, гірчицю, сіль і фету.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Balsamic acid, paprika, mustard і feta не є щадними; determinants — acid, spices і cheese.',
      ],
      [
        'individual_tolerance',
        'Lean baked breast, але feta, oil і marinade індивідуальні; determinants — cheese і vinegar.',
      ],
      [
        'not_compatible',
        'Vinegar, paprika, mustard, feta, salt і oil не відповідають №5п; determinants — acid, spices і fat.',
      ],
      [
        'individual_tolerance',
        'Lean protein, але oil, feta й energy portion потребують контролю; determinants — feta і oil.',
      ],
      [
        'individual_tolerance',
        'Brown sugar і balsamic marinade створюють carbohydrate variability; determinants — sugar і vinegar.',
      ],
      [
        'not_compatible',
        'Kosher salt, feta й mustard формують sodium load; determinants — salt і feta.',
      ],
      [
        'not_compatible',
        'Vinegar, paprika й dry mustard мають виразну стимулювальну дію; determinants — acid і spices.',
      ],
      [
        'not_compatible',
        'Acidic marinade, spices і dairy під час flare не є нейтральними; determinants — vinegar, paprika й feta.',
      ],
      [
        'individual_tolerance',
        'У ремісії lean chicken можлива лише за переносимістю acid, spice і dairy.',
      ],
    ]),
    allergens: ['молоко', 'гірчиця'],
    lactoseStatus: 'contains',
    sourceIds: ['mayo-balsamic-feta-chicken'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-blackened-sole-mayo',
    slug: 'priana-kambala-na-patelni',
    titleUk: 'Пряна камбала на пательні',
    summaryUk:
      'Оригінальна blackened sole Mayo Clinic з авторською сумішшю спецій; на дві порції використовується рівно 2 ч. л. суміші.',
    category: 'main',
    baseServings: 2,
    yieldAmount: 2,
    yieldUnit: 'piece',
    yieldDescriptionUk: '2 порції: по одному філе 4 oz.',
    prepMinutes: 0,
    cookMinutes: 4,
    timeNotesUk:
      'Приблизно 1 хвилина зі сторони спецій і 2–3 хвилини під кришкою після перевертання.',
    ingredients: [
      ingredient('paprika-ground', 'Мелена паприка', 0.25, 'tsp', 'spices', {
        state: 'dry',
        noteUk: '1/8 від 2 tsp у повному spice batch.',
      }),
      ingredient('onion-powder', 'Цибулевий порошок', 0.25, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient('salt', 'Сіль', 0.25, 'tsp', 'spices', { state: 'dry' }),
      ingredient('thyme-dried', 'Сушений чебрець', 0.125, 'tsp', 'herbs', {
        state: 'dry',
      }),
      ingredient(
        'garlic-powder',
        'Часниковий порошок',
        0.375,
        'tsp',
        'spices',
        {
          state: 'dry',
        },
      ),
      ingredient('sugar-granulated', 'Цукор-пісок', 0.375, 'tsp', 'other', {
        state: 'dry',
      }),
      ingredient(
        'black-pepper-ground',
        'Мелений чорний перець',
        0.125,
        'tsp',
        'spices',
        { state: 'dry' },
      ),
      ingredient('oregano-dried', 'Сушений орегано', 0.125, 'tsp', 'herbs', {
        state: 'dry',
      }),
      ingredient('cumin-ground', 'Мелений кумин', 0.0625, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient(
        'cayenne-pepper',
        'Кайєнський перець',
        0.0625,
        'tsp',
        'spices',
        { state: 'dry' },
      ),
      ingredient('olive-oil', 'Оливкова олія', 1, 'tsp', 'oils'),
      ingredient(
        'sole-fillet',
        'Філе камбали sole (2 × 4 oz)',
        226.79616,
        'g',
        'fish',
        {
          state: 'fillet',
          noteUk: '8 oz точно нормалізовано як 226.79616 г.',
        },
      ),
    ],
    stepsUk: [
      'Для повного authored spice batch змішати 2 ч. л. паприки, 2 ч. л. цибулевого порошку, 2 ч. л. солі, 1 ч. л. чебрецю, по 1 ст. л. часникового порошку й цукру, по 1 ч. л. перцю й орегано та по 1/2 ч. л. кумину й кайєнського перцю — разом 16 ч. л.',
      'На верхню, не шкірну сторону кожного філе нанести по 1 ч. л. суміші: для двох філе фактично використати рівно 2 ч. л.; решту суміші source пропонує зберегти для інших страв.',
      'Розігріти велику пательню на середньо-сильному вогні, додати оливкову олію й готувати філе приправленою стороною вниз приблизно 1 хвилину.',
      'Перевернути, зменшити вогонь до середнього, накрити й готувати 2–3 хвилини, доки риба легко розшаровується і внутрішня температура досягне 145°F (приблизно 63°C).',
    ],
    technologyNotesUk: [
      'Повний authored blend становить 16 tsp, але recipe використовує 2 tsp. Кожен spice ingredient у shopping має точну частку 2/16 = 1/8; сума десяти позицій дорівнює 2 tsp.',
      'Невикористані 14 tsp суміші не включаються до закупівель цього рецепта й не масштабуються як спожита кількість.',
      '8 oz sole точно нормалізовано як 226.79616 г.',
    ],
    warningsUk: [
      'Безпечний endpoint риби — 145°F (приблизно 63°C).',
      'Суміш містить сіль, кайєнський і чорний перець, garlic/onion powders та інші виразні спеції.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Cayenne, pepper, garlic, pan sear і salty blend несумісні зі щадним столом; determinants — hot spices і sear.',
      ],
      [
        'not_compatible',
        'Blackened spice blend і pan cooking з oil не відповідають №5; determinants — spices і pan sear.',
      ],
      [
        'not_compatible',
        'Cayenne, pepper, garlic/onion powders, salt, sugar і sear не відповідають №5п.',
      ],
      [
        'individual_tolerance',
        'Lean fish і 1 tsp oil, але spice intensity індивідуальна; determinants — fish і spices.',
      ],
      [
        'individual_tolerance',
        'Sugar у використаній частці невеликий, але coating оцінюється індивідуально; determinant — spice batch.',
      ],
      [
        'not_compatible',
        'Авторський blend є salt-heavy; determinants — salt і published sodium.',
      ],
      [
        'not_compatible',
        'Cayenne, pepper, garlic/onion powders і cumin виразно стимулювальні; determinants — hot spices.',
      ],
      [
        'not_compatible',
        'Hot spices, pan sear і concentrated salt під час flare не є нейтральними.',
      ],
      [
        'individual_tolerance',
        'У ремісії fish можлива лише за переносимістю very spicy coating.',
      ],
    ]),
    allergens: ['риба'],
    lactoseStatus: 'lactose_free',
    sourceIds: ['mayo-blackened-sole'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-balsamic-roast-chicken-mayo',
    slug: 'zapekena-kurka-z-balzamichnym-sousom',
    titleUk: 'Запечена курка з бальзамічним соусом',
    summaryUk:
      'Оригінальна ціла курка Mayo Clinic зі свіжим розмарином і теплим бальзамічним соусом.',
    category: 'main',
    baseServings: 8,
    yieldAmount: 8,
    yieldUnit: 'piece',
    yieldDescriptionUk: '8 порцій: по 1/8 цілої курки.',
    prepMinutes: 0,
    cookMinutes: 80,
    timeNotesUk:
      'Запікати 20–25 хвилин на фунт; для курки близько 4 lb це приблизно 1 година 20 хвилин.',
    temperatureC: 176.666666667,
    ingredients: [
      ingredient(
        'chicken-whole',
        'Ціла курка, близько 4 lb',
        1814.36948,
        'g',
        'poultry',
        {
          state: 'whole',
          noteUk: '4 lb точно нормалізовано як 1814.36948 г.',
        },
      ),
      ingredient(
        'rosemary-fresh',
        'Подрібнений свіжий розмарин',
        1,
        'tbsp',
        'herbs',
        {
          state: 'raw',
          noteUk:
            'Обрано source-authored fresh branch; альтернативна 1 tsp dried rosemary не додається.',
        },
      ),
      ingredient('garlic-clove', 'Зубчик часнику', 1, 'piece', 'vegetables', {
        state: 'raw',
      }),
      ingredient('olive-oil', 'Оливкова олія', 1, 'tbsp', 'oils'),
      ingredient(
        'black-pepper-ground',
        'Свіжомелений чорний перець',
        0.125,
        'tsp',
        'spices',
        { state: 'dry' },
      ),
      ingredient(
        'rosemary-fresh',
        'Гілочки свіжого розмарину',
        8,
        'piece',
        'herbs',
        {
          state: 'raw',
          noteUk:
            'Дві гілочки покласти всередину курки, решту використати за методом і для подачі.',
        },
      ),
      ingredient(
        'balsamic-vinegar',
        'Бальзамічний оцет',
        118.294,
        'ml',
        'other',
        { noteUk: '1/2 US cup точно нормалізовано як 118.294 мл.' },
      ),
      ingredient('brown-sugar', 'Коричневий цукор', 1, 'tsp', 'other', {
        state: 'dry',
      }),
    ],
    stepsUk: [
      'Розігріти духовку до 350°F (приблизно 177°C). Дрібно посікти 1 ст. л. свіжого розмарину разом із зубчиком часнику.',
      'Обережно відділити шкіру курки від м’яса. Натерти м’ясо під шкірою оливковою олією, потім сумішшю розмарину й часнику; посипати чорним перцем.',
      'Покласти 2 гілочки розмарину всередину курки та перев’язати її кулінарною ниткою.',
      'Покласти курку у форму й запікати 20–25 хвилин на кожен фунт, приблизно 1 годину 20 хвилин, часто поливаючи соками з форми. Мінімальна внутрішня температура — 165°F (приблизно 74°C).',
      'Коли курка підрум’яниться, соки стануть прозорими й буде досягнуто endpoint, перекласти її на таріль.',
      'У невеликій каструлі з’єднати бальзамічний оцет із коричневим цукром. Прогріти до розчинення цукру, але не кип’ятити.',
      'Розрізати курку на порції, зняти шкіру, полити теплим бальзамічним соусом, додати решту розмарину й одразу подати.',
    ],
    technologyNotesUk: [
      'Використано лише fresh rosemary branch джерела: 1 tbsp подрібненого розмарину та 8 sprigs; dried alternative не є другою покупкою.',
      'Вода або інші process liquids джерелом не задані.',
      'Source-authored serving state: шкіру зняти після запікання, перед подачею.',
    ],
    warningsUk: [
      'Безпечний endpoint цілої курки — щонайменше 165°F (приблизно 74°C).',
      'Оригінал містить бальзамічний оцет, часник, розмарин, перець і цукор.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Бальзамічна кислота, часник, перець і запечена поверхня не є щадними; determinants — acid і aromatics.',
      ],
      [
        'individual_tolerance',
        'Шкіру знімають перед подачею, але олія, glaze і roast індивідуальні; determinants — fat і acid.',
      ],
      [
        'not_compatible',
        'Ціла запечена курка, оцет, часник і перець не відповідають strict bland purée; determinants — roast і acid.',
      ],
      [
        'individual_tolerance',
        'Після зняття шкіри м’ясо нежирніше, але portion і glaze потребують контролю; determinants — skin і sugar.',
      ],
      [
        'individual_tolerance',
        '1 tsp цукру невелика, але glaze і portion оцінюються індивідуально; determinant — sugar.',
      ],
      [
        'individual_tolerance',
        'Доданої солі немає, але whole-bird sodium і glaze не доводять strict pass; determinant — no-salt claim absent.',
      ],
      [
        'not_compatible',
        'Оцет, часник, розмарин і перець виразно стимулювальні; determinants — acid і herbs.',
      ],
      [
        'not_compatible',
        'Кислий glaze, aromatics і roast texture під час flare не є нейтральними; determinants — vinegar і garlic.',
      ],
      [
        'individual_tolerance',
        'Подача без шкіри можлива лише за переносимістю glaze і herbs; determinants — acid і rosemary.',
      ],
    ]),
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['mayo-balsamic-roast-chicken'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-halibut-tomato-basil-salsa-mayo',
    slug: 'paltus-iz-tomatno-bazylikovoiu-salsoiu',
    titleUk: 'Палтус із томатно-базиліковою сальсою',
    summaryUk:
      'Оригінальний запечений палтус Mayo Clinic зі свіжими помідорами, базиліком, орегано й часником.',
    category: 'main',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk: '4 порції: по одному філе палтуса 4 oz.',
    prepMinutes: 0,
    cookMinutes: 15,
    timeNotesUk: 'Запікати приблизно 10–15 хвилин.',
    temperatureC: 176.666666667,
    ingredients: [
      ingredient(
        'tomato-fresh',
        'Нарізані кубиками помідори',
        2,
        'piece',
        'vegetables',
        {
          state: 'raw',
          noteUk:
            'Source також описує це як about 1 1/2 cups; cup equivalent не є другою quantity.',
        },
      ),
      ingredient(
        'basil-fresh',
        'Подрібнений свіжий базилік',
        2,
        'tbsp',
        'herbs',
        { state: 'raw' },
      ),
      ingredient(
        'oregano-fresh',
        'Подрібнений свіжий орегано',
        1,
        'tsp',
        'herbs',
        { state: 'raw' },
      ),
      ingredient(
        'garlic-clove',
        'Подрібнений часник',
        1,
        'tbsp',
        'vegetables',
        {
          state: 'raw',
          noteUk:
            'Збережено source-authored tablespoon без перетворення на кількість зубчиків.',
        },
      ),
      ingredient('olive-oil', 'Оливкова олія extra-virgin', 2, 'tsp', 'oils'),
      ingredient(
        'halibut-fillet',
        'Філе палтуса (4 × 4 oz)',
        453.59232,
        'g',
        'fish',
        {
          state: 'fillet',
          noteUk: '16 oz точно нормалізовано як 453.59232 г.',
        },
      ),
    ],
    stepsUk: [
      'Розігріти духовку до 350°F (приблизно 177°C). Легко покрити форму 9 × 13 inch cooking spray; кількість spray джерелом не визначена.',
      'У невеликій мисці змішати нарізані помідори, базилік, орегано й часник. Додати оливкову олію та добре перемішати.',
      'Розкласти філе палтуса у формі й викласти зверху томатно-трав’яну суміш.',
      'Запікати приблизно 10–15 хвилин, доки риба стане непрозорою по всій товщині при перевірці кінчиком ножа.',
      'Перекласти на окремі тарілки й подати одразу.',
    ],
    technologyNotesUk: [
      'Cooking spray є невиміряним process material і не входить до shopping.',
      'Описовий equivalent 1 1/2 cups tomatoes не дублює source quantity 2 pieces.',
      'Вода або process water у source card відсутні.',
    ],
    warningsUk: [
      'Source-authored endpoint: риба непрозора по всій товщині при перевірці кінчиком ножа.',
      'Оригінальний topping містить помідори, часник і ароматні трави.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Помідори, часник і орегано кислотні та ароматичні; determinants — acid і allium.',
      ],
      [
        'compatible',
        'Нежирна запечена риба, 2 tsp олії на 4 порції й відсутність frying; determinant — low fat.',
      ],
      [
        'individual_tolerance',
        'Риба м’яка, але tomato seeds, часник і herbs не є strict purée; determinant — toppings.',
      ],
      [
        'compatible',
        'Нежирний білок, мінімум олії та помірна порція; determinant — low energy.',
      ],
      [
        'compatible',
        'Немає концентрованого крохмалю або цукру; determinants — fish і vegetables.',
      ],
      [
        'compatible',
        'Доданої солі немає, fat мінімальний; determinant — low sodium.',
      ],
      [
        'not_compatible',
        'Томатна кислота, часник і орегано можуть стимулювати; determinants — acid і aromatics.',
      ],
      [
        'not_compatible',
        'Tomato seeds/skin і часник під час flare не є нейтральними; determinants — residue і allium.',
      ],
      [
        'individual_tolerance',
        'Нежирна риба доречна, але salsa лише за переносимістю; determinants — tomato і garlic.',
      ],
    ]),
    allergens: ['риба'],
    lactoseStatus: 'lactose_free',
    sourceIds: ['mayo-halibut-tomato-basil-salsa'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-broiled-white-sea-bass-mayo',
    slug: 'bilyi-morskyi-okun-pid-hrylem',
    titleUk: 'Білий морський окунь під грилем',
    summaryUk:
      'Оригінальне філе білого морського окуня Mayo Clinic з лимонним соком, часником і безсольовою сумішшю трав.',
    category: 'main',
    baseServings: 2,
    yieldAmount: 2,
    yieldUnit: 'piece',
    yieldDescriptionUk: '2 порції: по одному філе 4 oz.',
    prepMinutes: 0,
    cookMinutes: 10,
    timeNotesUk:
      'Готувати під грилем приблизно 8–10 хвилин, розмістивши решітку за 4 inch від джерела тепла.',
    ingredients: [
      ingredient(
        'white-sea-bass-fillet',
        'Філе білого морського окуня (2 × 4 oz)',
        226.79616,
        'g',
        'fish',
        {
          state: 'fillet',
          noteUk: '8 oz точно нормалізовано як 226.79616 г.',
        },
      ),
      ingredient('lemon-juice', 'Лимонний сік', 1, 'tbsp', 'fruits'),
      ingredient('garlic-clove', 'Подрібнений часник', 1, 'tsp', 'vegetables', {
        state: 'raw',
        noteUk:
          'Збережено source-authored teaspoon без перетворення на кількість зубчиків.',
      }),
      ingredient(
        'salt-free-herb-seasoning-blend',
        'Безсольова суміш трав',
        0.25,
        'tsp',
        'spices',
        { state: 'dry' },
      ),
    ],
    stepsUk: [
      'Увімкнути верхній гриль духовки та встановити решітку приблизно за 4 inch від джерела тепла.',
      'Легко покрити форму cooking spray і покласти в неї філе; кількість spray джерелом не визначена.',
      'Розподілити по філе лимонний сік, подрібнений часник, безсольову суміш трав і мелений чорний перець to taste.',
      'Готувати під грилем приблизно 8–10 хвилин, доки риба стане непрозорою по всій товщині при перевірці кінчиком ножа.',
      'Подати одразу.',
    ],
    technologyNotesUk: [
      'Cooking spray і ground black pepper to taste є невиміряними технологічними компонентами та не входять до shopping.',
      'Використано source-authored broiler branch; альтернативні види риби з serving tip не імпортовано.',
      'Вода або process water у source card відсутні.',
    ],
    warningsUk: [
      'Source-authored endpoint: риба непрозора по всій товщині при перевірці кінчиком ножа.',
      'Лимон, часник і herb blend можуть бути неприйнятними для окремих профілів.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'Нежирна м’яка риба, але broiling, часник і herb blend індивідуальні; determinants — dry heat і aromatics.',
      ],
      [
        'compatible',
        'Нежирна риба, немає виміряного fat, короткий broil; determinant — low fat.',
      ],
      [
        'individual_tolerance',
        'Текстура м’яка, але часник і herb blend не є strict neutral; determinant — seasoning.',
      ],
      [
        'compatible',
        'Порція 4 oz нежирної риби без energy-dense sauce; determinant — lean protein.',
      ],
      ['compatible', 'Практично немає вуглеводів; determinant — fish.'],
      [
        'compatible',
        'Безсольова суміш і відсутність доданої солі та жиру; determinant — sodium.',
      ],
      [
        'individual_tolerance',
        'Лимон, часник і herbs можуть подразнювати; determinants — acid і allium.',
      ],
      [
        'not_compatible',
        'Часник, лимон і dry broil під час flare не є нейтральними; determinants — aromatics і method.',
      ],
      [
        'individual_tolerance',
        'Риба можлива лише за переносимістю лимона й часнику; determinant — seasoning.',
      ],
    ]),
    allergens: ['риба'],
    lactoseStatus: 'lactose_free',
    sourceIds: ['mayo-broiled-white-sea-bass'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-roasted-cornish-hen-mayo',
    slug: 'zapechena-kornishska-kurka',
    titleUk: 'Запечена корнішська курка',
    summaryUk:
      'Оригінальна корнішська курка Mayo Clinic, запечена з апельсином, часником, чебрецем і розмарином.',
    category: 'main',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk: '4 порції, приблизно по 4 oz готового м’яса.',
    prepMinutes: 0,
    cookMinutes: 45,
    timeNotesUk:
      'Запікати 30–45 хвилин до 160°F, потім дати відпочити під фольгою 10–15 хвилин до 165°F.',
    temperatureC: 190.555555556,
    ingredients: [
      ingredient(
        'cornish-hen-whole',
        'Ціла корнішська курка (2 lb)',
        907.18464,
        'g',
        'poultry',
        {
          state: 'whole',
          noteUk:
            '2 lb точно нормалізовано як 907.18464 г за затвердженим у Batch 08 коефіцієнтом 453.59232 г/lb.',
        },
      ),
      ingredient('orange-fresh', 'Апельсин', 1, 'piece', 'fruits', {
        state: 'whole',
        noteUk: 'Розрізати на четвертинки.',
      }),
      ingredient('garlic-clove', 'Зубчики часнику', 2, 'piece', 'vegetables', {
        state: 'raw',
      }),
      ingredient(
        'thyme-fresh',
        'Подрібнений свіжий чебрець',
        1,
        'tsp',
        'herbs',
        { state: 'raw' },
      ),
      ingredient(
        'rosemary-fresh',
        'Подрібнений свіжий розмарин',
        1,
        'tsp',
        'herbs',
        { state: 'raw' },
      ),
      ingredient('kosher-salt', 'Кошерна сіль', 0.75, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient(
        'black-pepper-ground',
        'Мелений чорний перець',
        0.25,
        'tsp',
        'spices',
        { state: 'dry' },
      ),
    ],
    stepsUk: [
      'Розігріти духовку до 375°F (приблизно 191°C).',
      'Покласти четвертинки апельсина та зубчики часнику в порожнину курки.',
      'Змішати чебрець, розмарин, кошерну сіль і чорний перець та рівномірно натерти сумішшю курку.',
      'Покласти курку грудкою догори у форму й запікати 30–45 хвилин, доки термометр у найтовстішій частині стегна покаже 160°F (приблизно 71°C).',
      'Накрити фольгою й залишити на 10–15 хвилин; температура має піднятися щонайменше до 165°F (приблизно 74°C).',
      'Зняти та викинути шкіру, розділити курку на четвертини й подати.',
    ],
    technologyNotesUk: [
      'Production використовує затверджене в research точне перетворення 2 lb = 907.18464 г без зміни source quantity.',
      'Апельсин і часник є виміряними складниками для порожнини птиці та входять до shopping.',
      'Збережено обидва source-authored safety endpoints: 160°F перед відпочинком і щонайменше 165°F після нього.',
    ],
    warningsUk: [
      'Безпечний кінцевий endpoint після відпочинку — щонайменше 165°F (приблизно 74°C).',
      'Перед подачею шкіру потрібно зняти; апельсин, часник, перець і трави можуть підходити не всім профілям.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Часник, перець і цитрусове запікання не відповідають щадному напряму; determinants — garlic, pepper і citrus roast.',
      ],
      [
        'individual_tolerance',
        'Шкіру знімають, але whole-bird roast і сіль потребують індивідуальної оцінки; determinants — roast і sodium.',
      ],
      [
        'not_compatible',
        'Ціла запечена птиця й aromatics не мають суворо щадної текстури №5п; determinants — texture і seasoning.',
      ],
      [
        'individual_tolerance',
        'Порція м’яса без шкіри відносно нежирна, але птиця готується зі шкірою; determinant — skin-on cooking.',
      ],
      [
        'compatible',
        'Рецепт не містить концентрованого крохмалю або цукру; determinants — poultry і measured orange.',
      ],
      [
        'not_compatible',
        '3/4 tsp солі для невеликої птиці не підтримує low-sodium profile; determinant — added salt.',
      ],
      [
        'not_compatible',
        'Часник, цитрус і перець можуть стимулювати; determinants — aromatics, acid і pepper.',
      ],
      [
        'not_compatible',
        'Aromatics і roast texture під час flare не є нейтральними; determinants — garlic, citrus і method.',
      ],
      [
        'individual_tolerance',
        'У ремісії м’ясо без шкіри можливе лише за переносимістю citrus і garlic; determinants — acid і allium.',
      ],
    ]),
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['mayo-roasted-cornish-hen'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-thyme-roasted-beets-mayo',
    slug: 'zapekanyi-buriak-z-chebretsem',
    titleUk: 'Запечений буряк із чебрецем',
    summaryUk:
      'Оригінальний гарнір Mayo Clinic із золотистого або червоного буряка, оливкової олії та свіжого чебрецю.',
    category: 'side',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk: '4 порції, приблизно по 1/2 cup.',
    prepMinutes: 0,
    cookMinutes: 50,
    timeNotesUk:
      'Запікати загорнуті буряки 40 хвилин до м’якості, а після очищення та приправлення — ще 5–10 хвилин.',
    temperatureC: 204.444444444,
    ingredients: [
      ingredient(
        'beet-medium',
        'Середні золотисті або червоні буряки',
        2,
        'piece',
        'vegetables',
        {
          state: 'whole',
          noteUk:
            'Збережено source-authored взаємозамінну branch: golden or red.',
        },
      ),
      ingredient('olive-oil', 'Оливкова олія', 1, 'tbsp', 'oils'),
      ingredient(
        'thyme-fresh',
        'Подрібнений свіжий чебрець',
        1,
        'tsp',
        'herbs',
        { state: 'raw' },
      ),
      ingredient('salt', 'Сіль', 0.25, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient(
        'black-pepper-ground',
        'Мелений чорний перець',
        0.25,
        'tsp',
        'spices',
        { state: 'dry' },
      ),
    ],
    stepsUk: [
      'Розігріти духовку до 400°F (приблизно 204°C).',
      'Зрізати стебла й листя буряків, залишивши приблизно 1 inch стебла; кожен буряк окремо загорнути у фольгу.',
      'Запікати приблизно 40 хвилин або доки буряки стануть м’якими; вийняти з духовки, охолодити й очистити.',
      'Нарізати буряки шматочками, змішати з оливковою олією, чебрецем, сіллю та чорним перцем.',
      'Повернути у форму й запікати ще 5–10 хвилин, доки буряк повністю прогріється.',
    ],
    technologyNotesUk: [
      'Source дозволяє golden або red beets без переваги одного варіанта; production не підмінює цю branch.',
      'Вода та інші process materials у source card відсутні.',
    ],
    warningsUk: [
      'Буряк подається шматочками з перцем і чебрецем, тому текстура та приправи підходять не всім профілям.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Перець і запечені шматочки не є м’яким протертим варіантом; determinants — pepper і roast chunks.',
      ],
      [
        'compatible',
        'Помірна кількість олії та ніжний запечений овоч відповідають low-fat determinant.',
      ],
      [
        'individual_tolerance',
        'Буряк ніжний, але волокнисті шматочки й перець індивідуальні; determinants — fiber, chunks і pepper.',
      ],
      [
        'compatible',
        'Овочевий гарнір містить лише 1 tbsp олії на 4 порції; determinant — modest oil.',
      ],
      [
        'compatible',
        'Немає концентрованого вуглеводу або доданого цукру; determinant — whole vegetable.',
      ],
      [
        'individual_tolerance',
        'Є додана сіль, хоча решта складу проста; determinant — sodium.',
      ],
      [
        'individual_tolerance',
        'Чебрець і перець можуть стимулювати; determinants — herbs і pepper.',
      ],
      [
        'not_compatible',
        'Клітковина й шматочки буряка під час flare не є нейтральними; determinants — fiber і texture.',
      ],
      [
        'individual_tolerance',
        'У ремісії буряк можливий лише за особистою переносимістю; determinant — beet fiber.',
      ],
    ]),
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['mayo-thyme-roasted-beets'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-orange-slices-citrus-syrup-mayo',
    slug: 'apelsynovi-skibochky-z-tsytrusovym-syropom',
    titleUk: 'Апельсинові скибочки з цитрусовим сиропом',
    summaryUk:
      'Оригінальний десерт Mayo Clinic зі свіжих апельсинів, апельсинового соку, темного меду та м’яти.',
    category: 'dessert',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk:
      '4 порції: приблизно по одному нарізаному апельсину із сиропом.',
    prepMinutes: 0,
    cookMinutes: 10,
    timeNotesUk:
      'Сироп simmer приблизно 5 хвилин, потім вариться з цедрою ще 3–5 хвилин; десерт можна охолоджувати до 3 годин.',
    ingredients: [
      ingredient('orange-fresh', 'Апельсини', 4, 'piece', 'fruits', {
        state: 'whole',
        noteUk:
          'Цедру зняти з одного з цих чотирьох апельсинів; це не додаткова закупівельна кількість.',
      }),
      ingredient(
        'orange-juice',
        'Свіжий апельсиновий сік',
        354.882,
        'ml',
        'fruits',
        {
          noteUk: '1 1/2 US cups точно нормалізовано як 354.882 мл.',
        },
      ),
      ingredient('honey-dark', 'Темний мед', 2, 'tbsp', 'other'),
      ingredient('orange-liqueur', 'Апельсиновий лікер', 2, 'tbsp', 'other', {
        optional: true,
        noteUk: 'Source-authored optional ingredient; по 1 1/2 tsp на порцію.',
      }),
      ingredient('mint-fresh', 'Гілочки свіжої м’яти', 4, 'piece', 'herbs', {
        state: 'raw',
        noteUk: 'По одній гілочці для garnish кожної порції.',
      }),
    ],
    stepsUk: [
      'Зняти цедру з одного апельсина тонкими смужками. Зрізати верх і низ кожного апельсина, видалити шкірку та білу частину, нарізати плоди тонкими кружальцями й розкласти на 4 тарілки.',
      'Покласти смужки цедри в невелику каструлю, залити водою, довести до кипіння й кип’ятити 1 хвилину; відцідити та занурити цедру в холодну воду.',
      'В іншій каструлі з’єднати апельсиновий сік і темний мед, довести до кипіння, зменшити вогонь і simmer приблизно 5 хвилин.',
      'Відцідити цедру, додати її до сиропу й варити ще 3–5 хвилин, доки цедра стане прозорою. Зняти з вогню та охолодити.',
      'Полити апельсинові скибочки сиропом і охолоджувати до 3 годин.',
      'За бажанням додати до кожної порції по 1 1/2 tsp апельсинового лікеру; прикрасити гілочкою м’яти.',
    ],
    technologyNotesUk: [
      'Вода для короткого варіння й холодного занурення цедри є невиміряним process material і не входить до shopping.',
      'Цедра походить з одного з чотирьох виміряних апельсинів і не створює окремої shopping position.',
      'Optional orange liqueur збережено як 2 tbsp total та виключено з shopping за замовчуванням.',
    ],
    warningsUk: [
      'Цитрусова кислота, цедра й концентрований медово-соковий сироп можуть підходити не всім профілям.',
      'Апельсиновий лікер необов’язковий і містить алкоголь.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Цитрусова кислота, цедра й сироп не відповідають щадному напряму; determinants — citrus acid, zest і syrup.',
      ],
      [
        'individual_tolerance',
        'Десерт без жиру, але концентровані citrus і honey індивідуальні; determinants — juice і honey.',
      ],
      [
        'not_compatible',
        'Кислота, сироп та цілі скибочки фруктів не відповідають №5п; determinants — acid, syrup і intact fruit.',
      ],
      [
        'not_compatible',
        'Медово-соковий сироп є energy-dense; determinants — honey і concentrated juice.',
      ],
      [
        'not_compatible',
        'Сік із медом створюють концентроване цукрове навантаження; determinants — juice і honey.',
      ],
      [
        'compatible',
        'Натрій і жир практично відсутні, якщо optional liqueur не додавати; determinants — no salt і no fat.',
      ],
      [
        'not_compatible',
        'Цитрус і цедра можуть виражено стимулювати; determinants — acid і zest.',
      ],
      [
        'not_compatible',
        'Кислота й концентрований сік під час flare не є нейтральними; determinants — citrus і syrup.',
      ],
      [
        'individual_tolerance',
        'У ремісії очищений цитрус усе одно залежить від особистої переносимості; determinant — citrus acid.',
      ],
    ]),
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['mayo-orange-slices-citrus-syrup'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-blueberry-banana-smoothie-nhs',
    slug: 'chornychnyi-smuzi-z-bananom',
    titleUk: 'Чорничний смузі з бананом',
    summaryUk:
      'Оригінальний смузі NHS зі свіжою або замороженою чорницею, малими стиглими бананами та напівзнежиреним молоком.',
    category: 'drink',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk: '4 склянки смузі.',
    prepMinutes: 5,
    cookMinutes: 0,
    timeNotesUk: 'Збити кілька секунд і подати одразу.',
    ingredients: [
      ingredient(
        'blueberry-fresh-or-frozen',
        'Свіжа або заморожена чорниця',
        75,
        'g',
        'fruits',
        {
          state: 'unspecified',
          noteUk:
            'Збережено source-authored branch: fresh or frozen blueberries.',
        },
      ),
      ingredient(
        'banana-small-ripe',
        'Малі стиглі банани',
        2,
        'piece',
        'fruits',
        { state: 'whole' },
      ),
      ingredient('milk-low-fat', 'Напівзнежирене молоко', 400, 'ml', 'dairy'),
      ingredient(
        'vanilla-extract',
        'Ванільний екстракт',
        0.5,
        'tsp',
        'spices',
        {
          optional: true,
          noteUk:
            'Картка вимірює 0.5 tsp, а information note прямо дозволяє не додавати vanilla extract.',
        },
      ),
    ],
    stepsUk: [
      'Покласти чорницю в блендер і нарізати туди банани.',
      'Додати молоко та, за бажанням, ванільний екстракт. Збивати кілька секунд до однорідності, розлити у 4 склянки й подати одразу.',
    ],
    technologyNotesUk: [
      'Fresh-or-frozen branch чорниці збережено без вибору одного стану та без зміни 75 г.',
      'Vanilla extract має source-authored 0.5 tsp, але є optional за прямою information note й за замовчуванням не входить до shopping.',
      'Process water, garnish, температура й safety endpoint для цього холодного напою не застосовні.',
    ],
    warningsUk: [
      'Сирі ягоди, молочний продукт і ваніль можуть підходити не всім профілям; compatibility не є персональною рекомендацією.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'Напій blended, але raw berries і milk залежать від переносимості; determinants — berry seeds і dairy.',
      ],
      [
        'compatible',
        'Low-fat blended fruit/dairy відповідає профілю без доданого жиру; determinants — semi-skimmed milk і smooth texture.',
      ],
      [
        'individual_tolerance',
        'Текстура smooth, але raw berry seeds і dairy індивідуальні; determinants — seeds і lactose.',
      ],
      [
        'compatible',
        '102 kcal на порцію і відсутність доданого цукру підтримують помірну energy density.',
      ],
      [
        'individual_tolerance',
        '15 г source sugars на порцію потребують контролю порції; determinant — fruit sugars.',
      ],
      [
        'compatible',
        '0.1 г salt і помірний жир на порцію підтримують low-sodium determinant.',
      ],
      [
        'individual_tolerance',
        'Vanilla і raw berries можуть стимулювати; determinants — aroma і berry acidity.',
      ],
      [
        'not_compatible',
        'Berry skins/seeds і dairy під час flare не є нейтральними; determinants — insoluble fiber і lactose.',
      ],
      [
        'individual_tolerance',
        'У ремісії smooth drink можливий лише за переносимістю berries і dairy.',
      ],
    ]),
    allergens: ['молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['nhs-blueberry-banana-smoothie'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-pizza-crumpets-nhs',
    slug: 'krampety-z-tomatamy-i-syrom',
    titleUk: 'Крампети з томатами та сиром',
    summaryUk:
      'Оригінальна швидка закуска NHS із крампетів, томатного пюре, свіжих помідорів, сушених трав і сиру.',
    category: 'snack',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk: '4 крампети, по одному на порцію.',
    prepMinutes: 5,
    cookMinutes: 5,
    timeNotesUk:
      'Підсмажити нижній бік приблизно 2 хвилини, начинений бік — 2 хвилини, потім сир — ще приблизно 1 хвилину.',
    ingredients: [
      ingredient('crumpet', 'Крампети', 4, 'piece', 'bakery'),
      ingredient('tomato-puree', 'Томатне пюре', 4, 'tbsp', 'vegetables'),
      ingredient('tomato-fresh', 'Свіжі помідори', 4, 'piece', 'vegetables', {
        state: 'raw',
      }),
      ingredient('mixed-herbs-dried', 'Суміш сушених трав', 2, 'tsp', 'herbs', {
        state: 'dry',
      }),
      ingredient(
        'hard-cheese-reduced-fat',
        'Твердий сир зі зниженим вмістом жиру',
        40,
        'g',
        'dairy',
      ),
      ingredient(
        'black-pepper-ground',
        'Мелений чорний перець',
        1,
        'pinch',
        'spices',
        {
          state: 'dry',
          noteUk:
            'Ingredient list задає 1 pinch; method формулює seasoning як to taste без додаткової кількості.',
        },
      ),
    ],
    stepsUk: [
      'Розігріти гриль. Підсмажити нижній бік крампетів до хрусткості приблизно 2 хвилини.',
      'Вийняти, перевернути й намастити кожен крампет 1 tablespoon томатного пюре. Розкласти зверху нарізані помідори та готувати під грилем 2 хвилини.',
      'Рівномірно посипати травами, сиром і виміряною щіпкою перцю. Готувати під грилем ще приблизно 1 хвилину, доки сир розплавиться й почне пузиритися. Подати одразу.',
    ],
    technologyNotesUk: [
      'Information notes про wholemeal pitta, ham, chicken або додаткові овочі є substitutions/add-ons і не входять до base recipe.',
      'Збережено source-authored grill stages і visual endpoint melted and bubbling.',
      'Process water і cooking spray відсутні.',
    ],
    warningsUk: [
      'Крампети, томати, сушені трави та сир можуть не відповідати щадним профілям; source повідомляє 1.2 г salt на порцію.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Toasted crumpet, tomato acid і grill не відповідають щадній основі; determinants — crust, acid і method.',
      ],
      [
        'individual_tolerance',
        'Low-fat cheese, tomato і grilled bread потребують індивідуальної оцінки.',
      ],
      [
        'not_compatible',
        'Toasted coarse bread і tomato не відповідають №5п; determinants — texture і acid.',
      ],
      [
        'compatible',
        '138 kcal і 2.8 г fat на порцію підтримують помірну energy density.',
      ],
      [
        'individual_tolerance',
        'Crumpet starch потребує контролю порції; determinant — refined bread.',
      ],
      [
        'not_compatible',
        'Source reports 1.2 г salt на порцію, що не підтримує low-sodium profile.',
      ],
      [
        'not_compatible',
        'Tomato, herbs і grill можуть стимулювати; determinants — acid, herbs і crust.',
      ],
      [
        'not_compatible',
        'Bread crust, tomato і herbs під час flare не є нейтральними.',
      ],
      [
        'individual_tolerance',
        'У ремісії bread і tomato можливі лише за особистою переносимістю.',
      ],
    ]),
    allergens: ['глютен', 'молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['nhs-pizza-crumpets'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-warm-bananas-yoghurt-nhs',
    slug: 'tepli-banany-z-yohurtom',
    titleUk: 'Теплі банани з йогуртом',
    summaryUk:
      'Оригінальний десерт NHS зі стиглих бананів, апельсинової цедри й соку та натурального грецького йогурту.',
    category: 'dessert',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk: '4 порції, по одному банану з йогуртом.',
    prepMinutes: 5,
    cookMinutes: 3,
    timeNotesUk:
      'Банани смажити 2 хвилини, після додавання апельсинового соку — ще 30–40 секунд.',
    ingredients: [
      ingredient(
        'spread-lower-fat',
        'Спред зі зниженим вмістом жиру',
        20,
        'g',
        'oils',
      ),
      ingredient('banana-ripe', 'Стиглі банани', 4, 'piece', 'fruits', {
        state: 'peeled',
      }),
      ingredient(
        'orange-fresh',
        'Апельсин для цедри та соку',
        1,
        'piece',
        'fruits',
        {
          state: 'whole',
          noteUk:
            'Zest і juice походять з одного виміряного апельсина та не створюють окремих shopping positions.',
        },
      ),
      ingredient(
        'greek-yoghurt-low-fat-natural',
        'Натуральний грецький йогурт зі зниженим вмістом жиру',
        4,
        'tbsp',
        'dairy',
      ),
    ],
    stepsUk: [
      'Розігріти антипригарну пательню на середньо-низькому вогні та додати спред зі зниженим вмістом жиру.',
      'Додати нарізані навскіс банани й обережно смажити 2 хвилини. Додати апельсиновий сік і готувати ще 30–40 секунд. Посипати натертою апельсиновою цедрою, не допускаючи надмірного розм’якшення бананів.',
      'Розділити на 4 миски та додати до кожної порції 1 tablespoon натурального грецького йогурту.',
    ],
    technologyNotesUk: [
      'Source-authored zest and juice of 1 orange представлені одним цілим апельсином без вигадування об’єму соку або маси цедри.',
      'Process water, garnish і окремий safety endpoint не застосовні.',
    ],
    warningsUk: [
      'Смаження, стиглі фрукти, цитрус і молочний topping можуть підходити не всім профілям.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'Soft banana, але frying і citrus залежать від переносимості; determinants — method і acid.',
      ],
      [
        'individual_tolerance',
        'Fruit soft, але spread і orange залишаються індивідуальними.',
      ],
      ['not_compatible', 'Frying, citrus і intact chunks не відповідають №5п.'],
      [
        'individual_tolerance',
        '172 kcal із concentrated ripe fruit потребують контролю порції.',
      ],
      [
        'not_compatible',
        '24 г sugars на порцію створюють пряме цукрове навантаження.',
      ],
      [
        'compatible',
        '0.1 г salt і помірна порція підтримують low-sodium determinant.',
      ],
      ['not_compatible', 'Orange zest/juice і frying можуть стимулювати.'],
      [
        'not_compatible',
        'Citrus і fried fruit під час flare не є нейтральними.',
      ],
      [
        'individual_tolerance',
        'У ремісії soft banana можливий лише за переносимістю citrus і dairy.',
      ],
    ]),
    allergens: ['молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['nhs-warm-bananas-yoghurt'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-carrot-courgette-muffins-nhs',
    slug: 'morkviano-kabachkovi-mafiny',
    titleUk: 'Морквяно-кабачкові мафіни',
    summaryUk:
      'Оригінальні солоні мафіни NHS із морквою, кабачком, цільнозерновим самопідіймальним борошном і вівсяними пластівцями.',
    category: 'bakery',
    baseServings: 8,
    yieldAmount: 8,
    yieldUnit: 'piece',
    yieldDescriptionUk: '8 мафінів, по одному на порцію.',
    prepMinutes: 15,
    cookMinutes: 30,
    timeNotesUk:
      'Картка вказує cook 30 хвилин; method задає bake 25–30 хвилин, потім охолодження на решітці.',
    temperatureC: 180,
    ingredients: [
      ingredient(
        'spread-lower-fat',
        'Спред зі зниженим вмістом жиру',
        125,
        'g',
        'oils',
        { noteUk: 'Розтопити й трохи охолодити.' },
      ),
      ingredient('milk-fat-free', 'Знежирене молоко', 2, 'tbsp', 'dairy'),
      ingredient('egg', 'Великі курячі яйця', 2, 'piece', 'eggs', {
        state: 'raw',
        noteUk: 'Збити перед змішуванням.',
      }),
      ingredient('carrot', 'Терта морква', 100, 'g', 'vegetables', {
        state: 'raw',
      }),
      ingredient('zucchini', 'Тертий кабачок', 100, 'g', 'vegetables', {
        state: 'raw',
      }),
      ingredient(
        'wholemeal-self-raising-flour',
        'Цільнозернове самопідіймальне борошно',
        100,
        'g',
        'grains',
        { state: 'dry' },
      ),
      ingredient('baking-powder', 'Розпушувач', 1, 'tsp', 'other', {
        state: 'dry',
      }),
      ingredient('mixed-herbs-dried', 'Суміш сушених трав', 1, 'tsp', 'herbs', {
        state: 'dry',
      }),
      ingredient('oats', 'Вівсяні пластівці', 75, 'g', 'grains', {
        state: 'dry',
      }),
    ],
    stepsUk: [
      'Розігріти духовку до 180°C (160°C із вентилятором, gas mark 4). Вистелити 8 комірок форми паперовими формочками або квадратами паперу для випічки.',
      'Змішати розтоплений і трохи охолоджений спред, молоко та збиті яйця. Додати терті моркву й кабачок.',
      'В окремій великій мисці змішати цільнозернове самопідіймальне борошно, розпушувач, сушені трави та вівсяні пластівці.',
      'Обережно вмішати вологу суміш у суху, не перемішуючи надмірно. Розподілити у 8 формочок і випікати 25–30 хвилин, доки мафіни стануть пружними й золотистими. Охолодити на решітці.',
    ],
    technologyNotesUk: [
      'Source-authored oven variants 180°C conventional / 160°C fan збережені; temperatureC використовує основну 180°C.',
      'Food-safety endpoint для egg-containing baked matrix є source visual endpoint firm and golden; numeric core temperature не додано.',
      'Source дозволяє заморожувати охолоджені мафіни у пакеті або контейнері до 3 місяців.',
      'Process water, optional ingredients і garnish відсутні.',
    ],
    warningsUk: [
      'Цільнозернове борошно, oats, herbs і baked crust можуть підходити не всім профілям.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Wholemeal flour, oats, herbs і crust не відповідають щадній текстурі.',
      ],
      [
        'individual_tolerance',
        'Baked vegetable snack, але spread і oats потребують індивідуальної оцінки.',
      ],
      [
        'not_compatible',
        'Coarse whole grain і baked crust не відповідають №5п.',
      ],
      [
        'individual_tolerance',
        '200 kcal і 12 г fat на мафін потребують контролю порції.',
      ],
      [
        'individual_tolerance',
        'Whole grains мають структуру, але starch portion залишається determinant.',
      ],
      [
        'individual_tolerance',
        'Source reports 0.6 г salt на порцію; determinant — sodium.',
      ],
      [
        'not_compatible',
        'Mixed herbs і baked coarse texture можуть стимулювати.',
      ],
      [
        'not_compatible',
        'Whole grains, vegetable fiber і crust під час flare не є нейтральними.',
      ],
      [
        'individual_tolerance',
        'У ремісії grain/vegetable muffin можливий лише за особистою переносимістю.',
      ],
    ]),
    allergens: ['глютен', 'молоко', 'яйця'],
    lactoseStatus: 'contains',
    sourceIds: ['nhs-carrot-courgette-muffins'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-three-bears-breakfast-nhs',
    slug: 'vivsiana-kasha-try-vedmedi',
    titleUk: 'Вівсяна каша «Три ведмеді»',
    summaryUk:
      'Оригінальна каша NHS із вівсяних пластівців на нежирному молоці з натуральним йогуртом, яблуком і малиною.',
    category: 'breakfast',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk: '4 порції каші.',
    prepMinutes: 5,
    cookMinutes: 8,
    timeNotesUk:
      'Кашу нагрівають до загущення, потім готують на слабкому вогні ще 3–4 хвилини.',
    ingredients: [
      ingredient(
        'oats',
        'Вівсяні пластівці з високим вмістом клітковини',
        200,
        'g',
        'grains',
        { state: 'dry' },
      ),
      ingredient('milk-low-fat', 'Молоко жирністю 1%', 1000, 'ml', 'dairy', {
        noteUk: 'Точна конверсія source-authored 1 litre.',
      }),
      ingredient('water', 'Холодна вода', 80, 'ml', 'other'),
      ingredient(
        'yoghurt-low-fat-natural',
        'Натуральний йогурт зі зниженим вмістом жиру',
        4,
        'tbsp',
        'dairy',
      ),
      ingredient('apple', 'Яблуко', 1, 'piece', 'fruits', {
        state: 'raw',
        noteUk: 'Видалити серцевину й тонко нарізати.',
      }),
      ingredient('raspberry', 'Малина', 40, 'g', 'fruits', {
        noteUk:
          'Джерело використовує розморожену малину, але дозволяє свіжу в тій самій кількості.',
      }),
    ],
    stepsUk: [
      'З’єднати в каструлі вівсяні пластівці, молоко й холодну воду. Нагрівати, постійно помішуючи, доки каша загусне.',
      'Зменшити вогонь і продовжувати готувати 3–4 хвилини, не припиняючи помішувати.',
      'Розподілити кашу між чотирма мисками, додати йогурт, тонко нарізане яблуко й малину та подати одразу.',
    ],
    technologyNotesUk: [
      'Виміряні 80 мл води є складовою source-original формули та лишаються структурованим інгредієнтом.',
      'Source information про water/alternative milk і mango/pineapple/canned fruit є substitutions, а не складом base recipe.',
      'Endpoint: каша загусла після нагрівання і 3–4 хвилин на слабкому вогні; подати одразу.',
    ],
    warningsUk: [
      'Яблучна шкірка, малинове насіння, овес і молочні продукти можуть підходити не всім профілям.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'М’яка каша, але яблучна шкірка, ягоди й молочні продукти залежать від переносимості.',
      ],
      [
        'compatible',
        'Варена крупа, нежирні молочні продукти та відсутність смаження відповідають ключовим determinants.',
      ],
      [
        'individual_tolerance',
        'Основа м’яка, але насіння малини, яблуко й молочні продукти індивідуальні.',
      ],
      [
        'individual_tolerance',
        '344 ккал і фруктові цукри потребують урахування порції.',
      ],
      [
        'individual_tolerance',
        '48 г вуглеводів на порцію потребують індивідуального контролю.',
      ],
      [
        'compatible',
        '0,3 г солі й помірна жирність на порцію підтримують low-sodium determinant.',
      ],
      [
        'individual_tolerance',
        'Сирі фрукти можуть стимулювати й залежать від переносимості.',
      ],
      [
        'not_compatible',
        'Насіння малини, яблучна шкірка й молочні продукти не відповідають суворій flare-основі.',
      ],
      [
        'individual_tolerance',
        'Овес, фрукти й молочні продукти в ремісії залежать від переносимості.',
      ],
    ]),
    allergens: ['глютен', 'молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['nhs-three-bears-breakfast'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-easy-overnight-oats-nhs',
    slug: 'prosta-vivsianka-na-nich',
    titleUk: 'Проста вівсянка на ніч',
    summaryUk:
      'Оригінальний no-cook сніданок NHS із вівсяних пластівців, сухофруктів, яблучного соку, йогурту та ягід.',
    category: 'breakfast',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk: '4 порції вівсянки.',
    prepMinutes: 10,
    cookMinutes: 0,
    timeNotesUk: 'Суміш потрібно накрити й охолоджувати протягом ночі.',
    ingredients: [
      ingredient(
        'oats',
        'Вівсяні пластівці з високим вмістом клітковини',
        150,
        'g',
        'grains',
        { state: 'dry' },
      ),
      ingredient('cranberries-dried', 'Сушена журавлина', 25, 'g', 'fruits', {
        state: 'dry',
      }),
      ingredient(
        'apricots-ready-to-eat',
        'Готова до споживання курага',
        50,
        'g',
        'fruits',
        { state: 'dry', noteUk: 'Нарізати перед змішуванням.' },
      ),
      ingredient('sultanas', 'Родзинки султана', 25, 'g', 'fruits', {
        state: 'dry',
      }),
      ingredient(
        'apple-juice-unsweetened',
        'Несолоджений яблучний сік',
        300,
        'ml',
        'fruits',
      ),
      ingredient(
        'yoghurt-low-fat-natural',
        'Натуральний йогурт зі зниженим вмістом жиру',
        8,
        'tbsp',
        'dairy',
      ),
      ingredient(
        'blueberry-fresh-or-frozen',
        'Чорниця свіжа або заморожена',
        100,
        'g',
        'fruits',
        { noteUk: 'Заморожену ягоду розморозити.' },
      ),
      ingredient(
        'raspberry',
        'Малина свіжа або заморожена',
        100,
        'g',
        'fruits',
        { noteUk: 'Заморожену ягоду розморозити.' },
      ),
    ],
    stepsUk: [
      'У великій мисці змішати вівсяні пластівці, сушену журавлину, нарізану курагу й родзинки.',
      'Додати яблучний сік, добре перемішати, накрити та поставити в холодильник на ніч.',
      'Вранці розділити замочену суміш між чотирма мисками. До кожної порції додати 2 tablespoons йогурту та рівномірно розкласти ягоди.',
    ],
    technologyNotesUk: [
      'Source alternatives dried cherries/raisins і banana/apple toppings не входять до base recipe.',
      'Fresh-or-frozen berry branch не змінює виміряних 100 г кожної ягоди.',
      'Endpoint: суміш охолоджувалася протягом ночі; числовий safety endpoint джерелом не наведений.',
    ],
    warningsUk: [
      'Сухофрукти, ягідне насіння, сік і високий вміст клітковини можуть підходити не всім профілям.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Сухофрукти, ягідне насіння й грубі високоволокнисті пластівці не відповідають щадній основі.',
      ],
      [
        'individual_tolerance',
        'Смаження відсутнє, але сухофрукти й високий вміст клітковини індивідуальні.',
      ],
      [
        'not_compatible',
        'Грубі пластівці та значна кількість сушених і свіжих фруктів не відповідають №5п.',
      ],
      [
        'individual_tolerance',
        '294 ккал із цукрами сухофруктів і соку потребують урахування порції.',
      ],
      [
        'not_compatible',
        '58 г вуглеводів і 29 г цукрів на порцію створюють пряме навантаження.',
      ],
      [
        'compatible',
        '0,2 г солі й 4 г жиру на порцію підтримують low-sodium determinant.',
      ],
      ['not_compatible', 'Сухофрукти та сирі ягоди можуть стимулювати.'],
      [
        'not_compatible',
        'Високий вміст клітковини, сухофрукти й ягідне насіння не відповідають flare-основі.',
      ],
      [
        'individual_tolerance',
        'Овес, сухофрукти та ягоди в ремісії залежать від переносимості.',
      ],
    ]),
    allergens: ['глютен', 'молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['nhs-easy-overnight-oats'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-easy-banana-ice-cream-nhs',
    slug: 'proste-bananove-morozyvo',
    titleUk: 'Просте бананове морозиво',
    summaryUk:
      'Оригінальний однокомпонентний десерт NHS із заморожених дуже стиглих бананів, збитих до кремової текстури.',
    category: 'dessert',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk: '4 порції, по одному банану на порцію.',
    prepMinutes: 5,
    cookMinutes: 0,
    timeNotesUk: 'Нарізані банани заморожують щонайменше 2 години або всю ніч.',
    ingredients: [
      ingredient('banana-ripe', 'Дуже стиглі банани', 4, 'piece', 'fruits', {
        state: 'peeled',
        noteUk: 'Нарізати перед заморожуванням.',
      }),
    ],
    stepsUk: [
      'Очистити й нарізати чотири дуже стиглі банани.',
      'Заморожувати шматочки щонайменше 2 години або залишити в морозильнику на ніч.',
      'Перекласти заморожені банани в кухонний комбайн і збити до гладкої кремової текстури. Розкласти по мисках.',
    ],
    technologyNotesUk: [
      'Source suggestion про cinnamon або handful frozen fruit є optional twist і не входить до однокомпонентного base recipe.',
      'Endpoint: гладка кремова текстура після подрібнення; числовий safety endpoint не застосовується.',
    ],
    warningsUk: [
      'Дуже холодний концентрований фруктовий десерт може підходити не всім профілям.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'compatible',
        'Гладкий банановий десерт не містить кислоти, спецій або грубих компонентів.',
      ],
      ['compatible', 'М’який знежирений фруктовий десерт без доданого жиру.'],
      [
        'individual_tolerance',
        'Текстура гладка, але холодний концентрований фрукт залежить від переносимості.',
      ],
      [
        'compatible',
        '65 ккал на порцію без доданого цукру чи жиру підтримують energy determinant.',
      ],
      [
        'individual_tolerance',
        '14 г фруктових цукрів на порцію потребують індивідуального урахування.',
      ],
      [
        'compatible',
        'Слідові кількості солі й жиру підтримують low-sodium determinant.',
      ],
      [
        'individual_tolerance',
        'Дуже холодний солодкий фрукт залежить від переносимості.',
      ],
      [
        'individual_tolerance',
        'Гладкий фрукт без насіння, але холодна концентрована подача індивідуальна.',
      ],
      ['compatible', 'Один м’який фруктовий інгредієнт і гладка текстура.'],
    ]),
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['nhs-easy-banana-ice-cream'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-mediterranean-potato-tray-bake-nhs',
    slug: 'seredzemnomorska-kartoplia-z-ovochamy',
    titleUk: 'Середземноморська картопля з овочами',
    summaryUk:
      'Оригінальна запечена страва NHS із салатної картоплі, кедрових горіхів та виміряних optional середземноморських овочів і песто.',
    category: 'main',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk: '4 порції (по 1/4 страви).',
    prepMinutes: 10,
    cookMinutes: 25,
    timeNotesUk:
      'Основа й вибрані овочі запікаються 20 хвилин; optional песто потребує ще 5 хвилин.',
    temperatureC: 200,
    ingredients: [
      ingredient('salad-potatoes', 'Салатна картопля', 800, 'g', 'vegetables', {
        state: 'raw',
        noteUk: 'Нарізати товстими скибками.',
      }),
      ingredient('pine-nuts', 'Кедрові горіхи', 50, 'g', 'other', {
        state: 'dry',
        noteUk: 'Подрібнити перед запіканням.',
      }),
      ingredient('olive-oil', 'Оливкова олія', 1, 'tsp', 'oils'),
      ingredient('zucchini', 'Кабачок цукіні', 1, 'piece', 'vegetables', {
        state: 'raw',
        optional: true,
        noteUk: 'Виміряний swappable-or-optional ingredient; нарізати.',
      }),
      ingredient('aubergine', 'Баклажан', 1, 'piece', 'vegetables', {
        state: 'raw',
        optional: true,
        noteUk: 'Виміряний swappable-or-optional ingredient; нарізати.',
      }),
      ingredient(
        'bell-pepper-red',
        'Червоний солодкий перець',
        1,
        'piece',
        'vegetables',
        {
          state: 'raw',
          optional: true,
          noteUk:
            'Виміряний swappable-or-optional ingredient; видалити насіння й нарізати.',
        },
      ),
      ingredient(
        'bell-pepper-yellow',
        'Жовтий солодкий перець',
        1,
        'piece',
        'vegetables',
        {
          state: 'raw',
          optional: true,
          noteUk:
            'Виміряний swappable-or-optional ingredient; видалити насіння й нарізати.',
        },
      ),
      ingredient('red-pesto', 'Червоний песто', 1, 'tbsp', 'other', {
        optional: true,
        noteUk: 'Source прямо позначає red pesto optional.',
      }),
    ],
    stepsUk: [
      'Розігріти духовку до 200°C (180°C із вентилятором, gas mark 6).',
      'Викласти нарізану картоплю, вибрані виміряні овочі та подрібнені кедрові горіхи у велику форму для запікання. Полити оливковою олією й перемішати.',
      'Запікати 20 хвилин або доки компоненти стануть м’якими. За використання песто додати його й повернути страву в духовку ще на 5 хвилин. Подати одразу.',
    ],
    technologyNotesUk: [
      'П’ять measured swappable-or-optional ingredients збережено як optional без вибору прихованої заміни.',
      'Source swap tips про broccoli, mushrooms, tinned/frozen vegetables і 400 г frozen Mediterranean vegetables не входять до base recipe.',
      'Endpoint: картопля й вибрані овочі м’які після 20 хвилин; optional песто запікається ще 5 хвилин; подати одразу.',
    ],
    warningsUk: [
      'Шкірки, кедрові горіхи, запечені овочі та optional песто можуть підходити не всім профілям.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Запечені шкірки, баклажан, перець і горіхи не відповідають щадній основі.',
      ],
      [
        'individual_tolerance',
        'Ненасичений жир, але запікання, горіхи й песто залежать від переносимості.',
      ],
      [
        'not_compatible',
        'Кедрові горіхи, шкірки та грубі запечені овочі не відповідають №5п.',
      ],
      [
        'individual_tolerance',
        '247 ккал, але 16,4 г жиру на порцію потребують урахування.',
      ],
      ['individual_tolerance', 'Порція картоплі потребує контролю вуглеводів.'],
      [
        'compatible',
        '0,1 г солі до optional песто підтримує low-sodium determinant.',
      ],
      [
        'not_compatible',
        'Перець, баклажан, песто й запечена скоринка можуть стимулювати.',
      ],
      [
        'not_compatible',
        'Шкірки, горіхи/насіння та грубі запечені овочі не відповідають flare-основі.',
      ],
      [
        'individual_tolerance',
        'Овочі, горіхи й песто в ремісії залежать від переносимості.',
      ],
    ]),
    allergens: ['кедрові горіхи'],
    lactoseStatus: 'optional',
    sourceIds: ['nhs-mediterranean-potato-tray-bake'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-roasted-parsnips-carrots-medlineplus',
    slug: 'zapecheni-pasternak-i-morkva',
    titleUk: 'Запечені пастернак і морква',
    summaryUk:
      'Оригінальний гарнір Food Hero з пастернаку й моркви, запечених із виміряною рослинною олією та приправами.',
    category: 'side',
    baseServings: 6,
    yieldAmount: 6,
    yieldUnit: 'piece',
    yieldDescriptionUk: '6 порцій; розмір порції — 1/2 cup (116 г).',
    prepMinutes: 5,
    cookMinutes: 30,
    timeNotesUk:
      'Загальний час — 35 хвилин; запікання складається з двох етапів по 10–15 хвилин.',
    temperatureC: 204.444444444,
    ingredients: [
      ingredient('parsnip', 'Пастернак', 340.1942775, 'g', 'vegetables', {
        state: 'raw',
        noteUk: 'Source quantity: 3/4 lb; нарізати однаковими шматочками.',
      }),
      ingredient('carrot', 'Морква', 340.1942775, 'g', 'vegetables', {
        state: 'raw',
        noteUk: 'Source quantity: 3/4 lb; нарізати однаковими шматочками.',
      }),
      ingredient('vegetable-oil', 'Рослинна олія', 1, 'tbsp', 'oils'),
      ingredient('salt', 'Сіль', 0.125, 'tsp', 'spices', { state: 'dry' }),
      ingredient(
        'garlic-powder',
        'Часниковий порошок',
        0.125,
        'tsp',
        'spices',
        { state: 'dry' },
      ),
      ingredient(
        'black-pepper-ground',
        'Мелений чорний перець',
        0.125,
        'tsp',
        'spices',
        { state: 'dry' },
      ),
    ],
    stepsUk: [
      'Розігріти духовку до 400°F (приблизно 204°C). Пастернак і моркву вимити щіткою під проточною водою та за потреби очистити.',
      'Нарізати овочі однаковими брусками 3 × 1/2 inch або скибками завтовшки 1 inch.',
      'Рівномірно змішати овочі з рослинною олією, сіллю, часниковим порошком і перцем.',
      'Розкласти одним шаром на великому деку, лишаючи між шматочками щонайменше 1/4 inch. Запікати 10–15 хвилин, перемішати й запікати ще 10–15 хвилин до м’якості, золотистого кольору та місцями підрум’янення.',
      'Залишки поставити в холодильник не пізніше ніж через 2 години.',
    ],
    technologyNotesUk: [
      '3/4 lb кожного коренеплоду точно перераховано як 340,1942775 г без оцінювання маси окремої штуки.',
      'Альтернативні форми нарізання збережено без зміни формули; endpoint: овочі м’які, золотисті й місцями підрум’янені.',
    ],
    warningsUk: [
      'Запечені волокнисті коренеплоди та підрум’янена поверхня можуть підходити не всім профілям.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Запечені підрум’янені шматочки пастернаку й моркви та 4 г клітковини не відповідають механічно щадній основі.',
      ],
      [
        'individual_tolerance',
        'Рослинної олії небагато, але підрум’янена текстура коренеплодів залежить від переносимості.',
      ],
      [
        'not_compatible',
        'Запечені волокнисті коренеплоди й підрум’янена поверхня не відповідають щадному постгострому напряму.',
      ],
      [
        'compatible',
        '90 ккал, 2,5 г жиру та виміряна овочева порція підтримують determinants профілю.',
      ],
      [
        'individual_tolerance',
        '16 г вуглеводів і солодкі коренеплоди потребують урахування порції.',
      ],
      [
        'compatible',
        '95 мг натрію на порцію та відсутність насиченого соусу підтримують low-sodium determinant.',
      ],
      ['compatible', 'Прості термічно оброблені овочі без гострого garnish.'],
      [
        'not_compatible',
        'Цілі волокнисті коренеплоди й підрум’янення не відповідають низьковолокнистій flare-основі.',
      ],
      [
        'individual_tolerance',
        'Термічно оброблені коренеплоди можуть підходити в ремісії, але клітковина й порція індивідуальні.',
      ],
    ]),
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['medlineplus-roasted-parsnips-carrots'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-potato-wedges-medlineplus',
    slug: 'kartopliani-chastochky-zi-spetsiiamy',
    titleUk: 'Картопляні часточки зі спеціями',
    summaryUk:
      'Оригінальні картопляні часточки Food Hero зі шкіркою, рослинною олією та точною сумішшю паприки, часнику, чилі й цибулі.',
    category: 'side',
    baseServings: 8,
    yieldAmount: 8,
    yieldUnit: 'piece',
    yieldDescriptionUk: '8 порцій; розмір порції — 3 часточки (119 г).',
    prepMinutes: 10,
    cookMinutes: 30,
    timeNotesUk:
      'Загальний час — 40 хвилин; фактичний час запікання залежить від розміру часточок.',
    temperatureC: 232.222222222,
    ingredients: [
      ingredient(
        'potato-baking-large',
        'Великі картоплини для запікання',
        3,
        'piece',
        'vegetables',
        {
          state: 'raw',
          noteUk:
            'Добре вимити, не очищати; кожну картоплину розрізати вздовж на 8 часточок.',
        },
      ),
      ingredient('vegetable-oil', 'Рослинна олія', 3, 'tbsp', 'oils'),
      ingredient('paprika-ground', 'Мелена паприка', 1.5, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient('garlic-powder', 'Часниковий порошок', 1.5, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient('chili-powder', 'Порошок чилі', 1.5, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient('onion-powder', 'Цибулевий порошок', 1.5, 'tsp', 'spices', {
        state: 'dry',
      }),
    ],
    stepsUk: [
      'Розігріти духовку до 450°F (приблизно 232°C). Картоплю ретельно вимити, не очищаючи від шкірки.',
      'Кожну картоплину розрізати вздовж на 8 часточок.',
      'Змішати рослинну олію з паприкою, часниковим порошком, порошком чилі та цибулевим порошком і вкрити сумішшю боки кожної часточки.',
      'Розкласти часточки на деку з проміжками й запікати 30 хвилин. Оскільки час залежить від розміру, перевірити готовність проколюванням виделкою.',
      'Залишки поставити в холодильник не пізніше ніж через 2 години.',
    ],
    technologyNotesUk: [
      'Source note «adjust seasoning to taste» не змінює точну базову формулу й не додає невиміряних ingredients.',
      'Endpoint: після 30 хвилин запікання готовність підтверджується виделкою; числової food-safety температури джерело не наводить.',
    ],
    warningsUk: [
      'Картопляна шкірка, запечена скоринка, чилі, паприка, часник і цибуля можуть підходити не всім профілям.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Неочищені часточки, чилі, паприка, часник, цибуля та запечена скоринка є грубими й стимулювальними.',
      ],
      [
        'not_compatible',
        'Гостра суміш приправ і підрум’янена картопля не відповідають щадній технології №5.',
      ],
      [
        'not_compatible',
        'Шкірка, 3 tablespoons олії, чотири виразні приправи й скоринка не відповідають постгострому напряму.',
      ],
      [
        'individual_tolerance',
        '160 ккал на порцію, але картопля з олією потребує індивідуального енергетичного контексту.',
      ],
      [
        'not_compatible',
        '25 г вуглеводів на порцію з картоплі без білкового компонента створюють пряме вуглеводне навантаження.',
      ],
      [
        'compatible',
        'Source nutrition повідомляє лише 30 мг натрію на порцію.',
      ],
      [
        'not_compatible',
        'Чилі, паприка, часниковий і цибулевий порошки мають стимулювальний характер.',
      ],
      [
        'not_compatible',
        'Картопляна шкірка, запечена скоринка й спеції не відповідають flare-текстурі.',
      ],
      [
        'individual_tolerance',
        'Картопля може підходити в ремісії, але повна гостра неочищена порція залежить від переносимості.',
      ],
    ]),
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['medlineplus-potato-wedges'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-perfect-hard-cooked-egg-medlineplus',
    slug: 'iaitse-zvarene-kruto',
    titleUk: 'Яйце, зварене круто',
    summaryUk:
      'Оригінальна технологія Food Hero для яйця, звареного круто, з окремим часом витримки за розміром і негайним охолодженням.',
    category: 'breakfast',
    baseServings: 1,
    yieldAmount: 1,
    yieldUnit: 'piece',
    yieldDescriptionUk: '1 порція — 1 яйце (50 г).',
    prepMinutes: 5,
    cookMinutes: 20,
    timeNotesUk:
      'Загальний час — 25 хвилин; у гарячій воді витримувати 9, 12 або 15 хвилин залежно від розміру яйця.',
    ingredients: [
      ingredient('egg', 'Куряче яйце', 1, 'piece', 'eggs', {
        state: 'whole',
        noteUk:
          'Published yield і serving size визначають одне яйце на одну порцію.',
      }),
    ],
    stepsUk: [
      'Вимити руки з милом і водою. Викласти яйця одним шаром у каструлю та залити холодною водою так, щоб вона покривала їх щонайменше на 1 inch.',
      'На сильному вогні довести воду лише до повного кипіння, після чого зняти каструлю з вогню й накрити кришкою або тарілкою.',
      'Залишити яйця в гарячій воді: середні — на 9 хвилин, великі — на 12 хвилин, extra-large — на 15 хвилин.',
      'Негайно злити воду. Подати теплими або повністю охолодити під холодною проточною водою чи в крижаній воді.',
      'Поставити в холодильник не пізніше ніж через 2 години. Очищені яйця використати протягом 2 днів, у шкаралупі зберігати до 1 тижня.',
    ],
    technologyNotesUk: [
      'Холодна вода для покриття, промивання або крижаної ванни є невиміряним process material і не входить до shopping.',
      'Source-authored гілку medium 9 / large 12 / extra-large 15 хвилин збережено повністю; один довільний час не обрано.',
      'Числової food-safety температури джерело не наводить; endpoint визначено повним кипінням, витримкою за розміром і негайним охолодженням.',
    ],
    warningsUk: [
      'Тверда текстура цілого яйця та жирність жовтка можуть підходити не всім профілям.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Ціле тверде яйце не відповідає м’якій паровій або протертій текстурі, яку підкреслює №4.',
      ],
      [
        'individual_tolerance',
        'Смаження відсутнє, але твердий жовток і ціле яйце залежать від переносимості.',
      ],
      [
        'individual_tolerance',
        '5 г жиру в одному яйці й тверда текстура потребують клінічного та індивідуального контексту.',
      ],
      [
        'individual_tolerance',
        '70 ккал, але жир і холестерин жовтка роблять частоту та порцію контекстними.',
      ],
      [
        'compatible',
        'Нуль вуглеводів і відсутність доданого цукру підтримують determinant профілю.',
      ],
      [
        'compatible',
        '70 мг натрію без доданої солі або соусу підтримують low-sodium determinant.',
      ],
      ['compatible', 'Однокомпонентний варений білковий продукт без спецій.'],
      [
        'individual_tolerance',
        'Клітковина відсутня, але тверде яйце й жовток можуть не підходити під час активних симптомів.',
      ],
      [
        'compatible',
        'Одне термічно оброблене яйце без клітковини й спецій має точну порцію.',
      ],
    ]),
    allergens: ['яйце'],
    lactoseStatus: 'lactose_free',
    sourceIds: ['medlineplus-perfect-hard-cooked-eggs'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-apple-sandwiches-medlineplus',
    slug: 'yabluchni-sendvichi',
    titleUk: 'Яблучні сендвічі',
    summaryUk:
      'Оригінальна no-cook закуска Food Hero зі сирого яблука, арахісової пасти та родзинок.',
    category: 'snack',
    baseServings: 2,
    yieldAmount: 2,
    yieldUnit: 'piece',
    yieldDescriptionUk: '2 порції; розмір порції — 1/2 яблука (110 г).',
    prepMinutes: 10,
    cookMinutes: 0,
    timeNotesUk: 'Загальний час — 10 хвилин; термічна обробка відсутня.',
    ingredients: [
      ingredient('apple', 'Середнє яблуко', 1, 'piece', 'fruits', {
        state: 'raw',
        noteUk:
          'Джерело не передбачає очищення яблука; масу цілої штуки не виведено з маси порції.',
      }),
      ingredient('peanut-butter', 'Арахісова паста', 2, 'tbsp', 'other'),
      ingredient('raisins', 'Родзинки', 1, 'tbsp', 'fruits', {
        state: 'dry',
      }),
    ],
    stepsUk: [
      'Вимити руки з милом і водою. Розрізати яблуко навпіл уздовж від плодоніжки та покласти половинки зрізом донизу.',
      'Кожну половинку нарізати на 6 напівкруглих скибок і видалити серцевину, не очищаючи яблуко від шкірки.',
      'Намастити один бік кожної скибки 1/2 teaspoon арахісової пасти.',
      'На одну скибку викласти 4–6 родзинок, накрити другою скибкою намазаним боком усередину й легко стиснути. Повторити з рештою скибок.',
      'Залишки поставити в холодильник не пізніше ніж через 2 години.',
    ],
    technologyNotesUk: [
      'Source formula: 1 medium apple, 2 tablespoons peanut butter і 1 tablespoon raisins на 2 порції.',
      'Endpoint — шість складених пар яблучних скибок; числової температури або термічної обробки немає.',
      'Source serving mass 110 г стосується половини готової порції й не використовується як вигадана shopping mass яблука.',
    ],
    warningsUk: [
      'Сире яблуко зі шкіркою, клітковина, родзинки, арахісовий алерген, жирність пасти та вуглеводне навантаження можуть не відповідати окремим профілям.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Сире яблуко зі шкіркою, родзинки й в’язкий горіховий компонент є механічно грубими для №4.',
      ],
      [
        'individual_tolerance',
        'Смаження відсутнє, але сирий фрукт і жирність арахісової пасти залежать від індивідуальної переносимості.',
      ],
      [
        'not_compatible',
        'Сира шкірка, клітковина та жирність арахісової пасти не відповідають щадному постгострому напряму.',
      ],
      [
        'individual_tolerance',
        '150 ккал і 8 г жиру на порцію потребують індивідуального енергетичного контексту.',
      ],
      [
        'not_compatible',
        '19 г вуглеводів і 13 г цукрів на порцію створюють пряме вуглеводне навантаження.',
      ],
      [
        'compatible',
        'Source nutrition повідомляє 70 мг натрію на порцію без доданої солі.',
      ],
      [
        'individual_tolerance',
        'Склад простий, але сире яблуко зі шкіркою та арахіс можуть подразнювати індивідуально.',
      ],
      [
        'not_compatible',
        'Сира шкірка, сухофрукти й арахісова паста не відповідають low-fibre flare-основі.',
      ],
      [
        'individual_tolerance',
        'У ремісії яблуко зі шкіркою, арахісова паста та родзинки залежать від особистої переносимості.',
      ],
    ]),
    allergens: ['арахіс'],
    lactoseStatus: 'lactose_free',
    sourceIds: ['medlineplus-apple-sandwiches'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-tofu-banana-pudding-medlineplus',
    slug: 'bananovyi-pudynh-iz-tofu',
    titleUk: 'Банановий пудинг із тофу',
    summaryUk:
      'Оригінальний охолоджений пудинг Food Hero із шовкового тофу, стиглих бананів, цукру та ванілі, збитий до гладкої консистенції.',
    category: 'dessert',
    baseServings: 7,
    yieldAmount: 7,
    yieldUnit: 'piece',
    yieldDescriptionUk: '7 порцій; розмір порції — 1/2 cup (120 г).',
    prepMinutes: 15,
    cookMinutes: 0,
    timeNotesUk:
      'Загальний час — 15 хвилин; після блендування пудинг охолоджують до холодної подачі.',
    ingredients: [
      ingredient(
        'tofu-silken',
        'Шовковий тофу',
        453.59232,
        'g',
        'dairy_alternatives',
        {
          noteUk:
            '16 oz точно нормалізовано як 453.59232 г за чинним коефіцієнтом 28.34952 г/oz.',
        },
      ),
      ingredient('banana-ripe', 'Стиглі банани', 3, 'piece', 'fruits', {
        state: 'peeled',
        noteUk: 'Два банани розім’яти, один нарізати для подачі.',
      }),
      ingredient('sugar-granulated', 'Цукор-пісок', 2, 'tbsp', 'other'),
      ingredient(
        'vanilla-unspecified',
        'Ваніль (вид не уточнено)',
        1,
        'tsp',
        'spices',
      ),
    ],
    stepsUk: [
      'Вимити руки з милом і водою. Розім’яти два стиглі банани, третій нарізати скибочками та відкласти для подачі.',
      'З’єднати шовковий тофу, два розім’яті банани, цукор і ваніль. Збити до однорідної гладкої консистенції.',
      'Перелити пудинг у сервірувальну миску або порційний посуд, накрити й поставити в холодильник до охолодження.',
      'Безпосередньо перед подачею викласти зверху скибочки третього банана. Залишки поставити в холодильник не пізніше ніж через 2 години.',
    ],
    technologyNotesUk: [
      'Source formula: 16 oz silken tofu, 3 ripe bananas, 2 tablespoons sugar і 1 teaspoon vanilla на 7 порцій.',
      'Усі чотири інгредієнти обов’язкові; optional ingredients або невирішені product branches відсутні.',
      'Endpoint — однорідна гладка консистенція та охолодження; термічна обробка й числова safety temperature не застосовуються.',
    ],
    warningsUk: [
      'Соя, банан і доданий цукор можуть підходити не всім профілям; compatibility не є персональною медичною рекомендацією.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'compatible',
        'Гладкий збитий нежирний пудинг не містить насіння, шкірки або смажених компонентів.',
      ],
      [
        'compatible',
        'Гладка несмажена формула має лише 2 г жиру на source serving.',
      ],
      [
        'individual_tolerance',
        'М’яка нежирна текстура допомагає, але соя й доданий цукор потребують постгострої переносимості.',
      ],
      [
        'compatible',
        'Визначена порція 120 г із 100 ккал підтримує контроль розміру порції.',
      ],
      [
        'not_compatible',
        '17 г вуглеводів і 11 г цукрів у десертній порції потребують суворого обліку.',
      ],
      [
        'compatible',
        'Source повідомляє 0 мг натрію на порцію, а додана сіль відсутня.',
      ],
      [
        'compatible',
        'Нейтральна гладка формула не містить кислоти або гострих спецій.',
      ],
      [
        'individual_tolerance',
        'Гладка текстура допомагає, але переносимість банана й сої під час загострення індивідуальна.',
      ],
      [
        'individual_tolerance',
        'Тофу й банан у ремісії оцінюються за особистою переносимістю.',
      ],
    ]),
    allergens: ['соя'],
    lactoseStatus: 'lactose_free',
    sourceIds: ['medlineplus-tofu-banana-pudding'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-egg-shakshuka-nhs',
    slug: 'shakshuka-z-nutom-shpynatom-i-yaitsiamy',
    titleUk: 'Шакшука з нутом, шпинатом і яйцями',
    summaryUk:
      'Оригінальна шакшука NHS із нутом, баклажаном і шпинатом у густому гострому томатному соусі та яйцями, приготованими під кришкою.',
    category: 'main',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk: '4 порції; розмір порції — 1/4 рецепта.',
    prepMinutes: 15,
    cookMinutes: 30,
    timeNotesUk:
      'Підготовка — 15 хвилин; приготування — 30 хвилин. Для твердіших жовтків source дозволяє довший фінальний етап.',
    ingredients: [
      ingredient('vegetable-oil', 'Рослинна олія', 1, 'tbsp', 'oils'),
      ingredient(
        'onion-yellow',
        'Жовта ріпчаста цибуля',
        1,
        'piece',
        'vegetables',
        {
          state: 'raw',
          noteUk: 'Дрібно нарізати.',
        },
      ),
      ingredient(
        'bell-pepper-red',
        'Червоний солодкий перець',
        0.5,
        'piece',
        'vegetables',
        {
          state: 'raw',
          noteUk: 'Видалити насіння та дрібно нарізати.',
        },
      ),
      ingredient(
        'bell-pepper-yellow',
        'Жовтий солодкий перець',
        0.5,
        'piece',
        'vegetables',
        {
          state: 'raw',
          noteUk: 'Видалити насіння та дрібно нарізати.',
        },
      ),
      ingredient('garlic-clove', 'Зубчики часнику', 6, 'piece', 'vegetables', {
        state: 'raw',
        noteUk: 'Нарізати.',
      }),
      ingredient('aubergine', 'Баклажан', 1, 'piece', 'vegetables', {
        state: 'raw',
      }),
      ingredient(
        'tomatoes-chopped-tinned',
        'Нарізані консервовані помідори',
        800,
        'g',
        'vegetables',
      ),
      ingredient('tomato-puree', 'Томатне пюре', 2, 'tbsp', 'vegetables'),
      ingredient('cumin-ground', 'Мелений кумин', 2, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient(
        'chickpeas-tinned-drained',
        'Консервований нут без рідини',
        400,
        'g',
        'vegetables',
        {
          state: 'drained',
        },
      ),
      ingredient('salt', 'Сіль', 0.5, 'tsp', 'spices', {
        optional: true,
      }),
      ingredient('cayenne-pepper', 'Кайєнський перець', 0.5, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient('spinach', 'Шпинат', 200, 'g', 'vegetables', {
        state: 'raw',
        noteUk: 'Вимити та нарізати.',
      }),
      ingredient('egg', 'Курячі яйця середнього розміру', 6, 'piece', 'eggs'),
      ingredient('coriander-fresh', 'Свіжий коріандр', 15, 'g', 'herbs', {
        state: 'raw',
        optional: true,
        noteUk: 'Нарізати й додати під час подачі.',
      }),
    ],
    stepsUk: [
      'Розігріти рослинну олію у великій антипригарній пательні на середньому вогні. Додати цибулю, обидва перці й часник та готувати близько 5 хвилин, час від часу перемішуючи, до розм’якшення.',
      'Додати баклажан і готувати ще близько 5 хвилин до золотистого кольору. Вмішати консервовані помідори, томатне пюре, optional сіль, кумин і кайєнський перець.',
      'Довести суміш до кипіння, зменшити вогонь і готувати близько 10 хвилин, доки соус не загусне.',
      'Вмішати нут, накрити й готувати на середньому вогні 5–8 хвилин до його розм’якшення. Додати нарізаний шпинат і зменшити вогонь.',
      'Зробити ложкою 6 заглиблень, у кожне розбити по яйцю. Накрити й готувати на малому вогні 6–8 хвилин, доки білки не схопляться; для твердіших жовтків source визначає 8–12 хвилин.',
      'Зняти пательню з вогню, дати страві охолонути кілька хвилин і за бажанням посипати нарізаним коріандром.',
    ],
    servingSuggestionsUk: [
      'Source окремо пропонує подавати з цільнозерновою пітою або цільнозерновим хрустким хлібом і салатом; ці продукти не входять до базової формули.',
    ],
    technologyNotesUk: [
      'Source formula: 1 tbsp vegetable oil, 1 yellow onion, по 1/2 red і yellow bell pepper, 6 garlic cloves, 1 aubergine, 800 g tinned chopped tomatoes, 2 tbsp tomato purée, 2 tsp cumin, 400 g drained tinned chickpeas, optional 0.5 tsp salt, 0.5 tsp cayenne, 200 g spinach, 6 medium eggs і optional 15 g coriander.',
      'Endpoint — густий соус, розм’якшений нут і схоплені білки яєць; окремий source-authored діапазон 8–12 хвилин зберігає branch для твердіших жовтків.',
      'Запропоновані vegetable swaps не входять до source-original формули й не створюють adaptations.',
    ],
    warningsUk: [
      'Нут, томат, баклажан, шпинат, часник, кумин і кайєнський перець можуть підходити не всім профілям; compatibility не є персональною медичною рекомендацією.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Нут, шпинат, баклажан, перець і томат мають грубу або кислу структуру для цього профілю.',
      ],
      [
        'not_compatible',
        'Обсмажування, томатна кислота, часник і кайєнський перець не відповідають щадній основі.',
      ],
      [
        'not_compatible',
        'Цілі бобові, овочі, спеції та жир не відповідають постгострому режиму.',
      ],
      [
        'individual_tolerance',
        'Порція має визначені 417 ккал і 25 г білка, але олія та шість яєць підвищують енергетичну щільність.',
      ],
      [
        'individual_tolerance',
        '32 г вуглеводів і 16 г цукрів на порцію потребують урахування в межах прийому їжі.',
      ],
      [
        'not_compatible',
        'Source повідомляє 1.4 г солі на порцію навіть без optional сіль.',
      ],
      [
        'not_compatible',
        'Кайєнський перець, кумин, часник, солодкий перець і томат є виразно стимулювальними.',
      ],
      [
        'not_compatible',
        'Нут, шпинат, баклажан, томат і спеції не відповідають low-fibre flare-основі.',
      ],
      [
        'individual_tolerance',
        'У ремісії нут, яйця, томат і спеції залежать від особистої переносимості.',
      ],
    ]),
    allergens: ['яйця'],
    lactoseStatus: 'lactose_free',
    sourceIds: ['nhs-egg-shakshuka'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-uguisu-tofu-gbc',
    slug: 'parovyi-yaiechnyi-tofu-z-edamame',
    titleUk: 'Паровий яєчний тофу з едамаме',
    summaryUk:
      'Оригінальний японський яєчний тофу Hideki Hiwatashi з dashi та протертою пастою едамаме, приготований у паровій печі.',
    category: 'side',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk: '4 порції; готовий тофу нарізають на рівні шматки.',
    prepMinutes: 0,
    cookMinutes: 105,
    timeNotesUk:
      'Source наводить лише загальний час 1 год 45 хв; dashi витримують 1 годину за 65°C, а суміш готують 25 хвилин у паровій печі.',
    temperatureC: 85,
    ingredients: [
      ingredient('egg', 'Курячі яйця', 4, 'piece', 'eggs', { state: 'raw' }),
      ingredient('soy-sauce-light', 'Світлий соєвий соус', 15, 'ml', 'other'),
      ingredient('mirin', 'Мірін', 10, 'ml', 'other'),
      ingredient('salt', 'Сіль для яєчної суміші', 1, 'pinch', 'spices', {
        state: 'dry',
      }),
      ingredient('water', 'Мінеральна вода для dashi', 2, 'l', 'other', {
        noteUk: 'Source визначає mineral water.',
      }),
      ingredient('kombu', 'Комбу', 20, 'g', 'other', { state: 'dry' }),
      ingredient(
        'shiitake-dried',
        'Сушені гриби шіїтаке',
        24,
        'g',
        'vegetables',
        { state: 'dry' },
      ),
      ingredient('edamame', 'Едамаме', 100, 'g', 'vegetables'),
      ingredient('water', 'Вода для пасти едамаме', 50, 'ml', 'other'),
      ingredient('salt', 'Сіль для пасти едамаме', 1, 'pinch', 'spices', {
        state: 'dry',
      }),
    ],
    stepsUk: [
      'Для dashi змішати 2 л мінеральної води, комбу й сушені шіїтаке у великій каструлі. На слабкому вогні довести до 65°C і витримувати 1 годину.',
      'Паралельно закип’ятити підсолену технологічну воду, додати едамаме, знову довести до кипіння й варити 2 хвилини. Воду злити.',
      'Збити едамаме в блендері з окремо виміряними 50 мл води та 1 щіпкою солі до однорідності, протерти крізь сито й відкласти.',
      'Розігріти парову піч до 85°C у режимі 100% пари.',
      'Процідити dashi, видаливши гриби та комбу. Відміряти 160 мл; решту зберігати в холодильнику до одного тижня або заморозити.',
      'Змішати 160 мл dashi з яйцями, світлим соєвим соусом, міріном і 1 щіпкою солі. Відважити 50 г пасти едамаме, додати й ретельно перемішати.',
      'Перелити суміш у глибоке деко, накрити харчовою плівкою та готувати в паровій печі 25 хвилин.',
      'Коли тофу повністю приготується, вийняти його, трохи охолодити й нарізати рівними шматками.',
    ],
    technologyNotesUk: [
      'Source formula: 4 eggs, 15 ml light soy sauce, 10 ml mirin, 1 pinch salt; dashi з 2 l mineral water, 20 g kombu і 24 g dried shiitake; paste зі 100 g edamame, 50 ml water і 1 pinch salt.',
      'Для фінальної суміші source використовує рівно 160 ml готового dashi та 50 g протертої пасти едамаме; source-authored надлишок не нормалізовано.',
      'Невиміряна підсолена вода для бланшування є відкинутим process medium і не входить до shopping.',
      'Ключові режими — dashi 65°C протягом 1 години та парова піч 85°C, 100% steam, протягом 25 хвилин; endpoint — тофу повністю приготований.',
    ],
    warningsUk: [
      'Соєві продукти, яйця, грибний dashi, мірін і концентрований соєвий соус можуть підходити не всім профілям; compatibility не є персональною медичною рекомендацією.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'М’яка парова й протерта текстура допомагає, але соя, грибний dashi та ціле яйце потребують індивідуальної переносимості.',
      ],
      [
        'compatible',
        'Гладка парова формула без смаження, доданого жиру чи грубого гарніру відповідає щадній основі.',
      ],
      [
        'individual_tolerance',
        'М’яка форма без доданого жиру допомагає, але ціле яйце, соя та мірін не є універсальними після загострення.',
      ],
      [
        'compatible',
        'Чотири визначені порції, білкова основа й відсутність смаження підтримують контроль порції.',
      ],
      [
        'compatible',
        'Крохмальної основи й доданого цукру немає; невелика кількість вуглеводів міріну лишається в межах визначеної порції.',
      ],
      [
        'not_compatible',
        'Світлий соєвий соус є концентрованим джерелом натрію, а source не містить reduced-sodium варіанта.',
      ],
      [
        'individual_tolerance',
        'Парова гладка текстура нейтральна, але соєві й грибні екстракти та мірін можуть індивідуально стимулювати.',
      ],
      [
        'individual_tolerance',
        'Протирання й готування парою допомагають механічно, але едамаме, соя та яйце лишаються змінними переносимості під час загострення.',
      ],
      [
        'individual_tolerance',
        'У ремісії соя й едамаме, яйце, грибний dashi та мірін залежать від особистої переносимості.',
      ],
    ]),
    allergens: ['яйця', 'соя'],
    lactoseStatus: 'lactose_free',
    sourceIds: ['gbc-uguisu-tofu'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-mango-banana-smoothie-uclh',
    slug: 'smuzi-z-manho-ta-bananom',
    titleUk: 'Смузі з манго та бананом',
    summaryUk:
      'Оригінальний однопорційний смузі UCLH із манго, малим стиглим бананом, апельсиновим соком і водою.',
    category: 'drink',
    baseServings: 1,
    yieldAmount: 1,
    yieldUnit: 'piece',
    yieldDescriptionUk: '1 порція.',
    prepMinutes: 1,
    cookMinutes: 0,
    timeNotesUk:
      'Джерело не відокремлює час підготовки; усі інгредієнти збивають рівно 1 хвилину.',
    ingredients: [
      ingredient('orange-juice', 'Апельсиновий сік', 160, 'ml', 'fruits'),
      ingredient(
        'banana-small-ripe',
        'Малий стиглий банан',
        80,
        'g',
        'fruits',
        {
          state: 'peeled',
          noteUk: 'Source cross-check: 1 малий банан = 80 г.',
        },
      ),
      ingredient('mango', 'Манго', 80, 'g', 'fruits', {
        state: 'raw',
        noteUk: 'Source cross-check: 2 скибки; грубо нарізати.',
      }),
      ingredient('water', 'Вода', 30, 'ml', 'other'),
    ],
    stepsUk: [
      'Покласти всі точно відміряні інгредієнти в чашу блендера.',
      'Збивати 1 хвилину, доки смузі не стане повністю однорідним.',
    ],
    technologyNotesUk: [
      'Source formula: 160 ml orange juice, 1 small banana (80 g), 2 mango slices (80 g) і 30 ml water.',
      'Ключовий endpoint — однорідна гладка консистенція після рівно 1 хвилини блендування.',
    ],
    warningsUk: [
      'Оригінал містить цитрусовий сік і сирі фрукти; compatibility не є персональною медичною рекомендацією.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'Гладка форма допомагає механічно, але сирі манго й банан та кислотність апельсинового соку лишаються.',
      ],
      [
        'individual_tolerance',
        'Доданого жиру й смаження немає, але цитрусова кислотність і сирі фрукти переносяться по-різному.',
      ],
      [
        'individual_tolerance',
        'Смузі гладкий і без жиру, але кислотність апельсинового соку та фруктові цукри не є універсальними після гострого періоду.',
      ],
      [
        'compatible',
        'Одна точно визначена фруктова порція без доданого цукру чи жиру.',
      ],
      [
        'individual_tolerance',
        '160 мл апельсинового соку разом із бананом і манго концентрують швидкодоступні вуглеводи.',
      ],
      ['compatible', 'Доданого натрію й жиру немає, а порція точно визначена.'],
      [
        'individual_tolerance',
        'Кислотність апельсинового соку та сирі фрукти можуть індивідуально стимулювати.',
      ],
      [
        'individual_tolerance',
        'Відсутність шкірки й гладка текстура допомагають, але цитрусова кислотність і фруктові цукри під час загострення переносяться по-різному.',
      ],
      [
        'individual_tolerance',
        'У ремісії переносимість сирих фруктів і апельсинового соку лишається індивідуальною.',
      ],
    ]),
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['uclh-low-fibre-diet-smoothies'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-avocado-pineapple-smoothie-uclh',
    slug: 'smuzi-z-avokado-ta-ananasom',
    titleUk: 'Смузі з авокадо та ананасом',
    summaryUk:
      'Оригінальний однопорційний смузі UCLH зі свіжим ананасом, авокадо та кокосовою водою.',
    category: 'drink',
    baseServings: 1,
    yieldAmount: 1,
    yieldUnit: 'piece',
    yieldDescriptionUk: '1 порція.',
    prepMinutes: 1,
    cookMinutes: 0,
    timeNotesUk:
      'Джерело не відокремлює час підготовки; усі інгредієнти збивають рівно 1 хвилину.',
    ingredients: [
      ingredient('avocado', 'Авокадо', 70, 'g', 'fruits', {
        state: 'peeled',
        noteUk: 'Source cross-check: 1/2 авокадо = 70 г; грубо нарізати.',
      }),
      ingredient('pineapple-fresh', 'Свіжий ананас', 40, 'g', 'fruits', {
        state: 'raw',
        noteUk: 'Source cross-check: 1/4 cup = 40 г; грубо нарізати.',
      }),
      ingredient('coconut-water', 'Кокосова вода', 150, 'ml', 'other'),
    ],
    stepsUk: [
      'Покласти очищене авокадо, свіжий ананас і кокосову воду в чашу блендера.',
      'Збивати 1 хвилину, доки смузі не стане повністю однорідним.',
    ],
    technologyNotesUk: [
      'Source formula: 1/2 avocado (70 g), 1/4 cup fresh pineapple (40 g) і 150 ml coconut water; production використовує source masses, а не власну конверсію pieces/cup.',
      'Ключовий endpoint — однорідна гладка консистенція після рівно 1 хвилини блендування.',
    ],
    warningsUk: [
      'Оригінал містить жир авокадо й кислотність свіжого ананаса; склад не змінювався заради сумісності.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'Гладка текстура допомагає, але кислотність ананаса та жир авокадо лишаються.',
      ],
      [
        'individual_tolerance',
        'Смаження немає, але жир авокадо й кислотність ананаса переносяться по-різному.',
      ],
      [
        'not_compatible',
        '70 г авокадо разом із кислим ананасом не є суворо нежирною формулою після гострого періоду.',
      ],
      [
        'individual_tolerance',
        'Порція точна, але енергетична щільність авокадо й кокосової води потребує контексту.',
      ],
      [
        'individual_tolerance',
        'Вуглеводи ананаса й кокосової води та порція авокадо потребують контексту прийому їжі.',
      ],
      [
        'compatible',
        'Доданого натрію, смаження чи готового солоного соусу немає.',
      ],
      [
        'individual_tolerance',
        'Кислотність свіжого ананаса може індивідуально стимулювати.',
      ],
      [
        'not_compatible',
        'Кислотність свіжого ананаса та жир авокадо не відповідають консервативній формулі під час загострення.',
      ],
      [
        'individual_tolerance',
        'У ремісії ананас, авокадо й кокосова вода залежать від особистої переносимості.',
      ],
    ]),
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['uclh-low-fibre-diet-smoothies'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-beetroot-apple-ginger-smoothie-uclh',
    slug: 'smuzi-z-buriakom-iablukom-ta-imbyrom',
    titleUk: 'Смузі з буряком, яблуком та імбиром',
    summaryUk:
      'Оригінальний однопорційний смузі UCLH із сирим очищеним буряком, очищеним яблуком, свіжим імбиром і водою.',
    category: 'drink',
    baseServings: 1,
    yieldAmount: 1,
    yieldUnit: 'piece',
    yieldDescriptionUk: '1 порція.',
    prepMinutes: 1,
    cookMinutes: 0,
    timeNotesUk:
      'Джерело не відокремлює час підготовки; підготовлені інгредієнти збивають рівно 1 хвилину.',
    ingredients: [
      ingredient(
        'beetroot-small-raw',
        'Малий сирий буряк',
        80,
        'g',
        'vegetables',
        {
          state: 'peeled',
          noteUk:
            'Source cross-check: 1 малий буряк = 80 г; очистити й грубо нарізати, не готувати.',
        },
      ),
      ingredient('apple', 'Мале яблуко', 75, 'g', 'fruits', {
        state: 'peeled',
        noteUk:
          'Source cross-check: 1 мале яблуко = 75 г; очистити, розділити на чотири частини й нарізати.',
      }),
      ingredient('ginger-fresh', 'Свіжий тертий імбир', 2, 'g', 'spices', {
        state: 'raw',
        noteUk: 'Source cross-check: 1 tbsp = 2 г.',
      }),
      ingredient('water', 'Вода', 200, 'ml', 'other'),
    ],
    stepsUk: [
      'Очистити сирий буряк і грубо нарізати; яблуко очистити, розділити на чотири частини та нарізати. Імбир натерти.',
      'Покласти підготовлені продукти й воду в чашу блендера та збивати 1 хвилину до повної однорідності.',
    ],
    technologyNotesUk: [
      'Source formula: 1 small raw beetroot (80 g), 1 small apple (75 g), 1 tbsp grated ginger (2 g) і 200 ml water.',
      'Буряк лишається сирим; очищення буряка та яблука є обов’язковою source preparation.',
    ],
    warningsUk: [
      'Блендування не усуває клітковину сирих буряка й яблука або стимулювальну дію свіжого імбиру.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Клітковина сирих буряка й яблука та свіжий імбир лишаються попри блендування.',
      ],
      [
        'individual_tolerance',
        'Доданого жиру немає, але сирі буряк і яблуко та свіжий імбир переносяться по-різному.',
      ],
      [
        'not_compatible',
        'Сирі волокнисті буряк і яблуко та свіжий імбир суперечать суворій формулі після гострого періоду.',
      ],
      ['compatible', 'Одна точно визначена порція без доданого цукру чи жиру.'],
      [
        'individual_tolerance',
        'Вуглеводи буряка й яблука потребують контексту прийому їжі.',
      ],
      ['compatible', 'Доданого натрію й жиру немає, а порція точно визначена.'],
      [
        'not_compatible',
        'Свіжий імбир і сирі буряк та яблуко є стимулювальними компонентами.',
      ],
      [
        'not_compatible',
        'Клітковина сирих буряка й яблука та свіжий імбир суперечать консервативній формулі під час загострення.',
      ],
      [
        'individual_tolerance',
        'У ремісії сирі буряк і яблуко та свіжий імбир залежать від особистої переносимості.',
      ],
    ]),
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['uclh-low-fibre-diet-smoothies'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-spiced-peach-yoghurt-smoothie-uclh',
    slug: 'persykovo-yohurtovyi-smuzi-z-korytseiu',
    titleUk: 'Персиково-йогуртовий смузі з корицею',
    summaryUk:
      'Оригінальний однопорційний смузі UCLH із консервованими у соку персиками, натуральним йогуртом невизначеної жирності та корицею.',
    category: 'drink',
    baseServings: 1,
    yieldAmount: 1,
    yieldUnit: 'piece',
    yieldDescriptionUk: '1 порція.',
    prepMinutes: 1,
    cookMinutes: 0,
    timeNotesUk:
      'Джерело не відокремлює час підготовки; усі інгредієнти збивають рівно 1 хвилину.',
    ingredients: [
      ingredient(
        'peach-canned-in-juice',
        'Персики, консервовані у соку',
        120,
        'g',
        'fruits',
        {
          noteUk: 'Source cross-check: 2 персики = 120 г; грубо нарізати.',
        },
      ),
      ingredient(
        'yoghurt-plain-unspecified-fat',
        'Натуральний йогурт (жирність не визначена)',
        125,
        'g',
        'dairy',
      ),
      ingredient('cinnamon-ground', 'Мелена кориця', 0.5, 'tsp', 'spices', {
        state: 'dry',
      }),
    ],
    stepsUk: [
      'Грубо нарізати консервовані у соку персики й покласти їх у чашу блендера разом із натуральним йогуртом та меленою корицею.',
      'Збивати 1 хвилину, доки смузі не стане повністю однорідним.',
    ],
    technologyNotesUk: [
      'Source formula: 2 peaches canned in juice (120 g), 1 plain yoghurt (125 g) і 1/2 tsp ground cinnamon.',
      'Жирність і lactose-різновид йогурту джерелом не визначені; production не підміняє його low-fat, fat-free, Greek або sweetened варіантом.',
    ],
    warningsUk: [
      'Оригінал містить молочний йогурт невизначеної жирності та корицю; склад не змінювався заради сумісності.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'Гладка низьковолокниста форма допомагає, але молочний йогурт і кориця переносяться по-різному.',
      ],
      [
        'individual_tolerance',
        'Смаження немає, але невизначені жирність і lactose йогурту та кориця не дають універсального позитивного статусу.',
      ],
      [
        'individual_tolerance',
        'Гладка форма допомагає, але source-native йогурт невизначеної жирності не дозволяє заявити сувору сумісність після гострого періоду.',
      ],
      [
        'individual_tolerance',
        'Порція точна, але жирність натурального йогурту джерелом не визначена.',
      ],
      [
        'individual_tolerance',
        'Вуглеводи консервованих у соку персиків і йогурту потребують контексту прийому їжі.',
      ],
      [
        'compatible',
        'Доданої солі немає, а персики, йогурт і кориця утворюють одну точно визначену порцію.',
      ],
      [
        'individual_tolerance',
        'Кориця та молочний йогурт можуть індивідуально стимулювати.',
      ],
      [
        'individual_tolerance',
        'Гладкі консервовані персики допомагають механічно, але молочний йогурт лишається змінною переносимості під час загострення.',
      ],
      [
        'individual_tolerance',
        'У ремісії молочний йогурт, кориця й консервовані у соку персики залежать від особистої переносимості.',
      ],
    ]),
    allergens: ['молоко'],
    lactoseStatus: 'unknown',
    sourceIds: ['uclh-low-fibre-diet-smoothies'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-basic-polenta-food-network',
    slug: 'bazova-miaka-polenta',
    titleUk: 'Базова м’яка полента',
    summaryUk:
      'Оригінальна базова полента Giada De Laurentiis із жовтої кукурудзяної крупи, води, солі та несолоного вершкового масла.',
    category: 'side',
    baseServings: 6,
    yieldAmount: 6,
    yieldUnit: 'piece',
    yieldDescriptionUk: '6 порцій.',
    prepMinutes: 5,
    cookMinutes: 25,
    timeNotesUk:
      'Джерело вказує 5 хвилин підготовки, 25 хвилин приготування та 30 хвилин загального часу; активне варіння крупи триває приблизно 15 хвилин.',
    ingredients: [
      ingredient('water', 'Вода', 1419.5292, 'ml', 'other', {
        noteUk:
          'Source quantity: 6 US cups; точний об’єм за чинною NIST-конвенцією.',
      }),
      ingredient('salt', 'Сіль', 2, 'tsp', 'spices', { state: 'dry' }),
      ingredient(
        'cornmeal-yellow',
        'Жовта кукурудзяна крупа',
        414.02935,
        'ml',
        'grains',
        {
          state: 'dry',
          noteUk:
            'Source quantity: 1 3/4 US cups; збережено як точний об’єм без cup→g.',
        },
      ),
      ingredient('butter', 'Несолоне вершкове масло', 3, 'tbsp', 'oils', {
        noteUk:
          'Source explicitly specifies unsalted butter; 1/2 tbsp на порцію.',
      }),
    ],
    stepsUk: [
      'Довести точно відміряну воду до кипіння у важкій великій каструлі та розчинити в ній сіль.',
      'Поступово всипати жовту кукурудзяну крупу, безперервно збиваючи вінчиком.',
      'Зменшити нагрівання та варити, часто перемішуючи, приблизно 15 хвилин, доки полента не загусне, а крупа не стане м’якою.',
      'Вимкнути нагрівання, додати несолоне вершкове масло й перемішати до повного розтавання.',
    ],
    technologyNotesUk: [
      'Source formula: 6 cups water, 2 tsp salt, 1 3/4 cups yellow cornmeal і 3 tbsp unsalted butter.',
      'US cup volumes нормалізовано як 236.5882 мл за чинною NIST-конвенцією; твердий продукт не конвертовано у масу.',
      'Ключовий endpoint — полента густа, а кукурудзяна крупа повністю м’яка.',
    ],
    warningsUk: [
      'Оригінал містить 3 tbsp несолоного вершкового масла, тобто 1/2 tbsp на порцію; цей рецепт не є безмолочним.',
      'Дві чайні ложки солі в оригінальній формулі враховано в compatibility без адаптації.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'compatible',
        'Гладка добре розварена рафінована крупа не містить шматочків клітковини чи ароматичних овочів; source-original масло становить 1/2 tbsp на порцію.',
      ],
      [
        'compatible',
        'М’яка варена, а не смажена крупа містить точно визначену невелику частку несолоного вершкового масла — 1/2 tbsp на порцію.',
      ],
      [
        'compatible',
        'Гладка м’яка кукурудзяна крупа, вода й 1/2 tbsp несолоного вершкового масла на порцію утворюють закриту низьковолокнисту формулу з малою часткою доданого жиру.',
      ],
      [
        'individual_tolerance',
        'Концентрована крохмальна порція та 1/2 tbsp вершкового масла потребують контексту прийому їжі.',
      ],
      [
        'individual_tolerance',
        'Приблизно 69 мл сухої жовтої кукурудзяної крупи на порцію є концентрованою крохмальною основою.',
      ],
      [
        'not_compatible',
        'Дві чайні ложки солі на шість порцій є надто натрієвою формулою для безумовного позитивного статусу.',
      ],
      [
        'compatible',
        'М’яка нейтральна текстура не містить спецій, кислоти чи екстрактивного гарніру; 1/2 tbsp несолоного масла на порцію враховано.',
      ],
      [
        'compatible',
        'Гладка низьковолокниста формула не містить шкірок, насіння, бобових, кислоти чи спецій; єдиний молочний компонент — точно визначені 1/2 tbsp несолоного вершкового масла на порцію.',
      ],
      [
        'compatible',
        'Проста добре зварена кукурудзяна крупа з 1/2 tbsp несолоного масла на визначену порцію сумісна в межах цієї порції.',
      ],
    ]),
    allergens: ['молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['food-network-basic-polenta'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-banana-bread-muffins-msk',
    slug: 'bananovi-mafiny-msk',
    titleUk: 'Бананові мафіни',
    summaryUk:
      'Оригінальні бананові мафіни Memorial Sloan Kettering Cancer Center із грецьким йогуртом, перестиглим бананом і теплими спеціями.',
    category: 'bakery',
    baseServings: 12,
    yieldAmount: 12,
    yieldUnit: 'piece',
    yieldDescriptionUk: '12 мафінів, по одному на порцію.',
    prepMinutes: 0,
    cookMinutes: 25,
    timeNotesUk:
      'Джерело не вказує окремого часу підготовки; випікання триває приблизно 20–25 хвилин.',
    temperatureC: 177,
    ingredients: [
      ingredient('butter', 'Розм’якшене вершкове масло', 0.5, 'cup', 'oils', {
        noteUk: 'Source quantity: 1/2 cup (1 whole stick); розм’якшити.',
      }),
      ingredient('brown-sugar', 'Коричневий цукор', 0.75, 'cup', 'other', {
        state: 'dry',
      }),
      ingredient(
        'greek-yoghurt-plain-unspecified-fat',
        'Натуральний грецький йогурт',
        0.5,
        'cup',
        'dairy',
        { noteUk: 'Жирність джерелом не визначена.' },
      ),
      ingredient('egg', 'Курячі яйця', 2, 'piece', 'eggs', { state: 'raw' }),
      ingredient(
        'banana-overripe-mashed',
        'Перестиглий банан, розім’ятий у пюре',
        0.5,
        'cup',
        'fruits',
        { state: 'mashed' },
      ),
      ingredient('vanilla-extract', 'Ванільний екстракт', 1, 'tsp', 'spices'),
      ingredient(
        'flour-unspecified',
        'Борошно (тип не визначено)',
        2,
        'cup',
        'grains',
        { state: 'dry' },
      ),
      ingredient('baking-powder', 'Розпушувач', 1, 'tsp', 'other', {
        state: 'dry',
      }),
      ingredient('cinnamon-ground', 'Мелена кориця', 0.5, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient('salt', 'Сіль', 0.5, 'tsp', 'spices', { state: 'dry' }),
      ingredient('baking-soda', 'Харчова сода', 0.25, 'tsp', 'other', {
        state: 'dry',
      }),
      ingredient('ginger-ground', 'Мелений імбир', 0.25, 'tsp', 'spices', {
        state: 'dry',
      }),
    ],
    stepsUk: [
      'Розігріти духовку до 350°F (177°C).',
      'Вінчиком змішати розм’якшене вершкове масло, коричневий цукор, натуральний грецький йогурт, яйця, пюре з перестиглого банана та ванільний екстракт.',
      'В окремій мисці вінчиком змішати борошно, розпушувач, мелену корицю, сіль, харчову соду та мелений імбир.',
      'Вмішати бананову суміш у миску із сухими інгредієнтами вінчиком.',
      'Вистелити 12-коміркову форму для мафінів паперовими формочками або пергаментним папером. Рівномірно розподілити тісто між 12 комірками.',
      'Випікати приблизно 20–25 хвилин, доки верхівки не стануть золотистими, а зубочистка, вставлена в центр мафіна, не виходитиме чистою.',
    ],
    technologyNotesUk: [
      'Source-native cup, teaspoon і piece збережено без volume-to-mass conversion.',
      'Generic flour, butter і plain Greek yogurt не звужено до конкретного типу або жирності.',
      'Подвійний endpoint джерела: золотисті верхівки та чиста зубочистка з центра мафіна.',
      'Джерело наводить на порцію: 210 kcal, 29 г вуглеводів, 9 г жиру, 1 г клітковини та 4 г білка.',
    ],
    warningsUk: [
      'Оригінал містить масло, грецький йогурт, яйця, борошно, доданий цукор, корицю та імбир; compatibility не є персональною медичною рекомендацією.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'М’який низьковолокнистий м’якуш допомагає механічно, але запечена скоринка, масло, грецький йогурт, цукор, кориця та імбир потребують індивідуальної переносимості.',
      ],
      [
        'individual_tolerance',
        'Випікання не є смаженням і один мафін задає порцію, але 9 г жиру, масло, молочний продукт і теплі спеції не дають безумовного позитивного статусу.',
      ],
      [
        'not_compatible',
        '9 г жиру разом із твердим маслом, доданим цукром, спеціями та запеченою скоринкою роблять формулу істотно менш нейтральною за наявну поленту, зварену на воді.',
      ],
      [
        'individual_tolerance',
        'Визначена порція на 210 kcal допомагає контролювати кількість, але енергетично щільний мафін із маслом і цукром не є універсально сумісним.',
      ],
      [
        'not_compatible',
        '29 г вуглеводів, 3/4 cup коричневого цукру на batch і рафіноване борошно утворюють концентровану солодку крохмальну формулу.',
      ],
      [
        'compatible',
        'На 12 порцій припадає лише 1/2 tsp солі; немає солоного соусу, бульйону чи сиру, а порція фіксована одним мафіном.',
      ],
      [
        'individual_tolerance',
        'М’який м’якуш і мала порція допомагають, але кориця, імбир, ваніль, жир і солодкість можуть стимулювати індивідуально.',
      ],
      [
        'individual_tolerance',
        'MSK відносить картку до low-fibre і наводить 1 г клітковини на порцію, але молочний продукт, 9 г жиру, цукор, спеції та скоринка не дають автоматичного C під час загострення.',
      ],
      [
        'individual_tolerance',
        'Низька клітковина й контрольована порція можуть підходити в ремісії, тоді як пшениця, яйце, молочний продукт, банан і спеції залежать від особистої переносимості.',
      ],
    ]),
    allergens: ['глютен', 'молоко', 'яйця'],
    lactoseStatus: 'contains',
    sourceIds: ['msk-low-fiber-diet'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-rice-porridge-tamu',
    slug: 'rysova-kasha-tamu',
    titleUk: 'Рисова каша на воді з молоком',
    summaryUk:
      'Оригінальна рисова каша Texas A&M AgriLife Extension із білого рису, води та невеликої кількості нежирного молока.',
    category: 'breakfast',
    baseServings: 8,
    yieldAmount: 8,
    yieldUnit: 'piece',
    yieldDescriptionUk: '8 порцій.',
    prepMinutes: 0,
    cookMinutes: 20,
    timeNotesUk:
      'Джерело не вказує окремого часу підготовки; після закипання є два послідовні етапи по 10 хвилин.',
    ingredients: [
      ingredient('white-rice-unspecified', 'Білий рис', 2, 'cup', 'grains', {
        state: 'dry',
        noteUk: 'Сорт білого рису джерелом не визначено.',
      }),
      ingredient('salt', 'Сіль', 0.5, 'tsp', 'spices', { state: 'dry' }),
      ingredient('water', 'Вода', 8, 'cup', 'other', {
        noteUk: 'Source total: 6 cups на першому етапі та 2 cups на другому.',
      }),
      ingredient('milk-low-fat', 'Нежирне молоко', 0.5, 'cup', 'dairy'),
    ],
    stepsUk: [
      'З’єднати білий рис, сіль і 6 cups води у середній каструлі без кришки та довести до кипіння на середньо-сильному вогні.',
      'Після закипання готувати 10 хвилин, час від часу перемішуючи.',
      'Додати решту 2 cups води та нежирне молоко; готувати ще 10 хвилин, часто перемішуючи.',
    ],
    technologyNotesUk: [
      'Optional 1 tsp sugar або sweetener на порцію та fruit/nut toppings прозоро не входять до обраної source-original гілки.',
      'Source-native cups і teaspoon збережено без volume-to-mass conversion.',
      'Endpoint джерела — завершення двох послідовних 10-хвилинних етапів після доведення суміші до кипіння.',
    ],
    warningsUk: [
      'Оригінал містить коров’яче нежирне молоко; compatibility не є персональною медичною рекомендацією.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'Розварений рафінований рис механічно м’який, але обов’язкове молоко лишається індивідуальним чинником.',
      ],
      [
        'compatible',
        'Варена, не смажена, нежирна формула з малою виміряною кількістю солі та без optional цукру.',
      ],
      [
        'compatible',
        'М’яка каша переважно на воді містить лише 1 tbsp нежирного молока на порцію, без підсмажування, спецій чи доданого жиру.',
      ],
      [
        'individual_tolerance',
        'Точна порція 1/8 допомагає, але рисовий крохмаль усе одно залежить від контексту прийому їжі.',
      ],
      [
        'individual_tolerance',
        'У фіксованій гілці немає доданого цукру, але 1/4 cup сухого білого рису на порцію є концентрованим крохмалем.',
      ],
      [
        'compatible',
        'На порцію припадає лише 1/16 tsp солі, без солоного бульйону чи соусу.',
      ],
      [
        'compatible',
        'Тепла проста варена каша не містить кофеїну, кислоти чи спецій.',
      ],
      [
        'individual_tolerance',
        'Рафінований м’який рис допомагає, але обов’язкове коров’яче молоко з лактозою не дає безумовного C під час загострення.',
      ],
      [
        'compatible',
        'Визначена м’яка низьковолокниста порція без optional цукру й toppings є нейтральною формулою для ремісії.',
      ],
    ]),
    allergens: ['молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['tamu-better-living-basics-rice-porridge'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-scrambly-eggs-muffin-nhs',
    slug: 'yaiechnia-z-bilym-mafinom',
    titleUk: 'Яєчня з м’якими овочами та білим мафіном',
    summaryUk:
      'Оригінальна дитяча порція NHS: яйце, м’які помідори й гриби та смужки підсмаженого білого англійського мафіна.',
    category: 'breakfast',
    baseServings: 1,
    yieldAmount: 1,
    yieldUnit: 'piece',
    yieldDescriptionUk: '1 порція для дитини віком 7–9 місяців.',
    prepMinutes: 5,
    cookMinutes: 10,
    timeNotesUk:
      'Джерело вказує 5 хвилин підготовки та 10 хвилин приготування.',
    ingredients: [
      ingredient('egg', 'Куряче яйце', 1, 'piece', 'eggs', { state: 'raw' }),
      ingredient('milk-whole', 'Жирне молоко', 1, 'tbsp', 'dairy'),
      ingredient('cherry-tomato', 'Помідори чері', 2, 'piece', 'vegetables', {
        noteUk: 'Розрізати на чотири частини.',
      }),
      ingredient('mushroom-unspecified', 'Гриби', 2, 'piece', 'vegetables', {
        noteUk: 'Нарізати; вид джерелом не визначено.',
      }),
      ingredient(
        'vegetable-oil-spread',
        'Спред на рослинній олії',
        1,
        'tsp',
        'oils',
        { noteUk: 'Половина для яйця, решта для мафіна.' },
      ),
      ingredient(
        'yoghurt-plain-full-fat',
        'Натуральний жирний йогурт',
        0.5,
        'tbsp',
        'dairy',
      ),
      ingredient(
        'english-muffin-white',
        'Білий англійський мафін',
        0.333333333333,
        'piece',
        'bakery',
      ),
      ingredient('water', 'Вода', 2, 'tbsp', 'other', {
        noteUk: 'Виміряна технологічна вода для помідорів і грибів.',
      }),
    ],
    stepsUk: [
      'Розбити яйце в миску, додати жирне молоко й збити виделкою.',
      'Налити 2 tbsp води в каструлю, додати помідори та гриби й обережно нагрівати 2–3 хвилини, часто перемішуючи, доки овочі не стануть м’якими; відкласти.',
      'У сковороді з антипригарним покриттям розтопити половину спреду. Додати яйце й перемішувати на малому-середньому вогні 1–2 хвилини, доки яйце не приготується повністю.',
      'Зняти яйце з вогню, вмішати йогурт до гладкої суміші та відкласти.',
      'Злегка підсмажити мафін під грилем, намастити рештою спреду й нарізати смужками; подати з м’якими овочами та яйцем.',
    ],
    technologyNotesUk: [
      'Source context — одна порція для дитини 7–9 місяців; цей контекст збережено.',
      'Точний 1 tsp спреду ділиться навпіл між яйцем і мафіном.',
      'Endpoints джерела: помідори й гриби м’які, яйце повністю приготовлене.',
    ],
    warningsUk: [
      'Для дитячої порції джерело вимагає повністю приготувати яйце.',
      'Рецепт містить яйце, молочні продукти та пшеницю.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'Яйце м’яке, але гриби, помідори, молочні продукти й toast додають змішану текстуру та стимуляцію.',
      ],
      [
        'individual_tolerance',
        'Страва не смажиться у фритюрі, але ціле яйце, жирні молочні продукти й спред не дають безумовного C.',
      ],
      [
        'individual_tolerance',
        'Мала порція й м’яке яйце допомагають, але кілька жирних і молочних компонентів та підсмажений хліб потребують переносимості.',
      ],
      [
        'compatible',
        'Одна фіксована мала порція з яйцем, овочами й лише 1/3 мафіна підтримує контекстний контроль енергії.',
      ],
      [
        'compatible',
        'Контрольована частка хліба, білок і відсутність доданого цукру утворюють визначений змішаний прийом їжі.',
      ],
      [
        'individual_tolerance',
        'Доданої солі немає, але натрій конкретного мафіна джерелом не визначено.',
      ],
      [
        'individual_tolerance',
        'Помідор, гриб і підсмажений компонент можуть стимулювати індивідуально.',
      ],
      [
        'individual_tolerance',
        'М’яке яйце допомагає, але гриби, помідори, молочні продукти й toast не є однаково м’якою формулою для загострення.',
      ],
      [
        'individual_tolerance',
        'Змішаний склад із молочних продуктів, яйця, пшениці й овочів лишається індивідуальним попри малу порцію.',
      ],
    ]),
    allergens: ['глютен', 'молоко', 'яйця'],
    lactoseStatus: 'contains',
    sourceIds: ['nhs-scrambly-eggs-muffin'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-lime-coconut-chicken-msk',
    slug: 'kuriache-file-laim-kokos',
    titleUk: 'Куряче філе з лаймом і кокосовим молоком',
    summaryUk:
      'Оригінальне куряче філе Memorial Sloan Kettering Cancer Center у маринаді з лаймом, кокосовим молоком, соєвим соусом і спеціями.',
    category: 'main',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk: '4 порції.',
    prepMinutes: 0,
    cookMinutes: 0,
    timeNotesUk:
      'Курятину маринують 1–2 години; джерело не вказує повного часу обсмажування.',
    temperatureC: 74,
    ingredients: [
      ingredient(
        'chicken-breast-boneless-skinless',
        'Курячі грудки без кістки та шкіри',
        907.18474,
        'g',
        'poultry',
        {
          state: 'raw',
          noteUk:
            'Source quantity: 2 lb; масу нормалізовано в межах mass family.',
        },
      ),
      ingredient('vegetable-oil', 'Рослинна олія', 3, 'tbsp', 'oils'),
      ingredient('lime', 'Лайм разом із цедрою', 1, 'piece', 'fruits', {
        state: 'whole',
        noteUk: 'Цедра й authored wedges походять з одного виміряного лайма.',
      }),
      ingredient('cumin-ground', 'Мелений кумин', 1, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient('coriander-ground', 'Мелений коріандр', 1.5, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient(
        'soy-sauce-low-sodium',
        'Соєвий соус зі зниженим вмістом натрію',
        2,
        'tbsp',
        'other',
      ),
      ingredient('kosher-salt', 'Кошерна сіль', 1.5, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient('sugar-unspecified', 'Цукор', 2, 'tbsp', 'other', {
        state: 'dry',
        noteUk: 'Вид цукру джерелом не визначено.',
      }),
      ingredient('curry-powder', 'Порошок карі', 2, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient(
        'coconut-milk-unspecified-fat',
        'Кокосове молоко',
        0.5,
        'cup',
        'dairy_alternatives',
        { noteUk: 'Жирність джерелом не визначена.' },
      ),
      ingredient('coriander-fresh', 'Свіжий коріандр', 4, 'tbsp', 'herbs', {
        state: 'raw',
        noteUk: 'Подрібнити для garnish.',
      }),
    ],
    stepsUk: [
      'Відбити курячі грудки між аркушами вощеного паперу до товщини приблизно 1/8 inch.',
      'Змішати курятину з олією, цедрою лайма, кумином, меленим коріандром, соєвим соусом, сіллю, цукром, карі та кокосовим молоком.',
      'Накрити й поставити в холодильник на 1–2 години.',
      'Відокремити курятину від маринаду, зберігши обидві частини.',
      'На гарячій sauté pan, grill pan або чавунній сковороді підрум’янити курятину з обох боків до внутрішньої температури 165°F (74°C).',
      'Перелити маринад у каструлю й довести до кипіння. Зменшити вогонь і кип’ятити на малому вогні 2 хвилини, перемішуючи, щоб не пригорів.',
      'Подати із соусом, подрібненим свіжим коріандром і часточками виміряного лайма.',
    ],
    technologyNotesUk: [
      'Source-native spoon/cup/piece quantities збережено; 2 lb курятини нормалізовано лише в межах mass family до 907.18474 г.',
      'Food-safety endpoints збережено: центр курятини 165°F/74°C, зарезервований сирий маринад доведений до кипіння й simmered 2 хвилини.',
    ],
    warningsUk: [
      'Сирий маринад після контакту з курятиною обов’язково потрібно прокип’ятити й готувати ще 2 хвилини.',
      'Оригінал містить сою, кокосове молоко, сіль, доданий цукор, лайм і спеції; склад не адаптовано.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Лайм, карі, кумин, коріандр, соєвий соус і підрум’янена поверхня суперечать механічно та хімічно м’якому історичному патерну.',
      ],
      [
        'individual_tolerance',
        'Пісна курятина й безпечний endpoint допомагають, але олія, кокосове молоко, кислота та спеції обмежують універсальну сумісність.',
      ],
      [
        'not_compatible',
        'Олія й кокосовий жир, кислота, цукор, соєвий соус, спеції та підрум’янення істотно менш нейтральні за м’яку післягостру формулу.',
      ],
      [
        'compatible',
        'Визначена порція пісного білка й виміряний соус без кляру підтримують контекстне використання.',
      ],
      [
        'individual_tolerance',
        'Доданий цукор виміряний і поділений на порції, але солодкий соус із кокосом та соєю потрібно враховувати в прийомі їжі.',
      ],
      [
        'not_compatible',
        'Кошерна сіль разом із low-sodium соєвим соусом усе одно створюють концентрований натрієвий чинник.',
      ],
      [
        'not_compatible',
        'Карі, кумин, коріандр, лайм і соєвий соус є виразно стимулювальними.',
      ],
      [
        'not_compatible',
        'Підрум’янена курятина з кислотою, спеціями, соєю й кокосовим жиром не є нейтральною формулою для загострення.',
      ],
      [
        'individual_tolerance',
        'Пісний білок може підходити, але лайм, спеції, соя й кокос лишаються особистими тригерами.',
      ],
    ]),
    allergens: ['соя'],
    lactoseStatus: 'lactose_free',
    sourceIds: ['msk-low-fiber-diet'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-easy-chicken-dumplings-myplate',
    slug: 'prostyi-kuriachyi-sup-z-kliotskamy',
    titleUk: 'Простий курячий суп із кльоцками',
    summaryUk:
      'Оригінальний густий курячий суп USDA MyPlate із чотирма кльоцками на дві порції.',
    category: 'soup',
    baseServings: 2,
    yieldAmount: 2,
    yieldUnit: 'piece',
    yieldDescriptionUk:
      '2 порції приблизно по 257 г; 4 кльоцки загалом, по 2 на порцію.',
    prepMinutes: 0,
    cookMinutes: 15,
    timeNotesUk:
      'Джерело не вказує окремого часу підготовки; кльоцки готують під щільно закритою кришкою 15 хвилин.',
    ingredients: [
      ingredient(
        'all-purpose-flour',
        'Пшеничне борошно загального призначення для супу',
        2,
        'tbsp',
        'grains',
        { state: 'dry' },
      ),
      ingredient('water', 'Вода', 2, 'tbsp', 'other'),
      ingredient(
        'chicken-broth-reduced-sodium',
        'Курячий бульйон зі зниженим вмістом натрію',
        1,
        'cup',
        'other',
      ),
      ingredient(
        'cooked-chicken-diced-unspecified',
        'Готова курятина, нарізана кубиками',
        1,
        'cup',
        'poultry',
        {
          state: 'cooked',
          noteUk: 'Частину туші джерелом не визначено.',
        },
      ),
      ingredient(
        'black-pepper-ground',
        'Мелений чорний перець',
        0.0625,
        'tsp',
        'spices',
        {
          state: 'dry',
          noteUk: 'Source quantity: 1 dash, визначений карткою як 1/16 tsp.',
        },
      ),
      ingredient(
        'all-purpose-flour',
        'Пшеничне борошно загального призначення для кльоцок',
        0.333333333333,
        'cup',
        'grains',
        { state: 'dry' },
      ),
      ingredient('baking-powder', 'Розпушувач', 0.5, 'tsp', 'other', {
        state: 'dry',
      }),
      ingredient('salt', 'Сіль для кльоцок', 0.25, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient(
        'milk-fat-free',
        'Знежирене молоко для кльоцок',
        2,
        'tbsp',
        'dairy',
      ),
    ],
    stepsUk: [
      'Вінчиком змішати 2 tbsp борошна для супу з 2 tbsp води до однорідності.',
      'Поступово вмішати курячий бульйон і нагрівати, помішуючи, доки суміш не загусне.',
      'Додати готову нарізану кубиками курятину та 1/16 tsp меленого чорного перцю.',
      'В окремій мисці змішати 1/3 cup борошна для кльоцок, розпушувач і 1/4 tsp солі. Додати знежирене молоко та перемішати.',
      'Сформувати рівно чотири столові ложки тіста й викласти їх на курячу суміш, що злегка кипить.',
      'Щільно накрити кришкою та готувати на слабкому вогні 15 хвилин, не піднімаючи кришку.',
      'Розділити на дві порції, по дві кльоцки на кожну.',
    ],
    technologyNotesUk: [
      'Optional 1/4 tsp солі для супу прямо опущено; обов’язкові 1/4 tsp солі для кльоцок збережено.',
      'Source-native tbsp, cup і tsp збережено без mass-to-volume conversion.',
      '257 г — опублікована приблизна маса однієї порції, а не точна маса всього batch або окремої кльоцки.',
      'Джерело наводить на порцію: 237 kcal, 4 г жиру, 24 г вуглеводів, 1 г клітковини, 26 г білка та 789 мг натрію.',
    ],
    warningsUk: [
      'Оригінал містить пшеницю, молоко, готовий бульйон, сіль і чорний перець; compatibility не є персональною медичною рекомендацією.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'М’які варені курятина й кльоцки та 1 г клітковини допомагають механічно, але пшениця, молоко, бульйон і чорний перець не дають безумовного C.',
      ],
      [
        'compatible',
        'Пісна готова курятина, знежирене молоко, відсутність смаження та приготування під кришкою утворюють нежирний непідрум’янений суп.',
      ],
      [
        'individual_tolerance',
        'М’який нежирний метод допомагає, але готовий бульйон, тісто з рафінованого борошна, молоко й перець роблять страву менш нейтральною за наявні сумісні формули простої поленти та рису.',
      ],
      [
        'compatible',
        'Визначена порція на 237 kcal із 26 г білка та 4 г жиру підтримує контекстне порціонування без жирного соусу.',
      ],
      [
        'compatible',
        'Фіксовані 24 г вуглеводів, 26 г білка та відсутність доданого цукру утворюють відтворюваний змішаний прийом їжі.',
      ],
      [
        'not_compatible',
        'Опубліковані 789 мг натрію на порцію є істотним натрієвим навантаженням попри бульйон зі зниженим вмістом натрію та опущену необов’язкову сіль для супу.',
      ],
      [
        'individual_tolerance',
        'М’яка тепла текстура допомагає, але приправи бульйону та чорний перець лишаються стимулювальними чинниками.',
      ],
      [
        'individual_tolerance',
        'Низька клітковина й м’яка текстура допомагають, але пшениця, обов’язкове молоко, готовий бульйон і перець не дають обґрунтованого C під час загострення.',
      ],
      [
        'individual_tolerance',
        'Пісна курятина й м’яка текстура можуть підходити, тоді як пшениця, молоко, бульйон і перець лишаються чинниками індивідуальної переносимості.',
      ],
    ]),
    allergens: ['глютен', 'молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['myplate-easy-chicken-dumplings'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-baked-stuffed-chicken-spinach-goat-cheese-bwh',
    slug: 'zapechena-kuriacha-hrudka-zi-shpynatom-i-koziachym-syrom',
    titleUk: 'Запечена куряча грудка зі шпинатом і козячим сиром',
    summaryUk:
      'Оригінальна фарширована куряча грудка Brigham and Women’s Hospital зі шпинатом, цибулею та козячим сиром.',
    category: 'main',
    baseServings: 2,
    yieldAmount: 2,
    yieldUnit: 'piece',
    yieldDescriptionUk: '2 порції, по одній курячій грудці масою 6 oz.',
    prepMinutes: 0,
    cookMinutes: 20,
    timeNotesUk:
      'Джерело не вказує окремого часу підготовки; після підрум’янення грудки запікають приблизно 20 хвилин.',
    temperatureC: 74,
    ingredients: [
      ingredient(
        'chicken-breast-boneless-skinless',
        'Курячі грудки без кістки та шкіри',
        340.19424,
        'g',
        'poultry',
        {
          state: 'raw',
          noteUk:
            'Source quantity: 2 грудки по 6 oz; загальну масу нормалізовано в межах mass family.',
        },
      ),
      ingredient('goat-cheese', 'Козячий сир', 28.34952, 'g', 'dairy', {
        noteUk: 'Source quantity: 1 oz.',
      }),
      ingredient('spinach', 'Молодий шпинат', 85.04856, 'g', 'vegetables', {
        state: 'raw',
        noteUk: 'Source quantity: 3 oz.',
      }),
      ingredient(
        'onion-yellow',
        'Нарізана ріпчаста цибуля',
        0.125,
        'cup',
        'vegetables',
        { state: 'raw' },
      ),
      ingredient(
        'mrs-dash-seasoning-unspecified',
        'Суміш приправ Mrs. Dash',
        1,
        'tsp',
        'spices',
        { state: 'dry', noteUk: 'Варіант суміші джерелом не визначено.' },
      ),
      ingredient('olive-oil', 'Оливкова олія', 2, 'tsp', 'oils'),
    ],
    stepsUk: [
      'Розігріти духовку до 375°F (приблизно 190°C). Відбити курячі грудки між шарами плівки до товщини 1/4 inch.',
      'Пасерувати шпинат і цибулю в 1 tsp оливкової олії та охолодити до кімнатної температури.',
      'Ретельно змішати шпинат із козячим сиром.',
      'Викласти начинку в центр грудок і скласти курятину поверх начинки.',
      'Нагріти решту 1 tsp оливкової олії на середньому вогні, покласти грудки швом донизу та швидко підрум’янити зверху й знизу.',
      'Завершити приготування в духовці при 375°F приблизно 20 хвилин, доки внутрішня температура не досягне 165°F (74°C).',
    ],
    technologyNotesUk: [
      'Source-native 6 oz, 1 oz і 3 oz нормалізовано лише в межах mass family за чинним точним коефіцієнтом 28.34952 г/oz.',
      'Дві чайні ложки олії розподілено за source sequence: 1 tsp для шпинату й цибулі та 1 tsp для підрум’янення курятини.',
    ],
    warningsUk: [
      'Курятина має досягти внутрішньої температури 165°F (74°C).',
      'Оригінал містить козячий сир, цибулю, шпинат, приправу й підрум’янення; склад не адаптовано.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Ціла підрум’янена фарширована грудка зі шпинатом, цибулею, сиром і приправою не є механічно щадною паровою або пюреподібною формулою.',
      ],
      [
        'individual_tolerance',
        'Пісна птиця й виміряна олія допомагають, але підрум’янення, козячий сир, цибуля та приправа не дають безумовного C.',
      ],
      [
        'not_compatible',
        'Грудка 6 oz із підрум’яненням, сиром, шпинатом і цибулею істотно менш нейтральна за чинні м’які нежирні C-формули.',
      ],
      [
        'compatible',
        'Фіксована порція пісного білка, лише 1 tsp олії та 1/2 oz сиру на порцію утворюють відтворювану помірно жирну основну страву без цілі схуднення.',
      ],
      [
        'compatible',
        'Формула не має доданого цукру або крохмалю й містить фіксовану порцію білка.',
      ],
      [
        'individual_tolerance',
        'Доданої солі немає, але натрій козячого сиру й конкретного варіанта Mrs. Dash джерелом не визначено.',
      ],
      [
        'individual_tolerance',
        'Цибуля, proprietary seasoning, підрум’янена поверхня й козячий сир можуть стимулювати попри ніжну середину.',
      ],
      [
        'not_compatible',
        'Ціле підрум’янене м’ясо, шпинат, цибуля, сир і приправа не підтримують безумовний статус під час активного загострення.',
      ],
      [
        'individual_tolerance',
        'Пісна курятина може підходити, тоді як шпинат, цибуля, сир і приправа лишаються індивідуальними чинниками.',
      ],
    ]),
    allergens: ['молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['bwh-baked-stuffed-chicken-spinach-goat-cheese'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-creamy-mashed-potatoes-ahs',
    slug: 'vershkove-kartopliane-piure',
    titleUk: 'Вершкове картопляне пюре',
    summaryUk:
      'Оригінальне картопляне пюре Alberta Health Services, приготоване у вершках із сухим знежиреним молоком і чедером.',
    category: 'side',
    baseServings: 3,
    yieldAmount: 3,
    yieldUnit: 'piece',
    yieldDescriptionUk: '3 порції по 1 cup (250 мл / 268 г).',
    prepMinutes: 0,
    cookMinutes: 40,
    timeNotesUk:
      'Окремого часу підготовки немає; джерело вказує 10 хвилин нагрівання та приблизно 30 хвилин під кришкою.',
    ingredients: [
      ingredient(
        'skim-milk-powder',
        'Сухе знежирене молоко',
        0.25,
        'cup',
        'dairy',
        {
          state: 'dry',
        },
      ),
      ingredient(
        'half-and-half-cream',
        'Вершки half-and-half',
        1,
        'cup',
        'dairy',
      ),
      ingredient(
        'potato-medium',
        'Середні картоплини',
        3,
        'piece',
        'vegetables',
        {
          state: 'peeled',
          noteUk: 'Очистити й нарізати кубиками.',
        },
      ),
      ingredient('salt', 'Сіль', 0.5, 'tsp', 'spices', { state: 'dry' }),
      ingredient(
        'black-pepper-ground',
        'Мелений чорний перець',
        0.125,
        'tsp',
        'spices',
        {
          state: 'dry',
        },
      ),
      ingredient(
        'cheddar-cheese-grated-unspecified',
        'Тертий сир чедер',
        0.25,
        'cup',
        'dairy',
      ),
    ],
    stepsUk: [
      'У каструлі з товстим дном змішати сухе знежирене молоко з невеликою частиною виміряних вершків до однорідної пасти.',
      'Додати решту вершків, картоплю, сіль і чорний перець.',
      'Нагрівати на слабкому вогні 10 хвилин, часто перемішуючи.',
      'Накрити й тушкувати на слабкому вогні, часто перемішуючи, приблизно 30 хвилин до м’якості картоплі.',
      'Розім’яти картоплю та посипати тертим чедером.',
    ],
    technologyNotesUk: [
      'Усі cup, piece і tsp збережено source-native без mass↔volume conversion.',
      'Опубліковано на порцію: 300 kcal, 12 г жиру, 7 г насиченого жиру, 40 г вуглеводів, 2 г клітковини, 10 г білка та 450 мг натрію.',
    ],
    warningsUk: [
      'Оригінал містить вершки, сухе молоко, чедер, сіль і чорний перець; склад не адаптовано.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'Гладке пюре допомагає механічно, але концентровані молочні продукти, 2 г клітковини й перець потребують переносимості.',
      ],
      [
        'not_compatible',
        'Half-and-half, сухе молоко, чедер і 7 г насиченого жиру на порцію роблять оригінальну формулу надто жирною для безумовного C.',
      ],
      [
        'not_compatible',
        'Жирні вершки й сир несумісні з консервативним нежирним критичним baseline попри гладку текстуру.',
      ],
      [
        'not_compatible',
        'Side на 300 kcal із вершками, сиром і 12 г жиру не є безумовно легкою за енергією формулою.',
      ],
      [
        'individual_tolerance',
        'Фіксовані 40 г вуглеводів відомі, але концентрована картопляна порція потребує контексту прийому їжі та глікемії.',
      ],
      [
        'not_compatible',
        '450 мг натрію та 7 г насиченого жиру в одній порції блокують безумовний серцево-судинний C.',
      ],
      [
        'individual_tolerance',
        'М’яка тепла текстура допомагає, але перець і насичені сиром та вершками компоненти лишаються індивідуальними стимуляторами.',
      ],
      [
        'individual_tolerance',
        'Очищена гладка картопля має сприятливу текстуру, але значна кількість молочних продуктів, жиру та 2 г клітковини не дають flare C.',
      ],
      [
        'individual_tolerance',
        'Картопля може підходити, тоді як переносимість лактози, жирних вершків і сиру лишається індивідуальною.',
      ],
    ]),
    allergens: ['молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['ahs-creamy-mashed-potatoes'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-sweet-potato-leek-soup-msk',
    slug: 'sup-piure-z-batatu-i-poreiu',
    titleUk: 'Суп-пюре з батату й порею',
    summaryUk:
      'Оригінальний гладкий суп Memorial Sloan Kettering із батату, порею, цибулі та часнику на воді й овочевому бульйоні.',
    category: 'soup',
    baseServings: 6,
    yieldAmount: 6,
    yieldUnit: 'piece',
    yieldDescriptionUk: '6 порцій.',
    prepMinutes: 0,
    cookMinutes: 0,
    timeNotesUk:
      'Джерело не вказує повного часу: часник пасерують 30 секунд, рідину готують 5–10 хвилин, готовий суп — ще 5 хвилин.',
    ingredients: [
      ingredient('olive-oil', 'Оливкова олія', 2, 'tbsp', 'oils'),
      ingredient(
        'garlic-clove',
        'Подрібнений часник',
        2,
        'tbsp',
        'vegetables',
        {
          state: 'raw',
        },
      ),
      ingredient(
        'onion-yellow',
        'Тонко нарізана ріпчаста цибуля',
        0.333333333333,
        'cup',
        'vegetables',
        {
          state: 'raw',
        },
      ),
      ingredient('leek', 'Подрібнений порей', 3, 'tbsp', 'vegetables', {
        state: 'raw',
        noteUk: 'Лише білі та світло-зелені частини.',
      }),
      ingredient('water', 'Вода', 5, 'cup', 'other'),
      ingredient(
        'vegetable-stock-unspecified',
        'Овочевий бульйон',
        0.5,
        'cup',
        'other',
        {
          noteUk: 'Вміст натрію джерелом не визначено.',
        },
      ),
      ingredient(
        'sweet-potato-medium-steamed',
        'Середній батат, приготований на парі',
        1,
        'piece',
        'vegetables',
        {
          state: 'cooked',
        },
      ),
    ],
    stepsUk: [
      'Нагріти оливкову олію у великій каструлі на середньому вогні. Додати часник і пасерувати до аромату приблизно 30 секунд.',
      'Додати цибулю та порей і пасерувати до прозорості.',
      'Додати воду й овочевий бульйон, довести до кипіння, зменшити вогонь і готувати на слабкому кипінні приблизно 5–10 хвилин.',
      'Зняти з вогню й охолодити. Збити суміш із цибулею в блендері до однорідності та повернути в каструлю.',
      'Окремо подрібнити батат у блендері до гладкого пюре, додати в каструлю й перемішати.',
      'Знову довести до кипіння, зменшити вогонь і готувати на слабкому кипінні 5 хвилин.',
    ],
    technologyNotesUk: [
      'Optional pumpkin-flavoured oil є лише serving suggestion і не входить до формули або закупівель.',
      'Jarred/canned sweet potato є альтернативою; production фіксує primary fresh medium steamed sweet potato.',
      'Опубліковано на порцію: 80 kcal, 4 г жиру, 9 г вуглеводів, 1 г клітковини, 3 г цукрів і 65 мг натрію.',
    ],
    warningsUk: [
      'Блендування не видаляє клітковину; оригінал містить часник, цибулю, порей і готовий бульйон без адаптацій.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'Гладка низьковолокниста текстура допомагає, але часник, цибуля, порей і бульйон не дають безумовного bowel-sparing C.',
      ],
      [
        'individual_tolerance',
        'Низький жир і відсутність важких молочних продуктів допомагають, але пасеровані alliums і готовий бульйон лишаються чинниками переносимості.',
      ],
      [
        'individual_tolerance',
        'Лише 4 г жиру й гладка текстура допомагають, але три alliums, клітковина батату та бульйон менш нейтральні за чинні №5п C-формули.',
      ],
      [
        'compatible',
        'Фіксована порція на 80 kcal із 4 г жиру є відтворюваним легким супом без вершків або доданого цукру.',
      ],
      [
        'compatible',
        'Фіксовані 9 г вуглеводів і 3 г цукрів без доданого підсолоджувача дають мале аудоване вуглеводне навантаження.',
      ],
      [
        'compatible',
        'Опубліковані 65 мг натрію й виміряна ненасичена олія підтримують низьконатрієву фіксовану порцію.',
      ],
      [
        'individual_tolerance',
        'Часник, цибуля, порей і бульйон лишаються стимулювальними попри гладку теплу текстуру.',
      ],
      [
        'individual_tolerance',
        'Блендування не видаляє 1 г клітковини; три alliums і бульйон лишаються індивідуальними flare-чинниками.',
      ],
      [
        'individual_tolerance',
        'Гладкий готовий батат може підходити, тоді як переносимість alliums і бульйону лишається індивідуальною.',
      ],
    ]),
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['msk-sweet-potato-leek-soup'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-easy-perfectly-poached-chicken-breast-ada',
    slug: 'nizhno-prypushchena-kuriacha-hrudka',
    titleUk: 'Ніжно припущена куряча грудка',
    summaryUk:
      'Оригінальна куряча грудка American Diabetes Association, припущена в бульйоні з овочами й ароматичними спеціями.',
    category: 'main',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk: '4 порції, по одній курячій грудці масою 4 oz.',
    prepMinutes: 5,
    cookMinutes: 20,
    temperatureC: 74,
    ingredients: [
      ingredient(
        'chicken-broth-reduced-sodium',
        'Курячий бульйон зі зниженим вмістом натрію',
        4,
        'cup',
        'other',
      ),
      ingredient(
        'onion-yellow',
        'Середня ріпчаста цибулина',
        1,
        'piece',
        'vegetables',
        { state: 'raw', noteUk: 'Розрізати на чотири частини.' },
      ),
      ingredient('carrot', 'Середні морквини', 2, 'piece', 'vegetables', {
        state: 'raw',
        noteUk: 'Нарізати.',
      }),
      ingredient('celery-stalk', 'Стебла селери', 2, 'piece', 'vegetables', {
        state: 'raw',
        noteUk: 'Нарізати.',
      }),
      ingredient('garlic-clove', 'Зубчики часнику', 3, 'piece', 'vegetables', {
        state: 'raw',
        noteUk: 'Розчавити.',
      }),
      ingredient('bay-leaf', 'Лавровий лист', 1, 'piece', 'spices', {
        state: 'dry',
      }),
      ingredient('kosher-salt', 'Кошерна сіль', 0.5, 'tsp', 'spices', {
        state: 'dry',
      }),
      ingredient(
        'black-pepper-ground',
        'Мелений чорний перець',
        0.5,
        'tsp',
        'spices',
        { state: 'dry' },
      ),
      ingredient(
        'chicken-breast-boneless-skinless',
        'Курячі грудки без кістки та шкіри',
        4,
        'piece',
        'poultry',
        {
          state: 'raw',
          noteUk:
            'Кожна грудка має published serving mass 4 oz; масу не перетворено на computational quantity.',
        },
      ),
    ],
    stepsUk: [
      'У великій каструлі з’єднати курячий бульйон, цибулю, моркву, селеру, часник, лавровий лист, кошерну сіль і чорний перець.',
      'Нагріти бульйон на середньому вогні до слабкого кипіння.',
      'Покласти курячі грудки в каструлю та переконатися, що вони повністю занурені в бульйон.',
      'Зменшити вогонь до слабкого, накрити каструлю й готувати 15–20 хвилин, доки внутрішня температура курятини не досягне 165°F (74°C).',
      'Вийняти готові грудки з бульйону й залишити відпочити на кілька хвилин.',
      'Нарізати грудки скибками або розібрати двома виделками на волокна.',
    ],
    technologyNotesUk: [
      'Published yield: 4 servings; serving size — 1 chicken breast (4 oz). Count і serving mass не перетворено на подвійну computational quantity.',
      'Бульйон, овочі та спеції є повною measured poaching formula, а не serving suggestion.',
      'Опубліковано на порцію: 180 kcal, 3 г жиру, 8 г вуглеводів, 2 г клітковини, 27 г білка та 420 мг натрію.',
    ],
    warningsUk: [
      'Курятина має досягти внутрішньої температури 165°F (74°C).',
      'Оригінал містить готовий бульйон, цибулю, часник, селеру, лавр і перець; склад не адаптовано.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'Ніжне припускання й можливість подрібнити допомагають, але ціла білкова порція та настій цибулі, часнику, селери й перцю не є безумовно нейтральною протертою формулою.',
      ],
      [
        'individual_tolerance',
        'Пісна грудка й 3 г жиру сприятливі, проте ароматний комерційний бульйон, часник і перець лишаються чинниками переносимості.',
      ],
      [
        'individual_tolerance',
        'Нежирна припущена курка має сприятливий напрям, але ціла грудка 4 oz, бульйон, alliums і перець не відповідають консервативному C baseline без адаптації.',
      ],
      [
        'compatible',
        'Фіксована пісна порція на 180 kcal і 3 г жиру без смаження утворює відтворювану легку основну страву без цілі схуднення.',
      ],
      [
        'compatible',
        'Фіксовані 8 г вуглеводів і 1 г доданого цукру при 27 г білка дають контрольоване навантаження без солодкої або борошняної основи.',
      ],
      [
        'individual_tolerance',
        '420 мг натрію на одну грудку та склад конкретного бульйону зі зниженим вмістом натрію не підтримують безумовний C.',
      ],
      [
        'individual_tolerance',
        'М’яка волога курка допомагає, але часник, цибуля, селера, лавр і перець можуть стимулювати індивідуально.',
      ],
      [
        'individual_tolerance',
        'Ніжна нежирна курка сприятлива за текстурою, однак 2 г клітковини у published analysis та настій alliums, селери й перцю не дають unconditional flare C.',
      ],
      [
        'individual_tolerance',
        'Пісна курятина може підходити, а бульйон, часник, цибуля, селера й перець лишаються індивідуальними чинниками.',
      ],
    ]),
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['ada-easy-perfectly-poached-chicken-breast'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-white-rice-vegetables-illinois-extension',
    slug: 'bilyi-rys-iz-tsybuleiu-ta-chasnykom',
    titleUk: 'Білий рис із цибулею та часником',
    summaryUk:
      'Оригінальний довгозернистий білий рис University of Illinois Extension із пасерованою цибулею та часником.',
    category: 'side',
    baseServings: 6,
    yieldAmount: 6,
    yieldUnit: 'piece',
    yieldDescriptionUk: '6 порцій по 1/2 cup.',
    prepMinutes: 0,
    cookMinutes: 0,
    timeNotesUk:
      'Джерело не вказує окремого cook time: рис готують під кришкою 15 хвилин і витримують ще 15 хвилин без нагрівання; optional vegetables потребують додаткових 5 хвилин.',
    ingredients: [
      ingredient('vegetable-oil', 'Рослинна олія', 0.5, 'tbsp', 'oils'),
      ingredient(
        'onion-yellow',
        'Середня ріпчаста цибулина',
        0.5,
        'piece',
        'vegetables',
        { state: 'raw', noteUk: 'Нарізати.' },
      ),
      ingredient('garlic-clove', 'Подрібнений часник', 1, 'tsp', 'vegetables', {
        state: 'raw',
      }),
      ingredient(
        'rice-long-grain-white-dry',
        'Довгозернистий білий рис',
        1,
        'cup',
        'grains',
        { state: 'dry' },
      ),
      ingredient('water', 'Гаряча вода', 2, 'cup', 'other'),
      ingredient('salt', 'Сіль', 0.5, 'tsp', 'spices', { state: 'dry' }),
    ],
    stepsUk: [
      'У середній каструлі нагріти рослинну олію та пасерувати цибулю, часник і сухий рис.',
      'Додати гарячу воду й сіль та довести до повного кипіння.',
      'Накрити й готувати на слабкому кипінні 15 хвилин, не перемішуючи.',
      'За бажання додати 1/2 cup свіжої або замороженої кукурудзи, горошку, моркви чи перцю, знову накрити й готувати ще 5 хвилин.',
      'Відкрити каструлю, один раз повністю перевернути рис, знову накрити та вимкнути нагрівання.',
      'Витримати під кришкою 15 хвилин перед подаванням.',
    ],
    technologyNotesUk: [
      'Source-explicit optional 1/2 cup fresh/frozen corn, peas, carrots or peppers має відкриту product branch і source-faithfully не входить до fixed computational formula.',
      'Serving volume 1/2 cup описує одну з шести порцій і не є додатковою ingredient quantity.',
      'Опубліковано на порцію: 140 kcal, 0.5 г жиру, 30 г вуглеводів, 1 г клітковини та 200 мг натрію.',
    ],
    warningsUk: [
      'Оригінальна fixed base містить пасеровану цибулю та часник; склад не адаптовано.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'М’який білий рис має щадну основу, але пасеровані цибуля й часник та непротерті зерна не дають unconditional mechanically gentle C.',
      ],
      [
        'individual_tolerance',
        'Жиру лише 0.5 г, проте пасерована ароматична основа з цибулі й часнику потребує переносимості.',
      ],
      [
        'individual_tolerance',
        'Рафінований рис і мала жирність сприятливі, але пасеровані цибуля й часник відрізняють формулу від нейтральної Rice Porridge TAMU; gap не закрито.',
      ],
      [
        'compatible',
        '140 kcal, 0.5 г жиру й фіксована порція 1/2 cup утворюють відтворюваний помірний гарнір.',
      ],
      [
        'individual_tolerance',
        '30 г вуглеводів на гарнір потребують контексту всього прийому їжі та глікемії, попри відсутність доданого цукру.',
      ],
      [
        'compatible',
        'Фіксовані 200 мг натрію й мінімум жиру в опублікованій порції підтримують контрольований side result.',
      ],
      [
        'individual_tolerance',
        'Теплий м’який рис допомагає, але пасеровані цибуля й часник можуть бути стимулювальними.',
      ],
      [
        'individual_tolerance',
        '1 г клітковини й м’який рафінований рис є promising, однак цибуля, часник і пасерування не утворюють unconditional flare formula.',
      ],
      [
        'individual_tolerance',
        'Білий рис може підходити, а пасеровані alliums лишаються особистим чинником.',
      ],
    ]),
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['illinois-extension-white-rice-vegetables'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-steamed-cod-nmfs',
    slug: 'triska-na-pari-pid-tyskom',
    titleUk: 'Тріска на парі під тиском',
    summaryUk:
      'Оригінальне філе тріски NMFS, приготоване з водою та сіллю на парі під тиском.',
    category: 'main',
    baseServings: 6,
    yieldAmount: 6,
    yieldUnit: 'piece',
    yieldDescriptionUk: '6 порцій із 2 lb філе тріски.',
    prepMinutes: 0,
    cookMinutes: 8,
    timeNotesUk:
      'Джерело не публікує окремого часу підготовки; готування — рівно 8 хвилин при 15 lb pressure, після чого тиск має повернутися до нуля.',
    ingredients: [
      ingredient('cod-fillet', 'Філе тріски', 907.18474, 'g', 'fish', {
        state: 'fillet',
        noteUk:
          'Source quantity 2 lb; точна repository-approved конверсія NIST: 907.18474 г.',
      }),
      ingredient('salt', 'Сіль', 1, 'tsp', 'spices', { state: 'dry' }),
      ingredient('water', 'Окріп', 1, 'cup', 'other'),
    ],
    stepsUk: [
      'Посипати філе тріски сіллю з обох боків.',
      'Налити 1 cup окропу в скороварку й покласти рибу на решітку над водою.',
      'Закрити скороварку та дати парі виходити з вентиляційної трубки, щоб випустити все повітря.',
      'Готувати на парі 8 хвилин при тиску 15 lb.',
      'Дочекатися, доки тиск повернеться до нуля, і лише тоді відкрити скороварку.',
      'Подати гарячі цілі приготовані філе; запропонований соус не входить до формули.',
    ],
    technologyNotesUk: [
      '2 lb збережено у traceability note й нормалізовано лише до exact 907.18474 г за NIST.',
      '15 lb у кроці є source-native pressure, а не маса інгредієнта.',
      'Повний pressure-release endpoint є частиною оригінального процесу.',
    ],
    warningsUk: [
      'Не відкривати скороварку, доки тиск повністю не повернеться до нуля.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'Пісна парова риба сприятлива, але білкова порція потребує індивідуального ниркового плану.',
      ],
      [
        'compatible',
        'Пісна тріска, волога пара, без смаження, жиру, кислоти й спецій.',
      ],
      [
        'compatible',
        'Пісна біла риба на водяній парі без доданого жиру, клітковини чи кислоти.',
      ],
      [
        'compatible',
        'Немає смаження або доданого жиру; порція білка визначена.',
      ],
      ['compatible', 'Формула не містить вуглеводів або доданого цукру.'],
      [
        'individual_tolerance',
        'Риба та виміряна сіль потребують узгодження з індивідуальною межею натрію.',
      ],
      [
        'compatible',
        'Волога пісна риба без екстрактивного соусу, спецій або смаження.',
      ],
      [
        'compatible',
        'М’який вологий білок без рослинної клітковини, молока, жиру чи спецій.',
      ],
      [
        'compatible',
        'Щадна проста формула не має загального blocker для ремісії.',
      ],
    ]),
    allergens: ['риба'],
    lactoseStatus: 'lactose_free',
    sourceIds: ['nmfs-fishery-leaflet-269-steamed-cod'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-arrowroot-gruel-boland',
    slug: 'ridka-kasha-z-arorutu',
    titleUk: 'Рідка каша з ароруту',
    summaryUk:
      'Оригінальна гладка каша Mary A. Boland з ароруту, води й молока, проціджена перед подаванням.',
    category: 'soup',
    baseServings: 1,
    yieldAmount: 1,
    yieldUnit: 'piece',
    yieldDescriptionUk: '1 невелика порція за one-person context джерела.',
    prepMinutes: 0,
    cookMinutes: 20,
    timeNotesUk:
      'Джерело не публікує окремого часу підготовки; арорут кип’ятять рівно 20 хвилин, потім із молоком лише доводять до точки кипіння.',
    ingredients: [
      ingredient('arrowroot-starch-dry', 'Сухий арорут', 1, 'tbsp', 'grains', {
        state: 'dry',
      }),
      ingredient('salt', 'Сіль', 0.25, 'tsp', 'spices', {
        state: 'dry',
        noteUk: 'Source quantity 1 saltspoon; 1 saltspoon = 0.25 tsp.',
      }),
      ingredient('sugar-granulated', 'Цукор-пісок', 1, 'tsp', 'other', {
        state: 'dry',
        noteUk:
          'Source wording: 1 scant teaspoon; не округляти до heaped measure.',
      }),
      ingredient('water', 'Гаряча вода', 1, 'cup', 'other'),
      ingredient('milk-unspecified', 'Молоко', 1, 'cup', 'dairy', {
        state: 'raw',
        noteUk: 'Жирність джерелом не визначена.',
      }),
      ingredient('water', 'Холодна вода', 2, 'tbsp', 'other'),
    ],
    stepsUk: [
      'Змочити арорут, цукор і сіль у 2 tbsp холодної води.',
      'Влити 1 cup гарячої води, постійно помішуючи.',
      'Кип’ятити 20 хвилин.',
      'Додати молоко й довести суміш лише до точки кипіння.',
      'Процідити й одразу подати.',
    ],
    technologyNotesUk: [
      'Historical 1 saltspoon доказово нормалізовано як 0.25 tsp за таблицею 4 saltspoonfuls = 1 teaspoonful; це не adaptation.',
      'Cinnamon, nutmeg, lemon і sherry є окремими source variations та не входять до fixed formula.',
      'Structured cookMinutes відображає точну 20-minute boil; milk-to-boiling-point stage та endpoint авторитетно збережені у кроках.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'Молоко й додана сіль потребують індивідуального узгодження білка, мінералів і натрію.',
      ],
      [
        'compatible',
        'Проціджений гладкий крохмаль, варіння, помірний цукор і без доданого жиру чи спецій.',
      ],
      [
        'compatible',
        'Дрібний крохмаль повністю проціджують; немає грубої клітковини або доданого жиру.',
      ],
      [
        'compatible',
        'Немає смаження або доданого жиру; молоко є єдиним внутрішнім джерелом жиру.',
      ],
      [
        'individual_tolerance',
        'Молочні вуглеводи й scant teaspoon цукру потребують індивідуального глікемічного плану.',
      ],
      [
        'individual_tolerance',
        'Навіть виміряна historical saltspoon потребує індивідуального натрієвого ліміту.',
      ],
      [
        'compatible',
        'Тепла проціджена м’яка страва без скоринки або сильних приправ.',
      ],
      [
        'individual_tolerance',
        'Текстура сприятлива, але повна cup молока під час загострення може переноситися індивідуально.',
      ],
      [
        'compatible',
        'Проціджена low-residue texture і фіксовані м’які інгредієнти не мають загального blocker.',
      ],
    ]),
    allergens: ['молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['boland-handbook-invalid-cooking'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-oyster-tea-no-1-boland',
    slug: 'protsidzhenyi-ustrychnyi-vidvar',
    titleUk: 'Проціджений устричний відвар',
    summaryUk:
      'Оригінальний повністю проціджений Oyster-Tea No. 1 Mary A. Boland зі свіжих устриць, води й солі.',
    category: 'soup',
    baseServings: 1,
    yieldAmount: 1,
    yieldUnit: 'piece',
    yieldDescriptionUk: '1 невелика порція за one-person context джерела.',
    prepMinutes: 0,
    cookMinutes: 5,
    timeNotesUk:
      'Джерело не публікує окремого часу підготовки; після повільного доведення до кипіння відвар кипить на слабкому вогні рівно 5 хвилин.',
    ingredients: [
      ingredient('oyster-fresh', 'Свіжі устриці', 8, 'piece', 'fish', {
        state: 'raw',
        noteUk:
          'Дрібно посікти; count-based quantity не перетворювати на mass.',
      }),
      ingredient('water', 'Холодна вода', 1, 'cup', 'other'),
      ingredient('salt', 'Сіль', 0.125, 'tsp', 'spices', {
        state: 'dry',
        noteUk: 'Source quantity 1/2 saltspoon; 1/2 saltspoon = 0.125 tsp.',
      }),
    ],
    stepsUk: [
      'Відібрати 8 свіжих устриць і дрібно посікти їх.',
      'Перекласти устриці в каструлю з 1 cup холодної води.',
      'Повільно довести воду до точки кипіння.',
      'Варити на слабкому вогні 5 хвилин.',
      'Повністю процідити рідину в миску, додати виміряну сіль і подати гарячою.',
    ],
    technologyNotesUk: [
      'Historical 1/2 saltspoon доказово нормалізовано як 0.125 tsp за таблицею 4 saltspoonfuls = 1 teaspoonful; це не adaptation.',
      'Small piece of dry toast або toasted cream-cracker є explicitly optional та не входить до computational formula.',
      'Structured cookMinutes зберігає exact 5-minute simmer; повільне доведення до кипіння й повне проціджування лишаються у кроках.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'Вісім устриць утворюють концентровану shellfish/mineral порцію для індивідуального ниркового плану.',
      ],
      [
        'individual_tolerance',
        'Проціджування щадне, але устричні екстрактивні речовини не дають безумовної сумісності.',
      ],
      [
        'individual_tolerance',
        'Без жиру й клітковини, проте концентрований устричний відвар є екстрактивною рідиною.',
      ],
      ['compatible', 'Немає смаження або доданого жиру.'],
      ['compatible', 'Немає вуглеводів або доданого цукру.'],
      [
        'individual_tolerance',
        'Устриці мають власний натрій, а формула також містить сіль.',
      ],
      [
        'individual_tolerance',
        'Концентрований seafood extract не дає unconditional C попри гладку рідку форму.',
      ],
      [
        'compatible',
        'Повністю проціджена безклітковинна рідина без молока, жиру, alliums або garnish.',
      ],
      [
        'compatible',
        'Фіксована проціджена формула не має загального blocker для ремісії.',
      ],
    ]),
    allergens: ['молюски'],
    lactoseStatus: 'lactose_free',
    sourceIds: ['boland-handbook-invalid-cooking'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-quick-grits-quaker',
    slug: 'shvydka-kasha-z-homini',
    titleUk: 'Швидка каша з гоміні',
    summaryUk:
      'Оригінальна чотирипорційна водяна формула Quaker Quick Grits без optional salt і serving suggestions.',
    category: 'breakfast',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk: '4 порції.',
    prepMinutes: 0,
    cookMinutes: 7,
    timeNotesUk:
      'Джерело не відокремлює prep time; structured 7 хвилин є верхньою межею published 5–7-minute window, а повний діапазон і endpoint «до загустіння» збережено в кроці.',
    ingredients: [
      ingredient(
        'quaker-quick-grits-dry',
        'Суха крупа Quaker Quick Grits',
        1,
        'cup',
        'grains',
        { state: 'dry' },
      ),
      ingredient('water', 'Вода', 4, 'cup', 'other'),
    ],
    stepsUk: [
      'Довести 4 cups води до активного кипіння.',
      'Повільно всипати Quick Grits у киплячу воду, помішуючи.',
      'Зменшити вогонь до середньо-слабкого та накрити.',
      'Готувати 5–7 хвилин або до загустіння, час від часу помішуючи.',
      'Зняти з вогню.',
    ],
    technologyNotesUk: [
      'Published optional 1/4 tsp salt source-faithfully виключено; milk, butter, cheese, gravy та milk/sugar є serving suggestions.',
      'Quick Grits — окрема branded processed identity з власним 5–7-minute process; її не замінено cornmeal, polenta або old-fashioned grits.',
      'Повний 5–7-minute window та until-thickened endpoint є авторитетними; integer cookMinutes не замінює source wording.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'compatible',
        'Водяна рафінована hominy-крупа без доданих солі або жиру й із визначеною порцією.',
      ],
      ['compatible', 'Гладка варена крупа без жиру, кислоти або приправ.'],
      [
        'compatible',
        'Дрібний водяний крохмаль і гладкий загущений endpoint відповідають plain-polenta logic.',
      ],
      ['compatible', 'Немає доданого жиру або смаження.'],
      [
        'individual_tolerance',
        'Рафінований кукурудзяний крохмаль потребує індивідуального вуглеводного плану.',
      ],
      [
        'compatible',
        'Optional salt виключено; водяна формула не має доданого натрію.',
      ],
      ['compatible', 'М’яка тепла каша без подразнювальних приправ.'],
      [
        'compatible',
        'Гладка рафінована крупа без молока, жиру, грубої клітковини, насіння чи garnish.',
      ],
      [
        'compatible',
        'Проста гладка формула не має загального blocker для ремісії.',
      ],
    ]),
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['quaker-quick-grits'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-old-fashioned-standard-grits-quaker',
    slug: 'klasychna-kasha-z-homini',
    titleUk: 'Класична каша з гоміні',
    summaryUk:
      'Оригінальна чотирипорційна водяна формула Quaker Old Fashioned Standard Grits без optional salt.',
    category: 'breakfast',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk: '4 порції.',
    prepMinutes: 0,
    cookMinutes: 20,
    timeNotesUk:
      'Джерело не відокремлює prep time; structured 20 хвилин є верхньою межею published 15–20-minute window, а повний діапазон і endpoint «до загустіння» збережено в кроці.',
    ingredients: [
      ingredient(
        'quaker-old-fashioned-standard-grits-dry',
        'Суха крупа Quaker Old Fashioned Standard Grits',
        1,
        'cup',
        'grains',
        { state: 'dry' },
      ),
      ingredient('water', 'Вода', 4, 'cup', 'other'),
    ],
    stepsUk: [
      'Довести 4 cups води до активного кипіння.',
      'Повільно всипати Old Fashioned Standard Grits у киплячу воду, помішуючи.',
      'Зменшити вогонь до слабкого та накрити.',
      'Готувати 15–20 хвилин або до загустіння, час від часу помішуючи.',
      'Зняти з вогню.',
    ],
    technologyNotesUk: [
      'Published optional 1/4 tsp salt source-faithfully виключено.',
      'Old Fashioned Standard Grits — окрема branded processed identity з власним 15–20-minute process; її не замінено cornmeal, polenta або quick grits.',
      'Повний 15–20-minute window та until-thickened endpoint є авторитетними; integer cookMinutes не замінює source wording.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'compatible',
        'Водяна рафінована hominy-крупа без доданих солі або жиру й із визначеною порцією.',
      ],
      ['compatible', 'Гладка варена крупа без жиру, кислоти або приправ.'],
      [
        'compatible',
        'Дрібний водяний крохмаль і гладкий загущений endpoint відповідають plain-polenta logic.',
      ],
      ['compatible', 'Немає доданого жиру або смаження.'],
      [
        'individual_tolerance',
        'Рафінований кукурудзяний крохмаль потребує індивідуального вуглеводного плану.',
      ],
      [
        'compatible',
        'Optional salt виключено; водяна формула не має доданого натрію.',
      ],
      ['compatible', 'М’яка тепла каша без подразнювальних приправ.'],
      [
        'compatible',
        'Гладка рафінована крупа без молока, жиру, грубої клітковини, насіння чи garnish.',
      ],
      [
        'compatible',
        'Проста гладка формула не має загального blocker для ремісії.',
      ],
    ]),
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['quaker-old-fashioned-standard-grits'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-boiled-potatoes-act',
    slug: 'vidvarena-ochyshchena-kartoplia',
    titleUk: 'Відварена очищена картопля',
    summaryUk:
      'Оригінальна очищена картопля ACT Government, відварена у воді до повної м’якості.',
    category: 'side',
    baseServings: 2,
    yieldAmount: 2,
    yieldUnit: 'piece',
    yieldDescriptionUk: '2 порції з 3 середніх картоплин.',
    prepMinutes: 0,
    cookMinutes: 15,
    timeNotesUk:
      'Джерело не відокремлює prep time; structured 15 хвилин є approximate summary source wording «around 15 minutes», а завершення контролює endpoint «until soft through».',
    ingredients: [
      ingredient(
        'potato-medium',
        'Середні картоплини',
        3,
        'piece',
        'vegetables',
        {
          state: 'peeled',
          noteUk: 'Очистити й розрізати кожну на чотири частини.',
        },
      ),
      ingredient('water', 'Холодна вода', 1, 'l', 'other'),
    ],
    stepsUk: [
      'Покласти очищені й розрізані на чотири частини картоплини у велику каструлю та залити 1 litre холодної води.',
      'Довести до кипіння, потім зменшити вогонь.',
      'Варити на слабкому кипінні приблизно 15 хвилин, доки картопля не стане м’якою наскрізь.',
      'Обережно відцідити через сито.',
    ],
    technologyNotesUk: [
      'Картопля лишається source-native count-based quantity: 3 medium pieces; масу з serving information не виведено.',
      'Approximate wording around 15 minutes і endpoint until soft through збережено без false precision.',
    ],
    dietCompatibility: auditedCompatibility([
      ['compatible', 'Очищена картопля без солі, молока або білкових добавок.'],
      [
        'compatible',
        'М’які відварені четвертинки без смаження, жиру або спецій.',
      ],
      [
        'compatible',
        'Очищена, відварена у воді й м’яка картопля без шкірки, жиру або приправ.',
      ],
      ['compatible', 'Метод не містить доданого жиру.'],
      [
        'individual_tolerance',
        'Півтори середні картоплини на порцію потребують індивідуального вуглеводного плану.',
      ],
      [
        'compatible',
        'Формула не містить доданої солі або іншого джерела натрію.',
      ],
      ['compatible', 'М’який вологий гарнір без скоринки або спецій.'],
      [
        'compatible',
        'Шкірку видалено; текстура м’яка, low-residue, без молока або жиру.',
      ],
      [
        'compatible',
        'Проста м’яка формула не має загального blocker для ремісії.',
      ],
    ]),
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['act-mixing-bowl-healthy-recipes'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-black-bean-burgers-chipotle-ketchup-mayo',
    slug: 'burhery-z-chornoi-kvasoli-z-ketchupom-chypotle',
    titleUk: 'Бургери з чорної квасолі з кетчупом чипотле',
    summaryUk:
      'Оригінальні бургери Mayo Clinic із чорної квасолі, коричневого рису й пекану з повною формулою кетчупу чипотле та всіма toppings.',
    category: 'main',
    baseServings: 6,
    yieldAmount: 6,
    yieldUnit: 'piece',
    yieldDescriptionUk:
      '6 готових бургерів: по одній котлеті з булочкою, toppings і кетчупом.',
    prepMinutes: 0,
    cookMinutes: 70,
    timeNotesUk:
      'Джерело не публікує окремого prep/total time. Structured 70 хвилин є верхньою межею найдовшого 60–70-minute bean stage; окремі приблизно 5, 4, 3 і 7–9-minute stages та їхні endpoints повністю збережено у кроках.',
    ingredients: [
      ingredient(
        'black-beans-dry',
        'Суха чорна квасоля',
        1.25,
        'cup',
        'vegetables',
        {
          state: 'drained',
          noteUk:
            'Перебрати, промити, замочити на ніч і відцідити; 1 1/4 cups є dry source quantity.',
        },
      ),
      ingredient('water', 'Вода', 3, 'cup', 'other'),
      ingredient('bay-leaf', 'Лавровий лист', 1, 'piece', 'spices', {
        state: 'dry',
      }),
      ingredient('tomato-roma', 'Помідори Roma', 2, 'piece', 'vegetables', {
        state: 'peeled',
        noteUk: 'Очистити від шкірки й насіння та нарізати кубиками.',
      }),
      ingredient('onion-yellow', 'Жовта цибулина', 1, 'piece', 'vegetables', {
        state: 'raw',
        noteUk: 'Нарізати; половина для кетчупу, половина для котлет.',
      }),
      ingredient('garlic-clove', 'Зубчики часнику', 4, 'piece', 'vegetables', {
        state: 'raw',
        noteUk: 'Подрібнити; половина для кетчупу, половина для котлет.',
      }),
      ingredient('tomato-paste', 'Томатна паста', 1, 'tbsp', 'vegetables'),
      ingredient('wine-vinegar', 'Винний оцет', 1, 'tbsp', 'other'),
      ingredient(
        'chipotle-chili-adobo',
        'Перець чипотле в соусі адобо',
        1,
        'piece',
        'spices',
        {
          noteUk: 'Подрібнити; identity не замінювати generic chilli.',
        },
      ),
      ingredient('cumin-ground', 'Мелений кумин', 1.75, 'tsp', 'spices', {
        state: 'dry',
        noteUk: '3/4 tsp у кетчуп і 1 tsp у котлети.',
      }),
      ingredient('salt', 'Сіль', 0.5, 'tsp', 'spices', {
        state: 'dry',
        noteUk: '1/4 tsp у кетчуп і 1/4 tsp до обсмажених овочів.',
      }),
      ingredient('canola-oil', 'Канолова олія', 1.5, 'tbsp', 'oils', {
        noteUk: '1/2 tbsp для овочів і 1 tbsp для котлет.',
      }),
      ingredient(
        'bell-pepper-red',
        'Червоний солодкий перець',
        0.5,
        'piece',
        'vegetables',
        {
          state: 'raw',
          noteUk: 'Видалити насіння й нарізати.',
        },
      ),
      ingredient(
        'brown-rice-cooked',
        'Готовий коричневий рис',
        0.5,
        'cup',
        'grains',
        {
          state: 'cooked',
        },
      ),
      ingredient('pecan', 'Горіхи пекан', 0.25, 'cup', 'other', {
        state: 'raw',
        noteUk: 'Подрібнити.',
      }),
      ingredient('green-onion-top', 'Зелена цибуля', 1, 'piece', 'herbs', {
        state: 'raw',
        noteUk: 'Тонко нарізати.',
      }),
      ingredient('egg', 'Куряче яйце', 1, 'piece', 'eggs', {
        state: 'raw',
        noteUk: 'Злегка збити.',
      }),
      ingredient(
        'whole-grain-breadcrumbs-fresh',
        'Свіжі цільнозернові хлібні крихти',
        0.75,
        'cup',
        'bakery',
      ),
      ingredient(
        'whole-grain-hamburger-bun',
        'Цільнозернові булочки для бургерів',
        6,
        'piece',
        'bakery',
      ),
      ingredient(
        'tomato-slice',
        'Скибочки помідора',
        6,
        'piece',
        'vegetables',
        { state: 'raw' },
      ),
      ingredient(
        'red-onion-slice',
        'Скибочки червоної цибулі',
        6,
        'piece',
        'vegetables',
        { state: 'raw' },
      ),
      ingredient(
        'bibb-lettuce-leaf',
        'Листки салату Bibb',
        3,
        'piece',
        'vegetables',
        {
          state: 'raw',
          noteUk: 'Кожен лист розрізати навпіл, щоб отримати 6 половинок.',
        },
      ),
    ],
    stepsUk: [
      'Перебрати й промити суху чорну квасолю, замочити її на ніч, а потім відцідити.',
      'У великій каструлі з’єднати квасолю, 3 cups води й лавровий лист, довести на сильному вогні до кипіння, зменшити вогонь, частково накрити та варити 60–70 хвилин до м’якості. Відцідити й викинути лавровий лист.',
      'Поки вариться квасоля, з’єднати помідори Roma, половину жовтої цибулі, половину часнику, томатну пасту, винний оцет, чипотле, 3/4 tsp кумину й 1/4 tsp солі. Довести до кипіння, зменшити вогонь до середнього та варити без кришки, час від часу помішуючи, приблизно 5 хвилин, доки рідина не випарується, а соус не загусне. Відставити охолоджуватися.',
      'У сковороді нагріти 1/2 tbsp канолової олії на середньому вогні. Додати решту жовтої цибулі й пасерувати приблизно 4 хвилини до м’якості та прозорості. Додати червоний перець і решту часнику та пасерувати приблизно 3 хвилини до початку розм’якшення. Вмішати 1/4 tsp солі, перекласти в миску й охолодити, сковороду залишити.',
      'У кухонному комбайні з’єднати відціджену квасолю, обсмажені овочі, готовий коричневий рис, пекан, зелену цибулю й решту 1 tsp кумину. Кількома імпульсами переробити на грубе пюре, вмішати збите яйце та хлібні крихти. Сформувати 6 котлет завтовшки приблизно 3/4 inch.',
      'У тій самій сковороді нагріти решту 1 tbsp канолової олії на середньо-сильному вогні. Готувати котлети, перевернувши один раз, загалом 7–9 хвилин, доки обидва боки добре підрум’яняться, а середина повністю прогріється.',
      'Покласти кожну котлету в цільнозернову булочку та додати по 1 скибочці помідора, 1 скибочці червоної цибулі, 1/2 листка Bibb і порції кетчупу чипотле.',
    ],
    technologyNotesUk: [
      'Повна source formula містить sauce і всі toppings; їх не вилучено з computational ingredients або compatibility.',
      'Bounded 60–70 і 7–9-minute windows, approximate 5/4/3-minute stages, once-turned instruction та tender/thick/translucent/browned/heated-through endpoints збережено без midpoint.',
    ],
    warningsUk: [
      'Квасоля, горіхи, цільнозернові крихти, чипотле, оцет і сирі toppings оцінені в повній compatibility formula; статус не є персональною рекомендацією.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Квасоля, цільнозернові крихти, горіхи, сирі toppings і чипотле суперечать механічному та хімічному щадінню.',
      ],
      [
        'individual_tolerance',
        'Рослинний білок корисний, але смаження, горіхи, чилі, оцет і сирий garnish залежать від переносимості.',
      ],
      [
        'not_compatible',
        '10 г клітковини, 12 г жиру та гостра кисла повна формула не є консервативною після гострого стану.',
      ],
      [
        'individual_tolerance',
        'Бургер із булочкою та соусом має 432 ккал і потребує індивідуального енергетичного порціонування.',
      ],
      [
        'individual_tolerance',
        '64 г вуглеводів і поєднання булочки з квасолею потребують індивідуального розподілу.',
      ],
      [
        'individual_tolerance',
        '538 мг натрію на повний бургер не дають безумовної сумісності.',
      ],
      [
        'individual_tolerance',
        'Чипотле, часник, оцет і підрум’янена котлета можуть стимулювати.',
      ],
      [
        'not_compatible',
        'Квасоля, цільнозернові компоненти, пекан і сирі овочі мають високу залишковість.',
      ],
      [
        'individual_tolerance',
        'Клітковину, спеції, жир і сирі toppings у ремісії вводять лише за індивідуальною переносимістю.',
      ],
    ]),
    allergens: ['яйця', 'горіхи', 'глютен'],
    lactoseStatus: 'unknown',
    sourceIds: ['mayo-black-bean-burgers-chipotle-ketchup'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-watermelon-cooler-medlineplus',
    slug: 'kavunovyi-napii-z-apelsynovym-sokom',
    titleUk: 'Кавуновий напій з апельсиновим соком',
    summaryUk:
      'Оригінальний двокомпонентний Watermelon Cooler Food Hero, опублікований MedlinePlus: кавун без насіння й апельсиновий сік.',
    category: 'drink',
    baseServings: 3,
    yieldAmount: 3,
    yieldUnit: 'piece',
    yieldDescriptionUk: '3 порції по 1 cup (194 г).',
    prepMinutes: 5,
    cookMinutes: 0,
    timeNotesUk: 'Джерело публікує prep/total 5 хвилин і cook time 0 хвилин.',
    ingredients: [
      ingredient(
        'watermelon-seedless-prepared',
        'Кавун кубиками без насіння',
        3,
        'cup',
        'fruits',
        {
          state: 'raw',
          noteUk:
            'Насіння видалити; serving volume не використано як ingredient quantity.',
        },
      ),
      ingredient('orange-juice', 'Апельсиновий сік', 0.5, 'cup', 'fruits'),
    ],
    stepsUk: [
      'Покласти 3 cups кавуна без насіння та 1/2 cup апельсинового соку в блендер і щільно закрити кришкою.',
      'Збити до повністю однорідної гладкої консистенції та випити одразу.',
      'Залишки поставити в холодильник не пізніше ніж через 2 години.',
    ],
    technologyNotesUk: [
      'Примітка джерела, що сік двох апельсинів дає приблизно 1/2 cup, не створює другої ingredient quantity або conversion.',
      'Воду, цукор, лід, garnish чи інші компоненти не додано.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'Сирий blended fruit і сік не є класичною вареною щадною їжею.',
      ],
      [
        'compatible',
        'Двокомпонентний напій без жиру, алкоголю або доданого цукру.',
      ],
      [
        'individual_tolerance',
        'Апельсинова кислотність і фруктові цукри залежать від переносимості після гострого стану.',
      ],
      ['compatible', 'Порція має 70 ккал і не містить доданих цукру або жиру.'],
      [
        'individual_tolerance',
        '16 г природних цукрів на cup потребують індивідуального вуглеводного розподілу.',
      ],
      ['compatible', 'Напій має 0 мг натрію і 0 г жиру.'],
      [
        'individual_tolerance',
        'Холодні сирі фрукти й цитрус можуть переноситися не всіма.',
      ],
      [
        'compatible',
        'Гладкий напій без насіння має 1 г клітковини на порцію й не містить твердого residue.',
      ],
      [
        'compatible',
        'Простий фруктовий напій без доданого цукру не має загального blocker для ремісії.',
      ],
    ]),
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['medlineplus-watermelon-cooler'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-mini-apple-banana-muffins-nhs',
    slug: 'mini-mafiny-z-yablukom-i-bananom',
    titleUk: 'Мінімафіни з яблуком і бананом',
    summaryUk:
      'Оригінальні мінімафіни NHS Healthier Families з очищеним яблуком, розім’ятим бананом і фіксованою lower-fat base.',
    category: 'bakery',
    baseServings: 12,
    yieldAmount: 12,
    yieldUnit: 'piece',
    yieldDescriptionUk: '12 мінімафінів.',
    prepMinutes: 20,
    cookMinutes: 25,
    timeNotesUk:
      'Published summary: prep 20 хвилин, cook 25 хвилин. Source step має bounded bake window 20–25 хвилин; structured cookMinutes зберігає published summary/верхню межу, а повний range і endpoint лишаються у кроці.',
    temperatureC: 200,
    ingredients: [
      ingredient(
        'all-purpose-flour',
        'Пшеничне борошно загального призначення',
        150,
        'g',
        'grains',
        { state: 'dry' },
      ),
      ingredient('baking-powder', 'Розпушувач', 1.5, 'tsp', 'other', {
        state: 'dry',
      }),
      ingredient('sugar-caster', 'Дрібний цукор', 50, 'g', 'other', {
        state: 'dry',
      }),
      ingredient('milk-low-fat', 'Напівзнежирене молоко', 100, 'ml', 'dairy'),
      ingredient('egg', 'Куряче яйце', 1, 'piece', 'eggs', { state: 'raw' }),
      ingredient('vanilla-extract', 'Ванільний екстракт', 1, 'tsp', 'spices', {
        optional: true,
        noteUk: 'Source прямо позначає vanilla extract optional.',
      }),
      ingredient(
        'spread-lower-fat',
        'Спред зі зниженим вмістом жиру',
        40,
        'g',
        'oils',
        {
          noteUk: 'Розтопити.',
        },
      ),
      ingredient('apple', 'Середнє яблуко', 1, 'piece', 'fruits', {
        state: 'peeled',
        noteUk: 'Очистити, видалити серцевину й нарізати.',
      }),
      ingredient('banana-medium', 'Середній банан', 1, 'piece', 'fruits', {
        state: 'mashed',
        noteUk: 'Розім’яти.',
      }),
      ingredient(
        'mixed-spice-or-cinnamon-ground',
        'Мелена суміш спецій або мелена кориця',
        0.5,
        'tsp',
        'spices',
        {
          state: 'dry',
          optional: true,
          noteUk:
            'Source-authored optional choice: mixed spice або cinnamon; жодну гілку не зроблено required.',
        },
      ),
    ],
    stepsUk: [
      'Розігріти духовку до 200°C (вентилятор 180°C, gas mark 6) і поставити 12 паперових формочок у форму для булочок.',
      'Просіяти борошно й розпушувач у миску, вмішати цукор і, за бажанням, 1/2 tsp меленої суміші спецій або меленої кориці.',
      'В окремій посудині вінчиком збити молоко, яйце, optional vanilla extract і розтоплений lower-fat spread.',
      'Додати рідку суміш до сухої, покласти нарізане очищене яблуко й розім’ятий банан. Перемішати лише до поєднання, не вимішуючи надмірно.',
      'Розподілити тісто між 12 паперовими формочками й випікати 20–25 хвилин, доки мафіни не піднімуться та не стануть золотистими.',
      'Обережно вийняти мафіни разом із паперовими формочками та повністю охолодити на решітці.',
    ],
    technologyNotesUk: [
      'Vanilla extract і 1/2 tsp mixed-spice-or-cinnamon choice лишаються optional та за замовчуванням не входять до shopping.',
      'Для заморожування source радить повністю охолодити мафіни, покласти в freezer bag і витиснути якомога більше повітря.',
      'Paper cases є process equipment, а не food ingredient; вигаданої greasing quantity немає.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'Очищені фрукти й дрібне борошно сприяють м’якості, але baked crumb і жир залежать від переносимості.',
      ],
      [
        'compatible',
        'Lower-fat spread, напівзнежирене молоко та випікання замість смаження.',
      ],
      [
        'individual_tolerance',
        'Фруктові цукри й spread роблять використання після гострого стану індивідуальним.',
      ],
      ['compatible', 'Один мінімафін має визначену порцію 99 ккал.'],
      [
        'individual_tolerance',
        '16,2 г вуглеводів і 6,3 г цукрів потребують індивідуального розподілу.',
      ],
      ['compatible', '0,2 г солі на мафін і виміряні lower-fat ingredients.'],
      [
        'individual_tolerance',
        'Солодка випічка та шматочки фруктів можуть переноситися не всіма.',
      ],
      [
        'compatible',
        '0,7 г клітковини, очищене яблуко, розім’ятий банан і рафіноване борошно дають м’яку low-residue порцію.',
      ],
      [
        'compatible',
        'Мала м’яка порція й фіксована формула не мають загального blocker для ремісії.',
      ],
    ]),
    allergens: ['глютен', 'молоко', 'яйця'],
    lactoseStatus: 'contains',
    sourceIds: ['nhs-mini-apple-banana-muffins'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-watermelon-cranberry-agua-fresca-mayo',
    slug: 'kavunovo-zhuravlynna-agua-freska',
    titleUk: 'Кавуново-журавлинна аґуа-фреска',
    summaryUk:
      'Оригінальна проціджена agua fresca Mayo Clinic із кавуна без насіння, підсолодженого фруктами журавлинного соку та свіжого лайма.',
    category: 'drink',
    baseServings: 6,
    yieldAmount: 6,
    yieldUnit: 'piece',
    yieldDescriptionUk: '6 порцій приблизно по 3/4 cup.',
    prepMinutes: 0,
    cookMinutes: 0,
    timeNotesUk:
      'Джерело не публікує числового prep/cook time; structured fields лишаються 0, а source endpoint «охолодити до дуже холодного стану» збережено без вигаданої тривалості.',
    ingredients: [
      ingredient(
        'watermelon-seedless-prepared',
        'Кавун без насіння, без шкірки, кубиками',
        7,
        'cup',
        'fruits',
        {
          state: 'raw',
          noteUk:
            'Source-primary 2 1/2 lb і source-authored equivalent about 7 cups; використано лише опублікований cup equivalent, не власну mass-volume conversion.',
        },
      ),
      ingredient(
        'cranberry-juice-fruit-sweetened',
        'Підсолоджений фруктами журавлинний сік або нектар',
        1,
        'cup',
        'fruits',
      ),
      ingredient('lime-juice-fresh', 'Свіжий сік лайма', 0.25, 'cup', 'fruits'),
      ingredient('lime', 'Лайм', 1, 'piece', 'fruits', {
        state: 'raw',
        noteUk: 'Розрізати на 6 скибочок для шести порцій.',
      }),
    ],
    stepsUk: [
      'Покласти підготовлений кавун у блендер або кухонний комбайн і збити до однорідності.',
      'Пропустити кавунове пюре через дрібне сито над мискою, щоб повністю видалити м’якоть і зробити сік прозорішим.',
      'Перелити проціджений сік у великий глечик, додати журавлинний і свіжий лаймовий соки та перемішати.',
      'Поставити в холодильник і охолодити до дуже холодного стану.',
      'Розлити в охолоджені високі склянки й прикрасити кожну однією з 6 скибочок лайма.',
    ],
    technologyNotesUk: [
      'Published serving size about 3/4 cup збережено у yieldDescriptionUk; false-precision total volume з шести порцій не обчислено.',
      'Ingredient watermelon використовує source-authored about-7-cup equivalent до source-primary 2 1/2 lb; serving size не перетворено на ingredient quantity.',
      'Воду не додано: Mayo прямо описує цю версію як undiluted.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'Сирий кислий фруктовий напій не є класичною вареною щадною їжею.',
      ],
      ['compatible', 'Проціджений безалкогольний напій не містить жиру.'],
      [
        'individual_tolerance',
        'Журавлинна та лаймова кислотність і фруктові цукри лишаються індивідуальними.',
      ],
      ['compatible', 'Порція має 84 ккал і не містить доданих цукру або жиру.'],
      [
        'individual_tolerance',
        '20 г вуглеводів на порцію потребують індивідуального розподілу.',
      ],
      ['compatible', 'Напій має 9 мг натрію й не містить жиру.'],
      [
        'individual_tolerance',
        'Терпкий холодний напій може стимулювати в окремих користувачів.',
      ],
      [
        'compatible',
        'Source-tagged low-fibre напій без насіння проходить крізь дрібне сито й має 1 г клітковини.',
      ],
      [
        'compatible',
        'Проціджений фруктовий напій не має загального blocker для ремісії.',
      ],
    ]),
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['mayo-watermelon-cranberry-agua-fresca'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-tofu-bok-choy-mayo',
    slug: 'tofu-z-bok-choi',
    titleUk: 'Тофу з бок-чой',
    summaryUk:
      'Оригінальна основна страва Mayo Clinic із запеченого твердого тофу в соусі хойсін і бейбі бок-чой на парі.',
    category: 'main',
    baseServings: 4,
    yieldAmount: 4,
    yieldUnit: 'piece',
    yieldDescriptionUk:
      '4 тарілки: по 2 трикутники тофу та 2 половинки бейбі бок-чой.',
    prepMinutes: 0,
    cookMinutes: 15,
    timeNotesUk:
      'Джерело не публікує окремих prep/cook totals. Structured cookMinutes зберігає верхню межу найдовшого 10–15-minute baking stage; 10 хвилин пресування та паралельні 6–8 хвилин готування на парі лишаються у кроках.',
    ingredients: [
      ingredient(
        'tofu-firm-drained',
        'Твердий тофу, відціджений',
        1,
        'lb',
        'dairy_alternatives',
        { state: 'drained' },
      ),
      ingredient('hoisin-sauce', 'Соус хойсін', 2, 'tbsp', 'other'),
      ingredient('rice-vinegar', 'Рисовий оцет', 2, 'tbsp', 'other'),
      ingredient(
        'brown-sugar',
        'Щільно утрамбований коричневий цукор',
        1,
        'tbsp',
        'other',
      ),
      ingredient(
        'soy-sauce-low-sodium',
        'Соєвий соус зі зниженим вмістом натрію',
        1,
        'tbsp',
        'other',
      ),
      ingredient('dijon-mustard', 'Діжонська гірчиця', 1, 'tsp', 'spices'),
      ingredient(
        'chili-garlic-sauce',
        'Чилі-часниковий соус',
        0.5,
        'tsp',
        'spices',
      ),
      ingredient('garlic-clove', 'Зубчик часнику', 1, 'piece', 'vegetables', {
        state: 'raw',
        noteUk: 'Подрібнити.',
      }),
      ingredient(
        'baby-bok-choy-head',
        'Головки бейбі бок-чой',
        4,
        'piece',
        'vegetables',
        { state: 'raw', noteUk: 'Розрізати навпіл.' },
      ),
      ingredient('sesame-oil', 'Кунжутна олія', 1, 'tsp', 'oils'),
    ],
    stepsUk: [
      'Розігріти духовку до 450°F. Розрізати тофу вздовж на 4 скибки, а кожну скибку — на 2 трикутники.',
      'Покласти трикутники тофу на тарілку, накрити plastic wrap, зверху поставити другу тарілку й важкий вантаж; залишити на 10 хвилин.',
      'У малій мисці вінчиком змішати соус хойсін, рисовий оцет, щільно утрамбований коричневий цукор, соєвий соус, діжонську гірчицю, чилі-часниковий соус і подрібнений часник.',
      'Розподілити одну третину суміші в довгастій формі для запікання. Відцідити тофу, викласти трикутники у форму й покрити рештою суміші.',
      'Запікати 10–15 хвилин, доки тофу повністю прогріється.',
      'Поки тофу запікається, довести до кипіння 1 inch води у великій каструлі з кошиком для пароварки. Додати бок-чой, накрити й готувати на парі 6–8 хвилин до м’якості.',
      'Перекласти бок-чой на тарілку й скропити кунжутною олією. На кожну з 4 тарілок подати по 2 половинки бок-чой і 2 трикутники тофу.',
    ],
    technologyNotesUk: [
      'Plastic wrap, тарілки, вантаж, форма, каструля та steamer basket є обладнанням і не входять до food ingredients.',
      '1 inch boiling water є невиміряним process water для пароварки й не входить до shopping.',
      'One-third sauce split, паралельне steaming і точне plating збережено без адаптації.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Цілий бок-чой, часник, чилі-часниковий соус і оцет не відповідають суворо щадній формулі.',
      ],
      [
        'individual_tolerance',
        'Запікання й пара допомагають, але соєві соуси, allium і гострота залежать від переносимості.',
      ],
      [
        'not_compatible',
        'Волокниста зелень і гостро-кислий соус не є post-acute sparing food.',
      ],
      [
        'compatible',
        'Визначена рослинна основна страва має 145 ккал і 5 г жиру на порцію.',
      ],
      [
        'individual_tolerance',
        'Хойсін і коричневий цукор потребують вуглеводного контексту.',
      ],
      [
        'individual_tolerance',
        '456 мг натрію з хойсіну й соєвого соусу не дають unconditional compatibility.',
      ],
      [
        'individual_tolerance',
        'Чилі, часник, оцет і зелень можуть стимулювати.',
      ],
      [
        'not_compatible',
        'Ціла листова зелень, чилі й allium не є low-residue під час загострення.',
      ],
      [
        'individual_tolerance',
        'Соя, зелень і гострий соус у ремісії залежать від переносимості.',
      ],
    ]),
    allergens: ['соя', 'кунжут', 'гірчиця'],
    lactoseStatus: 'lactose_free',
    sourceIds: ['mayo-tofu-bok-choy'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-quinoa-risotto-arugula-parmesan-mayo',
    slug: 'rizoto-z-kinoa-rukoloiu-ta-parmezanom',
    titleUk: 'Ризото з кіноа, руколою та пармезаном',
    summaryUk:
      'Оригінальна основна страва Mayo Clinic із кіноа, руколою, морквою, свіжими шіїтаке та пармезаном.',
    category: 'main',
    baseServings: 6,
    yieldAmount: 6,
    yieldUnit: 'cup',
    yieldDescriptionUk: '6 порцій приблизно по 1 cup.',
    prepMinutes: 0,
    cookMinutes: 12,
    timeNotesUk:
      'Джерело не публікує окремих prep/cook totals. Structured cookMinutes зберігає найдовший приблизно 12-minute timed stage, не складаючи 4 + 1 + 12 + 2 хвилини у вигаданий exact total; усі стадії й endpoints є у кроках.',
    ingredients: [
      ingredient('olive-oil', 'Оливкова олія', 1, 'tbsp', 'oils'),
      ingredient('onion-yellow', 'Жовта цибулина', 0.5, 'piece', 'vegetables', {
        state: 'raw',
        noteUk: 'Нарізати; source equivalent — приблизно 1/2 cup.',
      }),
      ingredient('garlic-clove', 'Зубчик часнику', 1, 'piece', 'vegetables', {
        state: 'raw',
        noteUk: 'Подрібнити.',
      }),
      ingredient('quinoa-dry', 'Кіноа', 1, 'cup', 'grains', {
        state: 'dry',
        noteUk: 'Добре промити.',
      }),
      ingredient(
        'vegetable-stock-reduced-salt',
        'Овочевий stock або broth зі зниженим вмістом натрію',
        2.25,
        'cup',
        'other',
        { noteUk: 'Source-authored stock-or-broth wording збережено.' },
      ),
      ingredient('arugula-fresh', 'Свіжа рукола', 2, 'cup', 'vegetables', {
        state: 'raw',
        noteUk: 'Видалити стебла й нарізати.',
      }),
      ingredient('carrot', 'Мала морква', 1, 'piece', 'vegetables', {
        state: 'peeled',
        noteUk: 'Очистити й дрібно натерти.',
      }),
      ingredient(
        'shiitake-fresh',
        'Свіжі гриби шіїтаке',
        0.5,
        'cup',
        'vegetables',
        { state: 'raw', noteUk: 'Тонко нарізати.' },
      ),
      ingredient('parmesan-grated', 'Тертий пармезан', 0.25, 'cup', 'dairy'),
      ingredient('salt', 'Сіль', 0.25, 'tsp', 'spices', { state: 'dry' }),
      ingredient(
        'black-pepper-ground',
        'Свіжомелений чорний перець',
        0.25,
        'tsp',
        'spices',
        { state: 'dry' },
      ),
    ],
    stepsUk: [
      'У великій каструлі нагріти оливкову олію на середньому вогні. Додати цибулю й готувати приблизно 4 хвилини до м’якості та прозорості.',
      'Додати подрібнений часник і добре промиту кіноа; готувати приблизно 1 хвилину, час від часу помішуючи й не даючи часнику підрум’янитися.',
      'Додати stock або broth і довести до кипіння. Зменшити вогонь до слабкого та варити приблизно 12 хвилин, доки кіноа стане майже ніжною при надкушуванні, але лишатиметься трохи твердою в центрі; суміш має залишатися бульйонною.',
      'Вмішати руколу, моркву та свіжі шіїтаке й варити ще приблизно 2 хвилини, доки зерна кіноа не зміняться з білих на прозорі.',
      'Вмішати пармезан, приправити відміряними сіллю та чорним перцем і подати негайно.',
    ],
    technologyNotesUk: [
      'Published serving size «about 1 cup» лишається approximate; точний total volume не виведено.',
      'Source-authored low-sodium vegetable stock-or-broth identity збережено без вибору однієї назви.',
      'Не вигадано prep duration, total time або mass conversions для кіноа, руколою, грибів чи сиру.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Кіноа, гриби, рукола, цибуля, часник і перець не є щадною основою №4.',
      ],
      [
        'individual_tolerance',
        'Олія виміряна, але allium, гриби та сир залежать від переносимості.',
      ],
      [
        'not_compatible',
        'Груба насіннєва крупа й цілі волокнисті овочі не підходять post-acutely.',
      ],
      ['compatible', 'Визначена порція має 161 ккал і 5 г жиру.'],
      [
        'individual_tolerance',
        '22 г вуглеводів потребують розподілу в межах прийому їжі.',
      ],
      [
        'compatible',
        '211 мг натрію й виміряний жир відповідають lower-sodium pattern.',
      ],
      [
        'individual_tolerance',
        'Allium, перець, рукола та гриби можуть стимулювати.',
      ],
      [
        'not_compatible',
        'Кіноа й цілі волокнисті овочі не є low-residue під час загострення.',
      ],
      [
        'individual_tolerance',
        'Переносимість крупи, грибів та allium у ремісії індивідуальна.',
      ],
    ]),
    allergens: ['молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['mayo-quinoa-risotto-arugula-parmesan'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-baked-apple-chips-medlineplus',
    slug: 'zapecheni-yabluchni-chypsy',
    titleUk: 'Запечені яблучні чипси',
    summaryUk:
      'Оригінальні яблучні чипси Food Hero з двох великих яблук, опубліковані MedlinePlus.',
    category: 'snack',
    baseServings: 2,
    yieldAmount: 2,
    yieldUnit: 'piece',
    yieldDescriptionUk: '2 порції по 1 apple; джерело показує 49 г на порцію.',
    prepMinutes: 10,
    cookMinutes: 120,
    timeNotesUk:
      'Structured 10/120 хвилин походять із published prep/cook metadata. Кроки зберігають about 1 hour, перевертання та ще 1 hour or more залежно від товщини до відсутності вологи в центрі.',
    ingredients: [
      ingredient('apple', 'Великі яблука', 2, 'piece', 'fruits', {
        state: 'raw',
      }),
    ],
    stepsUk: [
      'Промити яблука й нарізати їх упоперек тонкими скибками. За бажанням вирізати серцевину.',
      'Розкласти скибки в один шар на деках. За бажанням легко посипати корицею.',
      'Запікати при 200°F приблизно 1 годину. Перевернути скибки й продовжувати запікати ще 1 годину або довше залежно від товщини, доки вони не стануть сухими без вологи в центрі.',
      'Вийняти з духовки й охолодити. Зберігати в airtight container до одного року.',
    ],
    technologyNotesUk: [
      'Cinnamon є source-authored optional ingredient без опублікованої кількості; вона збережена у кроці, але не отримує вигаданої shopping amount.',
      'Видалення серцевини optional; peel лишається, бо джерело не вимагає очищення.',
      'Дека й airtight container є обладнанням/пакуванням, а не food ingredients.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Неочищене сухе яблуко й хрустка текстура механічно грубі.',
      ],
      [
        'compatible',
        'Запечений фрукт без required spice, жиру або доданого цукру.',
      ],
      [
        'not_compatible',
        '4 г клітковини й дегідрована текстура не є post-acute sparing.',
      ],
      [
        'compatible',
        'Визначена 100-kcal fruit portion без жиру й доданого цукру.',
      ],
      [
        'individual_tolerance',
        '25 г вуглеводів і 19 г цукрів потребують індивідуального розподілу.',
      ],
      ['compatible', '0 мг натрію й 0 г жиру.'],
      [
        'individual_tolerance',
        'Сухий хрусткий фрукт і природна солодкість можуть стимулювати.',
      ],
      [
        'not_compatible',
        'Шкірка, клітковина й дегідрація суперечать low-residue під час загострення.',
      ],
      [
        'individual_tolerance',
        'Яблучна шкірка й концентрований фруктовий цукор залежать від переносимості.',
      ],
    ]),
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['medlineplus-baked-apple-chips'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-baked-tortilla-chips-medlineplus',
    slug: 'zapecheni-chypsy-z-tortyli',
    titleUk: 'Запечені чипси з тортильї',
    summaryUk:
      'Оригінальні plain запечені чипси Food Hero із цільнозернових кукурудзяних тортильй, опубліковані MedlinePlus.',
    category: 'snack',
    baseServings: 2,
    yieldAmount: 16,
    yieldUnit: 'piece',
    yieldDescriptionUk: '2 порції по 8 chips; джерело показує 33 г на порцію.',
    prepMinutes: 5,
    cookMinutes: 10,
    timeNotesUk:
      'Structured 5/10 хвилин походять із published prep/cook metadata; authored ranges 375–450°F і 5–10 хвилин повністю збережено у кроках.',
    ingredients: [
      ingredient(
        'whole-grain-corn-tortilla-6-to-8-inch',
        'Цільнозернові кукурудзяні тортильї 6–8 inch',
        2,
        'piece',
        'bakery',
      ),
      ingredient('salt', 'Сіль', 0.125, 'tsp', 'spices', {
        state: 'dry',
        optional: true,
      }),
      ingredient(
        'oil-unspecified',
        'Олія (вид не визначено)',
        0.25,
        'tsp',
        'oils',
        {
          optional: true,
          noteUk:
            'Optional measured-oil branch; source alternative — unmeasured cooking spray.',
        },
      ),
      ingredient(
        'tortilla-chip-seasoning-choice',
        'Приправа: garlic powder, onion powder, cumin, chili powder або суміш',
        0.125,
        'tsp',
        'spices',
        { state: 'dry', optional: true },
      ),
    ],
    stepsUk: [
      'Вимити руки з милом і водою. Розігріти духовку до будь-якої температури в опублікованому діапазоні 375–450°F.',
      'Обрати source-authored version: plain — за бажанням посипати сіллю або іншою відміряною приправою; cooking spray — легко розпилити spray і за бажанням додати сіль/приправу; oil — змастити один бік кожної тортильї 1/4 tsp олії total і за бажанням додати сіль/приправу.',
      'Розрізати кожну тортилью на 8 клинів і розкласти в один шар на деку.',
      'Запікати 5–10 хвилин залежно від температури духовки, уважно стежачи, щоб чипси не згоріли.',
    ],
    technologyNotesUk: [
      'Plain branch є complete published baseline; усі fat/seasoning additions optional.',
      'Cooking spray не має published amount, тому його branch збережено у кроці без ProductDefinition або вигаданої quantity.',
      'Seasoning choice зберігає всі source examples і mixture branch без вибору однієї приправи.',
    ],
    warningsUk: [
      'Під час 5–10-minute baking потрібно уважно стежити, щоб чипси не згоріли.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'Plain formula м’яка за смаком, але цільнозернова хрустка текстура груба.',
      ],
      [
        'compatible',
        'Plain baked baseline не має required frying fat або спецій.',
      ],
      [
        'individual_tolerance',
        'Цільнозернові сухі чипси потребують post-acute tolerance.',
      ],
      ['compatible', 'Визначена порція 8 chips має 70 ккал.'],
      ['individual_tolerance', '14 г вуглеводів потребують розподілу.'],
      [
        'compatible',
        'Plain required formula не має доданої солі чи жиру; nutrition card показує 150 мг натрію.',
      ],
      [
        'individual_tolerance',
        'Суха хрустка текстура може стимулювати попри mild ingredients.',
      ],
      [
        'individual_tolerance',
        'Лише 2 г клітковини, але whole-grain corn і crisp texture не дають unconditional C.',
      ],
      [
        'individual_tolerance',
        'Цільнозернова суха текстура в ремісії залежить від переносимості.',
      ],
    ]),
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['medlineplus-baked-tortilla-chips'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-banana-boats-medlineplus',
    slug: 'bananovi-chovnyky',
    titleUk: 'Бананові човники',
    summaryUk:
      'Оригінальний теплий банановий snack Food Hero з подрібненим ананасом і кокосовими пластівцями, опублікований MedlinePlus.',
    category: 'snack',
    baseServings: 1,
    yieldAmount: 1,
    yieldUnit: 'piece',
    yieldDescriptionUk: '1 порція — 1 banana; джерело показує 136 г.',
    prepMinutes: 5,
    cookMinutes: 5,
    timeNotesUk:
      'Structured 5/5 хвилин походять із published prep/cook metadata primary grill path. Medium-high heat, approximately 5 minutes і warm endpoint збережено; optional oven path 350°F approximately 15 minutes лишається окремою note.',
    ingredients: [
      ingredient(
        'banana-unspecified',
        'Банан зі шкіркою',
        1,
        'piece',
        'fruits',
        { state: 'whole', noteUk: 'Шкірку залишити для primary method.' },
      ),
      ingredient(
        'pineapple-crushed-unspecified',
        'Подрібнений ананас',
        1,
        'tbsp',
        'fruits',
      ),
      ingredient('coconut-flakes', 'Кокосові пластівці', 1, 'tbsp', 'other'),
    ],
    stepsUk: [
      'Вимити руки з милом і водою. Не знімаючи шкірку, зробити глибокий поздовжній надріз крізь шкірку в банан, але не прорізати його наскрізь.',
      'Обережно розкрити банан уздовж надрізу, утворивши кишеню. Наповнити її 1 tablespoon подрібненого ананаса й зверху додати 1 tablespoon кокосових пластівців.',
      'Загорнути банан у фольгу й покласти на гриль або біля вугілля багаття.',
      'Нагрівати на medium-high heat приблизно 5 хвилин, доки начинка й банан не стануть теплими.',
      'Обережно зняти пакет із вогню, дати трохи охолонути й видалити фольгу. Шкірка може почорніти, але середина має бути теплою.',
      'Залишки поставити в холодильник не пізніше ніж через 2 години.',
    ],
    servingSuggestionsUk: [
      'Source optional fillings: peanut butter, chopped nuts, other fruit, drizzle of honey або sprinkle of cinnamon; кількості не опубліковано, тому вони не входять до base formula чи shopping.',
      'Honey не рекомендований дітям до 1 року.',
    ],
    technologyNotesUk: [
      'Primary grill/campfire path імпортовано без адаптації. Source optional oven path: запікати foil packet при 350°F приблизно 15 хвилин.',
      'Фольга є пакуванням/обладнанням і не входить до food ingredients.',
      'Не вигадано вид ананаса, розмір/стиглість банана або quantities для optional fillings.',
    ],
    warningsUk: [
      'Обережно знімати гарячий foil packet і дати йому трохи охолонути.',
      'Залишки охолодити в холодильнику протягом 2 годин.',
      'Honey з optional filling note не рекомендований дітям до 1 року.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'not_compatible',
        'Кокос і кислий ананас лишаються волокнистими та грубими.',
      ],
      [
        'individual_tolerance',
        'Смаження відсутнє, але coconut fat і fruit load залежать від переносимості.',
      ],
      [
        'not_compatible',
        '4 г клітковини, кокос і ананас не є conservative post-acute formula.',
      ],
      ['compatible', 'Одна виміряна порція має 140 ккал.'],
      [
        'individual_tolerance',
        '32 г вуглеводів і 18 г цукрів потребують розподілу.',
      ],
      ['compatible', '15 мг натрію й 2 г жиру.'],
      [
        'individual_tolerance',
        'Кислотність ананаса й текстура кокосу можуть стимулювати.',
      ],
      [
        'not_compatible',
        'Кокос і fruit fibre не є low-residue під час загострення.',
      ],
      [
        'individual_tolerance',
        'Переносимість фруктів і кокосу в ремісії індивідуальна.',
      ],
    ]),
    allergens: ['кокос'],
    lactoseStatus: 'lactose_free',
    sourceIds: ['medlineplus-banana-boats'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-frozen-strawberry-yogurt-medlineplus',
    slug: 'zamorozhenyi-polunychnyi-yohurt',
    titleUk: 'Заморожений полуничний йогурт',
    summaryUk:
      'Оригінальний десерт Food Hero із замороженої полуниці без цукру, знежиреного йогурту й цукру, опублікований MedlinePlus.',
    category: 'dessert',
    baseServings: 7,
    yieldAmount: 7,
    yieldUnit: 'piece',
    yieldDescriptionUk: '7 порцій по 1/2 cup (126 г).',
    prepMinutes: 10,
    cookMinutes: 0,
    ingredients: [
      ingredient(
        'strawberries-frozen-unsweetened',
        'Заморожена полуниця без цукру',
        4,
        'cup',
        'fruits',
      ),
      ingredient(
        'yogurt-nonfat-plain',
        'Натуральний знежирений йогурт',
        1,
        'cup',
        'dairy',
      ),
      ingredient('sugar-unspecified', 'Цукор', 3, 'tbsp', 'other'),
    ],
    stepsUk: [
      'Вимити руки з милом і водою.',
      'Покласти заморожену полуницю, йогурт і цукор у блендер або кухонний комбайн. Збивати приблизно 2–4 хвилини до кремової консистенції.',
      'Подати одразу або заморозити в герметичному контейнері чи формочках до 1 місяця. Заморожені залишки стають дуже твердими, тому їх вибирають ложкою в миски.',
    ],
    technologyNotesUk: [
      'Джерело радить обирати заморожені ягоди без доданого цукру; формулу імпортовано без адаптацій.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'individual_tolerance',
        'Холодна текстура, кислотність і насіння полуниці не дають unconditional C для механічно щадного столу.',
      ],
      [
        'compatible',
        'Без смаження, 0 г жиру, гладка текстура й без гострих спецій.',
      ],
      [
        'individual_tolerance',
        'Насіння й кислотність полуниці, холодна текстура, лактоза і 3 tbsp цукру потребують індивідуальної оцінки.',
      ],
      ['compatible', 'Порція 1/2 cup має 70 ккал і 0 г жиру.'],
      [
        'individual_tolerance',
        '16 г вуглеводів і 5 г доданих цукрів на порцію потребують розподілу.',
      ],
      ['compatible', '30 мг натрію й 0 г жиру на порцію.'],
      [
        'individual_tolerance',
        'Холодний кислий десерт може стимулювати в окремих користувачів.',
      ],
      [
        'individual_tolerance',
        'Полуничне насіння, кислотність, лактоза й холодна текстура не дають unconditional C під час загострення.',
      ],
      [
        'individual_tolerance',
        'Переносимість ягід і молочного продукту в ремісії індивідуальна.',
      ],
    ]),
    allergens: ['молоко'],
    lactoseStatus: 'contains',
    sourceIds: ['medlineplus-frozen-strawberry-yogurt'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
  {
    id: 'recipe-sweet-potato-carrot-puree-spectrum',
    slug: 'piure-z-batatu-i-morkvy',
    titleUk: 'Пюре з батату й моркви',
    summaryUk:
      'Оригінальний гарнір Health Meets Food / Spectrum Health із вареного очищеного батату й моркви, збитих до гладкого пюре.',
    category: 'side',
    baseServings: 8,
    yieldAmount: 8,
    yieldUnit: 'piece',
    yieldDescriptionUk: '8 порцій по 1/2 cup.',
    prepMinutes: 0,
    cookMinutes: 20,
    timeNotesUk:
      'Джерело не публікує prep time. Structured cookMinutes = 10 хвилин моркви + 10 хвилин батату послідовно.',
    ingredients: [
      ingredient('sweet-potato-raw', 'Батат', 1.5, 'lb', 'vegetables', {
        state: 'peeled',
        noteUk: 'Очистити й нарізати маленькими кубиками.',
      }),
      ingredient('carrot', 'Морква', 1, 'cup', 'vegetables', {
        state: 'peeled',
        noteUk: 'Вимити, очистити й нарізати кружальцями.',
      }),
      ingredient('water', 'Вода для пюре', 0.25, 'cup', 'other'),
    ],
    stepsUk: [
      'У середній каструлі довести до кипіння 3 quarts води. Додати моркву й варити приблизно 10 хвилин, доки вона не стане м’якою під виделкою. Перекласти в середню миску.',
      'Додати батат у киплячу воду й варити 10 хвилин. Відцідити й додати до моркви.',
      'Покласти овочі та 1/4 cup води в блендер і збити до гладкого пюре.',
      'Подавати теплим.',
    ],
    technologyNotesUk: [
      '3 quarts води для варіння зливаються і є process water, а не інгредієнтом формули чи закупівельною позицією.',
      'Не додано солі, жиру, молока, бульйону чи приправ — джерело їх не передбачає.',
    ],
    dietCompatibility: auditedCompatibility([
      [
        'compatible',
        'Очищені варені овочі збиті до гладкої механічно щадної текстури без шкірки, насіння, жиру й спецій.',
      ],
      [
        'compatible',
        'Варіння й гладке пюре без смаження, доданого жиру й гострих приправ.',
      ],
      [
        'compatible',
        'М’яке гладке пюре на воді з виміряною порцією, без жиру, молока, кислоти, цибулевих, бульйону й приправ. Це мітка сумісності, а не інструкція щодо гострих симптомів чи строків перорального харчування.',
      ],
      [
        'compatible',
        'Фіксована порція 1/2 cup без доданого жиру й цукру; 70 ккал.',
      ],
      [
        'individual_tolerance',
        '17 г вуглеводів і 5 г власних цукрів на порцію потребують індивідуального розподілу.',
      ],
      ['compatible', '55 мг натрію й 0 г жиру; сіль і бульйон не додаються.'],
      [
        'compatible',
        'Нейтральна варена страва без спецій і стимулювальних компонентів.',
      ],
      [
        'compatible',
        'Очищене гладке пюре без шкірки й насіння, 0 г жиру; виміряна порція 1/2 cup.',
      ],
      [
        'compatible',
        'Прості очищені варені овочі без загального blocker для ремісії.',
      ],
    ]),
    allergens: [],
    lactoseStatus: 'lactose_free',
    sourceIds: ['spectrum-sweet-potato-carrot-puree'],
    originStatus: 'original',
    adaptations: [],
    reviewStatus: 'medically_checked',
  },
] satisfies Recipe[];

export const productionRecipes = parseRecipeCollection(rawRecipes);

export const productionRecipeDataContainer = parseAppDataContainer({
  schemaVersion: 1,
  exportedAt: '2026-07-27T00:00:00.000Z',
  payload: {
    productDefinitions: productionProducts,
    sources: [...dietProfileSources, ...productionRecipeSources],
    dietProfiles,
    recipes: productionRecipes,
    selectedRecipes: [],
    shoppingItems: [],
  },
});

assertProductionRecipeIntegrity();

export function assertProductionRecipeIntegrity() {
  if (productionRecipes.length !== 76) {
    throw new Error(
      'Production-каталог після batch 25 має містити рівно 76 рецептів.',
    );
  }

  const dietIds = new Set(dietProfiles.map(({ id }) => id));
  const medicalSourceIds = new Set(dietProfileSources.map(({ id }) => id));
  const recipeSourceIds = new Set(productionRecipeSources.map(({ id }) => id));
  const productById = new Map(
    productionProducts.map((item) => [item.id, item]),
  );

  assertUniqueIdentity(
    productionProducts,
    ({ canonicalNameUk }) => normalizeIdentity(canonicalNameUk),
    'canonical product name',
  );
  assertUniqueIdentity(
    productionRecipeSources,
    ({ url }) => normalizeSourceUrl(url),
    'source URL',
  );
  assertUniqueIdentity(
    productionRecipeSources,
    ({ title, publisher }) =>
      `${normalizeIdentity(publisher)}::${normalizeIdentity(title)}`,
    'source identity',
  );
  assertUniqueIdentity(
    productionRecipes,
    ({ titleUk }) => normalizeIdentity(titleUk),
    'recipe identity',
  );

  for (const source of productionRecipeSources) {
    if (new URL(source.url).hostname === 'example.com')
      throw new Error(
        `Production-джерело ${source.id} не може використовувати example.com.`,
      );
    if (!source.verificationStatus || !source.attribution)
      throw new Error(
        `Production-джерело ${source.id} не має verification або attribution.`,
      );
  }

  for (const recipe of productionRecipes) {
    if (recipe.reviewStatus === 'draft' || recipe.id.startsWith('demo-'))
      throw new Error(`Production-рецепт ${recipe.id} має demo/draft статус.`);
    const isApprovedAdaptedCod =
      recipe.id === 'recipe-poached-cod-low-fat-milk-gbc' &&
      recipe.originStatus === 'adapted' &&
      recipe.adaptations.length === 1;
    const isOriginalWithoutAdaptations =
      recipe.originStatus === 'original' && recipe.adaptations.length === 0;
    if (!isApprovedAdaptedCod && !isOriginalWithoutAdaptations)
      throw new Error(
        `Production-рецепт має непогоджений adaptation status: ${recipe.id}.`,
      );
    if (recipe.dietCompatibility.length !== dietProfiles.length)
      throw new Error(`Рецепт ${recipe.id} не має повної матриці сумісності.`);

    for (const sourceId of recipe.sourceIds) {
      if (!recipeSourceIds.has(sourceId))
        throw new Error(
          `Рецепт ${recipe.id} має невідоме кулінарне джерело ${sourceId}.`,
        );
    }
    for (const item of recipe.dietCompatibility) {
      if (
        !dietIds.has(item.dietId) ||
        item.status === 'compatible_with_adaptation'
      )
        throw new Error(
          `Рецепт ${recipe.id} має некоректну клітинку сумісності ${item.dietId}.`,
        );
      if (
        !item.sourceIds.length ||
        item.sourceIds.some((id) => !medicalSourceIds.has(id))
      )
        throw new Error(
          `Сумісність ${recipe.id}/${item.dietId} не має чинних медичних джерел.`,
        );
    }
    for (const item of recipe.ingredients) {
      const definition = productById.get(item.productId);
      if (
        !definition ||
        definition.shoppingCategory !== item.shoppingCategory ||
        !definition.allowedUnits.includes(item.unit)
      )
        throw new Error(
          `Рецепт ${recipe.id} має неузгоджений продукт ${item.productId}.`,
        );
    }
  }
}

function assertUniqueIdentity<T>(
  items: readonly T[],
  identify: (item: T) => string,
  label: string,
) {
  const seen = new Set<string>();
  for (const item of items) {
    const identity = identify(item);
    if (seen.has(identity))
      throw new Error(`Production-каталог має повторну ${label}: ${identity}.`);
    seen.add(identity);
  }
}

function normalizeIdentity(value: string) {
  return value.trim().toLocaleLowerCase('uk').replace(/\s+/g, ' ');
}

function normalizeSourceUrl(value: string) {
  const url = new URL(value);
  url.hash = '';
  url.search = '';
  return url.toString().replace(/\/$/, '');
}

export function findProductionRecipeBySlug(slug: string) {
  return productionRecipes.find((recipe) => recipe.slug === slug);
}

export function getProductionSourcesForRecipe(recipe: Recipe) {
  return productionRecipeSources.filter((source) =>
    recipe.sourceIds.includes(source.id),
  );
}
