import type { DietProfile, RecipeSource } from '../../domain/types';
import {
  assertDietProfileProductionIntegrity,
  parseDietProfileCollection,
  parseRecipeSourceCollection,
} from '../../domain/validation';

const accessedAt = '2026-07-13';

const rawDietProfileSources = [
  {
    id: 'espen-pancreatitis-2024',
    title:
      'ESPEN practical guideline on clinical nutrition in acute and chronic pancreatitis',
    publisher: 'Clinical Nutrition / Elsevier / ESPEN',
    author: 'Marianna Arvanitakis et al.',
    url: 'https://www.sciencedirect.com/science/article/pii/S0261561423004594',
    sourceType: 'medical',
    accessedAt,
    notesUk:
      'Сторінка Clinical Nutrition із запиту повертала 403; перевірено той самий PII та DOI на ScienceDirect.',
  },
  {
    id: 'ecco-ibd-diet-consensus-2025',
    title:
      'European Crohn’s and Colitis Organisation consensus on dietary management of inflammatory bowel disease',
    publisher: 'Journal of Crohn’s and Colitis / Oxford Academic',
    author: 'Vaios Svolos et al.',
    url: 'https://academic.oup.com/ecco-jcc/article/19/9/jjaf122/8198055',
    sourceType: 'medical',
    accessedAt,
  },
  {
    id: 'ccf-what-should-i-eat-ibd',
    title: 'What Should I Eat with Crohn’s or Colitis? IBD Diet Guide',
    publisher: 'Crohn’s & Colitis Foundation',
    url: 'https://www.crohnscolitisfoundation.org/patientsandcaregivers/diet-and-nutrition/what-should-i-eat',
    sourceType: 'medical',
    accessedAt,
  },
  {
    id: 'stanford-low-fiber-diet',
    title: 'Low Fiber Diet',
    publisher: 'Stanford Digestive Health Center',
    url: 'https://stanfordhealthcare.org/content/dam/SHC/for-patients-component/programs-services/clinical-nutrition-services/docs/pdf-lowfiberdiet.pdf',
    sourceType: 'medical',
    accessedAt,
  },
  {
    id: 'moz-order-931',
    title:
      'Про удосконалення організації лікувального харчування та роботи дієтологічної системи в Україні',
    publisher: 'Міністерство охорони здоров’я України',
    url: 'https://zakon.rada.gov.ua/go/z2205-13',
    sourceType: 'medical',
    accessedAt,
  },
  {
    id: 'moz-instruction-931',
    title:
      'Інструкція з організації лікувального харчування у закладах охорони здоров’я',
    publisher: 'Міністерство охорони здоров’я України',
    url: 'https://zakon.rada.gov.ua/go/z2206-13',
    sourceType: 'medical',
    accessedAt,
  },
  {
    id: 'nuph-therapeutical-nutrition',
    title: 'Therapeutical nutrition',
    publisher: 'Національний фармацевтичний університет',
    url: 'https://cnc.nuph.edu.ua/wp-content/uploads/2020/04/therapeutical-nutrition.pdf',
    sourceType: 'historical',
    accessedAt,
    notesUk: 'PDF технічно перевірено HEAD-запитом: HTTP 200.',
  },
  {
    id: 'mnau-dietology-2023',
    title: 'Дієтологія: конспект лекцій',
    publisher: 'Миколаївський національний аграрний університет',
    author: 'О. М. Савінок',
    url: 'https://dspace.mnau.edu.ua/jspui/bitstream/123456789/14082/1/savinok-diyetologiya-241-bak-lekc-2023.pdf',
    sourceType: 'historical',
    accessedAt,
  },
] satisfies RecipeSource[];

export const dietProfileSources = parseRecipeSourceCollection(
  rawDietProfileSources,
);

const rawDietProfiles = [
  {
    id: 'classic-table-4',
    slug: 'classic-table-4',
    titleUk: 'Класичний стіл №4',
    kind: 'classic_table',
    historicalStatus: 'historical',
    statusLabelUk: 'Класична історична система',
    summaryUk:
      'Довідковий опис історичного кишкового щадного столу, окремий від сучасних режимів для НЯК.',
    whatIsUk:
      'Стіл №4 подано як класичний режим із щадною кулінарною обробкою та обмеженим набором страв у старій номенклатурі лікувальних дієт.',
    whenUsedUk:
      'Історично його пов’язували з гострими кишковими симптомами та діареєю. Варіанти 4а, 4б і 4в існували як окремі модифікації й не ототожнюються з базовим №4.',
    principlesUk: [
      'Опис є історичною довідкою, а не сучасним протоколом лікування запальних захворювань кишечника.',
      'Профіль не ототожнюється з НЯК і не заперечує індивідуальне призначення лікаря.',
      'Акцент зроблено на механічному та кулінарному щадінні, без добового меню або персональних порцій.',
    ],
    cookingMethodsUk: [
      'У класичному описі переважали відварювання, парова обробка, протирання та м’яка текстура.',
      'Смаження, гострі соуси й важкі текстури не переносяться у застосунок як сучасна універсальна заборона.',
    ],
    sourceIds: ['mnau-dietology-2023', 'nuph-therapeutical-nutrition'],
    warningsUk: [
      'Це історична система. Вона не є сучасним способом самостійного лікування НЯК або інших кишкових хвороб.',
      'За активних симптомів або діагнозу план харчування має узгоджуватися з лікарем.',
    ],
    verifiedAt: accessedAt,
    reviewStatus: 'source_checked',
  },
  {
    id: 'classic-table-5',
    slug: 'classic-table-5',
    titleUk: 'Класичний стіл №5',
    kind: 'classic_table',
    historicalStatus: 'historical',
    statusLabelUk: 'Класична історична система',
    summaryUk:
      'Історичний профіль для опису столу №5, який у навчальній номенклатурі пов’язували з печінкою та жовчними шляхами.',
    whatIsUk:
      'Стіл №5 описує класичну модель харчування для гепатобіліарного напряму з акцентом на м’яку термообробку.',
    whenUsedUk:
      'У навчальних джерелах №5 пов’язаний із хронічними захворюваннями печінки та жовчовивідної системи поза загостренням.',
    principlesUk: [
      '№5 і №5п розділені як різні профілі з різними історичними позначеннями.',
      'Профіль не подається як сучасний універсальний протокол для всіх хвороб печінки чи жовчних шляхів.',
      'У застосунку наведено лише короткий довідковий опис, без меню та норм нутрієнтів.',
    ],
    cookingMethodsUk: [
      'У класичному описі фігурували варені, тушковані та запечені після відварювання страви.',
      'Жирні, гострі та важкі технології згадуються лише як частина історичної системи, а не як персональна інструкція.',
    ],
    sourceIds: [
      'mnau-dietology-2023',
      'nuph-therapeutical-nutrition',
      'moz-order-931',
    ],
    warningsUk: [
      'Це історичний профіль. Він не заміняє сучасну діагностику, лікування або індивідуальну консультацію.',
      'Не ототожнюйте №5 зі столом №5п або з режимом після гострого панкреатиту.',
    ],
    verifiedAt: accessedAt,
    reviewStatus: 'source_checked',
  },
  {
    id: 'table-5p-pancreatitis',
    slug: 'table-5p-pancreatitis',
    titleUk: 'Стіл №5п / після гострого панкреатиту',
    kind: 'clinical_mode',
    historicalStatus: 'mixed_reference',
    statusLabelUk: 'Історична назва + сучасні рекомендації',
    summaryUk:
      'Змішаний профіль: історичне позначення №5п відокремлене від сучасної клінічної логіки харчової підтримки після панкреатиту.',
    whatIsUk:
      '№5п залишено як зрозумілу історичну назву, а сучасна частина спирається на ESPEN і на принцип, що пероральне харчування починають лише після рішення медичної команди.',
    whenUsedUk:
      'Класична номенклатура пов’язувала №5п із хронічним панкреатитом. У цьому профілі він описаний як обережний режим після дозволу лікаря на пероральне харчування після гострого епізоду.',
    principlesUk: [
      'Не даються інструкції голодувати, вимірювати ферменти самостійно або вести тяжкий гострий стан удома.',
      'Поступовість, переносимість і ризик мальнутриції подані як теми для клінічного супроводу, а не як домашній алгоритм.',
      'Історичний №5п і сучасні рекомендації ESPEN показані поруч, але не злиті в один універсальний припис.',
    ],
    cookingMethodsUk: [
      'Для показу в застосунку використовуються нейтральні способи: варіння, тушкування, запікання без агресивної обсмажки, м’які текстури.',
      'Точні етапи розширення раціону, порції та нутрієнтні цілі не задаються в профілі.',
    ],
    sourceIds: [
      'espen-pancreatitis-2024',
      'moz-instruction-931',
      'mnau-dietology-2023',
    ],
    warningsUk: [
      'Цей профіль не є інструкцією для гострого болю, блювання, гарячки або тяжкого стану вдома.',
      'Початок і темп харчування після гострого панкреатиту визначає лікар або медична команда.',
    ],
    verifiedAt: accessedAt,
    reviewStatus: 'source_checked',
  },
  {
    id: 'classic-table-8',
    slug: 'classic-table-8',
    titleUk: 'Класичний стіл №8',
    kind: 'classic_table',
    historicalStatus: 'historical',
    statusLabelUk: 'Класична історична система',
    summaryUk:
      'Довідковий опис історичного столу №8 без калькулятора схуднення, персональних цілей або жорстких обмежень.',
    whatIsUk:
      'Стіл №8 подано як застарілу класичну концепцію контролю енергетичної щільності раціону в межах старої дієтичної системи.',
    whenUsedUk:
      'Історично профіль пов’язували з корекцією надлишкової маси, але в застосунку він не перетворюється на персональний план схуднення.',
    principlesUk: [
      'Немає розрахунку калорій, цільової ваги, індивідуальних порцій або списків постійних заборон.',
      'Профіль потрібен для розмежування класичного столу й майбутніх рецептів, а не для самостійного обмежувального режиму.',
      'Будь-які клінічні цілі мають визначатися поза застосунком із фахівцем.',
    ],
    cookingMethodsUk: [
      'У класичному описі згадували просту термообробку, овочеві страви та обмеження жирних технологій.',
      'У цьому застосунку методи приготування описані загально, без меню і без числових норм.',
    ],
    sourceIds: ['mnau-dietology-2023', 'nuph-therapeutical-nutrition'],
    warningsUk: [
      'Це історичний профіль. Він не є персональним планом схуднення.',
      'Не використовуйте опис як підставу для жорсткого обмеження харчування.',
    ],
    verifiedAt: accessedAt,
    reviewStatus: 'source_checked',
  },
  {
    id: 'classic-table-9',
    slug: 'classic-table-9',
    titleUk: 'Класичний стіл №9',
    kind: 'classic_table',
    historicalStatus: 'historical',
    statusLabelUk: 'Класична історична система',
    summaryUk:
      'Історичний діабетичний стіл для довідки, без дозування ліків, інсуліну або персональних вуглеводних норм.',
    whatIsUk:
      'Стіл №9 у класичній системі описувався через обмін вуглеводів і стару модель дієтичного харчування при діабеті.',
    whenUsedUk:
      'Історично його застосовували як діабетичний стіл. У застосунку він не подається як сучасне лікування діабету.',
    principlesUk: [
      'Профіль не містить індивідуальних норм вуглеводів, інсуліну або ліків.',
      'Він розділений із майбутніми рецептами як довідковий маркер сумісності, а не як терапевтичний план.',
      'Сучасні рішення щодо діабету лишаються поза межами цього застосунку.',
    ],
    cookingMethodsUk: [
      'У класичних описах зустрічаються варіння, тушкування, запікання та обмеження солодких виробів.',
      'Технології наведені без точних норм хліба, цукру або персональних замінників.',
    ],
    sourceIds: ['mnau-dietology-2023', 'nuph-therapeutical-nutrition'],
    warningsUk: [
      'Це історична довідка, а не сучасний план лікування діабету.',
      'Ліки, інсулін і самоконтроль глюкози не налаштовуються цим профілем.',
    ],
    verifiedAt: accessedAt,
    reviewStatus: 'source_checked',
  },
  {
    id: 'classic-table-10',
    slug: 'classic-table-10',
    titleUk: 'Класичний стіл №10',
    kind: 'classic_table',
    historicalStatus: 'historical',
    statusLabelUk: 'Класична історична система',
    summaryUk:
      'Історичний серцево-судинний профіль без персональних норм солі, рідини або лікарських призначень.',
    whatIsUk:
      'Стіл №10 подано як класичний профіль із серцево-судинною спрямованістю та помірними кулінарними обмеженнями.',
    whenUsedUk:
      'У старій системі його пов’язували з харчуванням при серцево-судинних станах, але не як лікування конкретної хвороби в цьому застосунку.',
    principlesUk: [
      'Профіль не задає норм солі, води, тиску, ліків або фізичної активності.',
      'Він допомагає відрізнити історичний стіл від сучасної кардіологічної допомоги.',
      'Будь-які індивідуальні обмеження мають походити від лікаря.',
    ],
    cookingMethodsUk: [
      'У класичному описі переважали варіння, запікання після відварювання та м’які овочеві страви.',
      'Солоні, гострі й жирні технології згадуються лише як історичні орієнтири, не як персональний список заборон.',
    ],
    sourceIds: ['mnau-dietology-2023', 'nuph-therapeutical-nutrition'],
    warningsUk: [
      'Це історичний профіль, а не лікування серцевої хвороби.',
      'Не використовуйте його для самостійної зміни солі, рідини або ліків.',
    ],
    verifiedAt: accessedAt,
    reviewStatus: 'source_checked',
  },
  {
    id: 'classic-table-12',
    slug: 'classic-table-12',
    titleUk: 'Класичний стіл №12',
    kind: 'classic_table',
    historicalStatus: 'historical',
    statusLabelUk: 'Класична історична система',
    summaryUk:
      'Застарілий історичний стіл, залишений лише для прозорого довідкового розмежування.',
    whatIsUk:
      'Стіл №12 у старій системі описував окремий набір харчових і технологічних обмежень, але не використовується тут як сучасна медична рекомендація.',
    whenUsedUk:
      'Історично його пов’язували з нервовою системою, проте застосунок не стверджує лікувального ефекту для психічних або неврологічних станів.',
    principlesUk: [
      'Профіль чітко позначений як застаріла концепція.',
      'На його основі не створюються сучасні рекомендації, меню або персональні обмеження.',
      'Його роль у застосунку — історична довідка і коректне відокремлення від сучасних клінічних режимів.',
    ],
    cookingMethodsUk: [
      'Класичний опис згадує прості способи приготування, зокрема варіння та запікання.',
      'Ці технології не переносяться як лікувальний алгоритм для сучасних станів.',
    ],
    sourceIds: ['mnau-dietology-2023', 'nuph-therapeutical-nutrition'],
    warningsUk: [
      'Це застаріла історична концепція.',
      'Профіль не лікує психічні або неврологічні захворювання й не має використовуватися для зміни призначень.',
    ],
    verifiedAt: accessedAt,
    reviewStatus: 'source_checked',
  },
  {
    id: 'uc-flare',
    slug: 'uc-flare',
    titleUk: 'НЯК — загострення',
    kind: 'clinical_mode',
    historicalStatus: 'contemporary',
    statusLabelUk: 'Сучасний клінічний режим',
    summaryUk:
      'Симптоматична адаптація харчування під час загострення НЯК: текстура, переносимість і тимчасова обережність із клітковиною.',
    whatIsUk:
      'Це сучасний клінічний режим для навігації симптомів, а не самостійний спосіб індукції ремісії.',
    whenUsedUk:
      'Профіль доречний як довідка для періоду активних симптомів, коли харчування узгоджується з лікуванням і медичним супроводом.',
    principlesUk: [
      'Дієтичні втручання розглядаються разом із медичною терапією, а не замість неї.',
      'Під час загострення можна адаптувати текстуру, тип і кількість клітковини відповідно до переносимості.',
      'Низькоклітковинний підхід не подається як постійний режим для всіх людей із НЯК.',
    ],
    cookingMethodsUk: [
      'Перевага надається простим способам: варіння, тушкування, запікання, подрібнення або блендування для кращої переносимості.',
      'За потреби тимчасово обирають м’якші текстури й очищені або добре приготовані рослинні продукти.',
    ],
    sourceIds: [
      'ecco-ibd-diet-consensus-2025',
      'ccf-what-should-i-eat-ibd',
      'stanford-low-fiber-diet',
    ],
    warningsUk: [
      'Дієта не є самостійним способом індукції ремісії та не скасовує лікувальні призначення.',
      'Не змінюйте й не припиняйте ліки без лікаря.',
      'Різкі або тривалі обмеження можуть підвищувати ризик дефіцитів і потребують фахового супроводу.',
    ],
    verifiedAt: accessedAt,
    reviewStatus: 'source_checked',
  },
  {
    id: 'uc-remission',
    slug: 'uc-remission',
    titleUk: 'НЯК — ремісія',
    kind: 'clinical_mode',
    historicalStatus: 'contemporary',
    statusLabelUk: 'Сучасний клінічний режим',
    summaryUk:
      'Сучасний режим для ремісії НЯК із поступовим розширенням різноманітності та увагою до індивідуальної переносимості.',
    whatIsUk:
      'Профіль описує підтримку різноманітного, збалансованого харчування в ремісії без універсального списку постійних заборон.',
    whenUsedUk:
      'Використовується як довідка після стихання активних симптомів, коли складніші текстури й рослинні продукти повертаються поступово.',
    principlesUk: [
      'ECCO підкреслює, що конкретні дієтичні втручання складно позиціонувати в алгоритмах лікування через обмеженість доказів.',
      'У ремісії пріоритет має різноманітність із урахуванням особистої переносимості.',
      'Профіль не обіцяє, що один спосіб харчування запобігає всім майбутнім загостренням.',
    ],
    cookingMethodsUk: [
      'Можна поступово повертати складніші текстури: ціліші крупи, овочі й фрукти у формі, яку людина переносить.',
      'Для продуктів, що давали симптоми під час загострення, доцільне повільне повторне введення й оцінка реакції.',
    ],
    sourceIds: ['ecco-ibd-diet-consensus-2025', 'ccf-what-should-i-eat-ibd'],
    warningsUk: [
      'Профіль не є універсальною схемою профілактики всіх загострень.',
      'Немає списку продуктів, які кожна людина з НЯК має уникати назавжди.',
      'Лікувальні призначення і контроль хвороби залишаються з медичним фахівцем.',
    ],
    verifiedAt: accessedAt,
    reviewStatus: 'source_checked',
  },
] satisfies DietProfile[];

export const dietProfiles = parseDietProfileCollection(rawDietProfiles);

assertDietProfileProductionIntegrity(dietProfiles, dietProfileSources);

export function findDietProfileBySlug(slug: string) {
  return dietProfiles.find((profile) => profile.slug === slug);
}

export function getSourcesForDietProfile(profile: DietProfile) {
  const sourceById = new Map(
    dietProfileSources.map((source) => [source.id, source]),
  );

  return profile.sourceIds.map((sourceId) => {
    const source = sourceById.get(sourceId);

    if (!source) {
      throw new Error(
        `Профіль ${profile.id} має невідоме джерело ${sourceId}.`,
      );
    }

    return source;
  });
}
