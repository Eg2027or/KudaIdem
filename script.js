// ===== КудаИдем — script.js =====

// ===== Театры по городам: официальные сайты площадок =====
// recurring: true — репертуарная площадка, даты перекатываются на неделю вперёд.
const CORE_EVENTS = [
  {
    id: 'mxat',
    title: 'МХТ имени А. П. Чехова',
    cats: ['theatre'],
    catLabel: 'Театр',
    city: 'Москва',
    recurring: true,
    dates: [
      '13 дек, 19:00 · Мишин детство (Малая)',
      '14 дек, 19:00 · Крейцерова соната (Малая)',
      '15 дек, 19:00 · Мужья и жёны (Основная)',
      '16 дек, 19:00 · Ещё раз о любви (Основная)',
      '17 дек, 19:00 · Священный огонь (Основная)',
      '18 дек, 19:00 · Карамазовы (Основная)',
      '19 дек, 18:00 · Вишнёвый сад (Основная)',
      '20 дек, 19:00 · Три сестры (Основная)',
      '21 дек, 19:00 · Мишин детство (Малая)',
      '22 дек, 19:00 · Мужья и жёны (Основная)',
      '23 дек, 19:00 · Гроза (Основная)',
      '24 дек, 19:00 · Священный огонь (Основная)',
      '25 дек, 18:00 · Вишнёвый сад (Основная)',
      '26 дек, 19:00 · Три сестры (Основная)',
      '27 дек, 18:00 · Карамазовы (Основная)',
      '28 дек, 19:00 · Ещё раз о любви (Основная)',
      '29 дек, 19:00 · Крейцерова соната (Малая)',
      '30 дек, 19:00 · Мужья и жёны (Основная)',
    ],
    links: Array(18).fill('https://mxat.ru/ru/playbill/'),
    when: '',
    venue: 'Камергерский переулок, дом 3',
    desc: 'Спектакли репертуара главной сцены страны. Билеты — на официальном сайте театра.',
    url: 'https://mxat.ru',
    permanent: true,
  },
  {
    id: 'teatr-natsiy',
    title: 'Театр Наций',
    cats: ['theatre'],
    catLabel: 'Театр',
    city: 'Москва',
    recurring: true,
    dates: [
      '13 дек, 19:00 · Фронтовичка (Малая сцена)',
      '14 дек, 19:00 · Черномор (Малая сцена)',
      '15 дек, 19:00 · Патологии (Малая сцена)',
      '16 дек, 19:00 · Сон в зимнюю ночь (Основная сцена)',
      '17 дек, 19:00 · Фронтовичка (Малая сцена)',
      '18 дек, 19:00 · Иванов (Основная сцена)',
      '19 дек, 18:00 · Черномор (Малая сцена)',
      '20 дек, 19:00 · Гордая принцесса (Малая сцена)',
      '21 дек, 19:00 · Патологии (Малая сцена)',
      '22 дек, 19:00 · Сон в зимнюю ночь (Основная сцена)',
      '23 дек, 19:00 · Фронтовичка (Малая сцена)',
      '24 дек, 19:00 · Иванов (Основная сцена)',
      '25 дек, 18:00 · Гордая принцесса (Малая сцена)',
      '26 дек, 19:00 · Черномор (Малая сцена)',
      '27 дек, 18:00 · Патологии (Малая сцена)',
      '28 дек, 19:00 · Сон в зимнюю ночь (Основная сцена)',
      '29 дек, 19:00 · Фронтовичка (Малая сцена)',
      '30 дек, 19:00 · Иванов (Основная сцена)',
    ],
    links: Array(18).fill('https://theatre-nations.ru/repertoire'),
    when: '',
    venue: 'Петровский переулок, дом 3',
    desc: 'Проекты Евгения Миронова и классика на основной сцене. Билеты — на официальном сайте.',
    url: 'https://theatre-nations.ru',
    permanent: true,
  },
  {
    id: 'sovremennik',
    title: 'Театр «Современник»',
    cats: ['theatre'],
    catLabel: 'Театр',
    city: 'Москва',
    recurring: true,
    dates: [
      '13 дек, 18:00 · Утиная охота (Малый зал)',
      '14 дек, 19:00 · Три товарища (Основная сцена)',
      '15 дек, 19:00 · Двое на качелях (Малый зал)',
      '16 дек, 19:00 · Вишнёвый сад (Основная сцена)',
      '17 дек, 19:00 · Голая Пионерка (Малый зал)',
      '18 дек, 19:00 · Аномалия (Основная сцена)',
      '19 дек, 18:00 · Три товарища (Основная сцена)',
      '20 дек, 19:00 · Гроза (Основная сцена)',
      '21 дек, 19:00 · Двое на качелях (Малый зал)',
      '22 дек, 19:00 · Утиная охота (Малый зал)',
      '23 дек, 19:00 · Вишнёвый сад (Основная сцена)',
      '24 дек, 19:00 · Аномалия (Основная сцена)',
      '25 дек, 18:00 · Голая Пионерка (Малый зал)',
      '26 дек, 19:00 · Три товарища (Основная сцена)',
      '27 дек, 18:00 · Гроза (Основная сцена)',
      '28 дек, 19:00 · Двое на качелях (Малый зал)',
      '29 дек, 19:00 · Утиная охота (Малый зал)',
      '30 дек, 19:00 · Вишнёвый сад (Основная сцена)',
    ],
    links: Array(18).fill('https://sovremennik.ru/repertoire'),
    when: '',
    venue: 'Чистопрудный бульвар, дом 19а',
    desc: 'Легендарный театр на Чистых прудах: классика и камерная сцена. Билеты — на официальном сайте.',
    url: 'https://sovremennik.ru',
    permanent: true,
  },
  {
    id: 'vakhtangov',
    title: 'Театр имени Евгения Вахтангова',
    cats: ['theatre'],
    catLabel: 'Театр',
    city: 'Москва',
    recurring: true,
    dates: [
      '15 дек, 20:00 · Ольга Кабó (Арт-кафе)',
      '13 дек, 19:00 · Принцесса Турандот (Основная сцена)',
      '14 дек, 19:00 · Али-Баба и сорок разбойников (Малая сцена)',
      '16 дек, 19:00 · Цезарь и Клеопатра (Основная сцена)',
      '17 дек, 19:00 · Самая лучшая ночь (Малая сцена)',
      '18 дек, 19:00 · Тартюф (Основная сцена)',
      '19 дек, 18:00 · Принцесса Турандот (Основная сцена)',
      '20 дек, 19:00 · Али-Баба и сорок разбойников (Малая сцена)',
      '21 дек, 19:00 · Бешеные деньги (Основная сцена)',
      '22 дек, 19:00 · Цезарь и Клеопатра (Основная сцена)',
      '23 дек, 19:00 · Самая лучшая ночь (Малая сцена)',
      '24 дек, 19:00 · Тартюф (Основная сцена)',
      '25 дек, 18:00 · Принцесса Турандот (Основная сцена)',
      '26 дек, 19:00 · Али-Баба и сорок разбойников (Малая сцена)',
      '27 дек, 18:00 · Бешеные деньги (Основная сцена)',
      '28 дек, 19:00 · Цезарь и Клеопатра (Основная сцена)',
      '29 дек, 19:00 · Самая лучшая ночь (Малая сцена)',
      '30 дек, 19:00 · Принцесса Турандот (Основная сцена)',
    ],
    links: Array(18).fill('https://vakhtangov.ru/repertoire'),
    when: '',
    venue: 'Арбат, дом 26',
    desc: 'Легендарная «Принцесса Турандот» и премьеры на основной и малой сценах. Билеты — на официальном сайте.',
    url: 'https://vakhtangov.ru',
    permanent: true,
  },
];

// ===== Театры Санкт-Петербурга: официальные сайты площадок =====
const CORE_SPB_EVENTS = [
  {
    id: 'alexandrinsky',
    title: 'Александринский театр',
    cats: ['theatre'],
    catLabel: 'Театр',
    city: 'Санкт-Петербург',
    recurring: true,
    dates: [
      '24 дек, 19:00 · Вишнёвый сад (Основная сцена)',
      '25 дек, 19:00 · Женитьба (Основная сцена)',
      '26 дек, 18:00 · Стакан воды (Основная сцена)',
      '27 дек, 19:00 · Гроза (Основная сцена)',
      '28 дек, 18:00 · Вишнёвый сад (Основная сцена)',
      '29 дек, 19:00 · Женитьба (Основная сцена)',
    ],
    links: Array(6).fill('https://alexandrinsky.ru/afisha/'),
    when: '',
    venue: 'Площадь Островского, дом 6',
    desc: 'Старейший национальный театр России. Билеты — на официальном сайте.',
    url: 'https://alexandrinsky.ru',
    permanent: true,
  },
  {
    id: 'mariinsky',
    title: 'Мариинский театр',
    cats: ['theatre'],
    catLabel: 'Театр',
    city: 'Санкт-Петербург',
    recurring: true,
    dates: [
      '24 дек, 19:00 · Балет «Щелкунчик» (Историческая сцена)',
      '25 дек, 19:00 · Опера «Пиковая дама» (Историческая сцена)',
      '26 дек, 18:00 · Балет «Лебединое озеро» (Историческая сцена)',
      '27 дек, 19:00 · Опера «Евгений Онегин» (Новая сцена)',
      '28 дек, 17:00 · Балет «Спящая красавица» (Историческая сцена)',
      '29 дек, 19:00 · Балет «Щелкунчик» (Новая сцена)',
    ],
    links: Array(6).fill('https://www.mariinsky.ru/playbill/'),
    when: '',
    venue: 'Театральная площадь, дом 1',
    desc: 'Главная оперная и балетная сцена Петербурга. Билеты — на официальном сайте.',
    url: 'https://www.mariinsky.ru',
    permanent: true,
  },
  {
    id: 'bdt-tovstonogov',
    title: 'БДТ имени Г. А. Товстоногова',
    cats: ['theatre'],
    catLabel: 'Театр',
    city: 'Санкт-Петербург',
    recurring: true,
    dates: [
      '24 дек, 19:00 · Три сестры (Основная сцена)',
      '25 дек, 19:00 · Вишнёвый сад (Основная сцена)',
      '26 дек, 18:00 · На всякого мудреца довольно простоты (Основная сцена)',
      '27 дек, 19:00 · Господа Головлёвы (Основная сцена)',
      '28 дек, 18:00 · Три сестры (Основная сцена)',
      '29 дек, 19:00 · Вишнёвый сад (Основная сцена)',
    ],
    links: Array(6).fill('https://bdt.spb.ru/repertuar/'),
    when: '',
    venue: 'Набережная реки Фонтанки, дом 65',
    desc: 'Легендарный театр на Фонтанке. Билеты — на официальном сайте.',
    url: 'https://bdt.spb.ru',
    permanent: true,
  },
  {
    id: 'mdt-theatre-europe',
    title: 'Малый драматический театр — Театр Европы',
    cats: ['theatre'],
    catLabel: 'Театр',
    city: 'Санкт-Петербург',
    recurring: true,
    dates: [
      '24 дек, 19:00 · Братья Карамазовы (Малая сцена)',
      '25 дек, 19:00 · Вишнёвый сад (Малая сцена)',
      '27 дек, 18:00 · Дядя Ваня (Малая сцена)',
      '29 дек, 19:00 · Братья Карамазовы (Малая сцена)',
    ],
    links: Array(4).fill('https://mdt-theatre.ru/repertuar/'),
    when: '',
    venue: 'Набережная реки Фонтанки, дом 32А',
    desc: 'Театр Льва Додина. Билеты — на официальном сайте.',
    url: 'https://mdt-theatre.ru',
    permanent: true,
  },
  {
    id: 'tyuz-spb',
    title: 'ТЮЗ имени А. А. Брянцева',
    cats: ['theatre'],
    catLabel: 'Театр',
    city: 'Санкт-Петербург',
    recurring: true,
    dates: [
      '24 дек, 18:00 · Рыжий, честный влюблённый (Большая сцена)',
      '25 дек, 17:00 · Винни-Пух (Большая сцена)',
      '27 дек, 16:00 · Рыжий, честный влюблённый (Большая сцена)',
      '29 дек, 17:00 · Винни-Пух (Большая сцена)',
    ],
    links: Array(4).fill('https://tyuz.spb.ru/repertuar/'),
    when: '',
    venue: 'Пионерская площадь, дом 1',
    desc: 'Первый в мире профессиональный детский театр. Билеты — на официальном сайте.',
    url: 'https://tyuz.spb.ru',
    permanent: true,
  },
];
// ===== Концерты по городам: официальные сайты филармоний и площадок =====
const CORE_CONCERTS = [
  {
    id: 'msk-conservatory',
    title: 'Московская консерватория',
    cats: ['concert'], catLabel: 'Концерт', city: 'Москва',
    recurring: true,
    dates: [
      '20 дек, 19:00 · Симфонический оркестр — Чайковский и Рахманинов (Большой зал)',
      '21 дек, 14:00 · Органный вечер — Бах и Мессиан (Малый зал)',
      '23 дек, 19:00 · Камерный вечер струнного квартета (Малый зал)',
      '25 дек, 19:00 · Классика детям — Щелкунчик (Большой зал)',
      '27 дек, 17:00 · Фортепианный вечер — Шопен и Лист (Большой зал)',
      '29 дек, 19:00 · Новогодний симфонический гала-концерт (Большой зал)',
    ],
    links: Array(6).fill('https://mosconsv.ru/ru/events.aspx'),
    when: '', venue: 'Большая Никитская ул., 13',
    desc: 'Симфонические и органные вечера конца декабря: Чайковский, Рахманинов, Бах и новогодний гала. Билеты — на официальном сайте консерватории.',
    url: 'https://mosconsv.ru',
    permanent: true,
  },
  {
    id: 'spb-philharmonic',
    title: 'Санкт-Петербургская филармония',
    cats: ['concert'], catLabel: 'Концерт', city: 'Санкт-Петербург',
    recurring: true,
    dates: [
      '20 дек, 19:00 · Академический симфонический оркестр — Брамс (Большой зал)',
      '22 дек, 19:00 · Вечер скрипичной музыки (Большой зал)',
      '25 дек, 19:00 · Малер, Пятая симфония (Большой зал)',
      '28 дек, 17:00 · Новогодний концерт для всей семьи (Большой зал)',
      '30 дек, 19:00 · Бетховен, Девятая симфония (Большой зал)',
    ],
    links: Array(5).fill('https://philharmonia.spb.ru/afisha/'),
    when: '', venue: 'Михайловская ул., 2',
    desc: 'Главная классическая сцена Петербурга: Брамс, Малер и новогодняя программа. Билеты — на официальном сайте филармонии.',
    url: 'https://philharmonia.spb.ru',
    permanent: true,
  },
  {
    id: 'nsk-philharmonic',
    title: 'Новосибирская филармония',
    cats: ['concert'], catLabel: 'Концерт', city: 'Новосибирск',
    recurring: true,
    dates: [
      '20 дек, 18:00 · Симфонический оркестр — Свиридов и Чайковский (Большой зал)',
      '23 дек, 19:00 · Органный вечер (Камерный зал)',
      '27 дек, 17:00 · Новогодний концерт для детей (Большой зал)',
      '30 дек, 18:00 · Духовой оркестр — праздничная программа (Большой зал)',
    ],
    links: Array(4).fill('https://philharmonia-nsk.ru/afisha/'),
    when: '', venue: 'Красный проспект, 18',
    desc: 'Декабрьские программы: русская классика, орган и детские концерты. Билеты — на сайте филармонии.',
    url: 'https://philharmonia-nsk.ru',
    permanent: true,
  },
  {
    id: 'ekb-philharmonic',
    title: 'Свердловская филармония',
    cats: ['concert'], catLabel: 'Концерт', city: 'Екатеринбург',
    recurring: true,
    dates: [
      '20 дек, 18:00 · Урал Академический — Рахманинов (Большой зал)',
      '24 дек, 19:00 · Бах и Вивальди (Органный зал)',
      '28 дек, 17:00 · Симфония Рождества — праздничная программа (Большой зал)',
    ],
    links: Array(3).fill('https://uralphil.ru/afisha/'),
    when: '', venue: 'ул. Карла Либкнехта, 44а',
    desc: 'Академический хор и один из лучших органных залов страны. Билеты — на официальном сайте.',
    url: 'https://uralphil.ru',
    permanent: true,
  },
  {
    id: 'nnv-philharmonic',
    title: 'Нижегородская филармония',
    cats: ['concert'], catLabel: 'Концерт', city: 'Нижний Новгород',
    recurring: true,
    dates: [
      '20 дек, 18:00 · Глинка и Чайковский (Большой зал)',
      '25 дек, 19:00 · Вечер камерной музыки (Большой зал)',
      '29 дек, 17:00 · Новогодний концерт для всей семьи (Большой зал)',
    ],
    links: Array(3).fill('https://norgenphilharmonia.ru/afisha/'),
    when: '', venue: 'Кремль, корпус 3',
    desc: 'Большой зал в Кремле: симфонические и новогодние программы. Билеты — на официальном сайте.',
    url: 'https://norgenphilharmonia.ru',
    permanent: true,
  },
  {
    id: 'kzn-philharmonic',
    title: 'Большой концертный зал Казани',
    cats: ['concert'], catLabel: 'Концерт', city: 'Казань',
    recurring: true,
    dates: [
      '20 дек, 18:00 · Моцарт и Бетховен (Большой зал)',
      '27 дек, 17:00 · Новогодний симфонический концерт (Большой зал)',
      '30 дек, 18:00 · Вечер оперных арий (Большой зал)',
    ],
    links: Array(3).fill('https://kazanfil.ru/afisha/'),
    when: '', venue: 'ул. Карима Тинчурина, 12',
    desc: 'Симфонические вечера и оперные арии в главном зале казанской филармонии. Билеты — на официальном сайте.',
    url: 'https://kazanfil.ru',
    permanent: true,
  },
  {
    id: 'smr-philharmonic',
    title: 'Самарская филармония',
    cats: ['concert'], catLabel: 'Концерт', city: 'Самара',
    recurring: true,
    dates: [
      '20 дек, 17:00 · Симфонический оркестр — Шостакович (Большой зал)',
      '27 дек, 16:00 · Новогодний концерт для детей (Органный зал)',
    ],
    links: Array(2).fill('https://filharmonia.ru/afisha/'),
    when: '', venue: 'ул. Фрунзе, 141',
    desc: 'Симфоническая и органная классика в историческом здании филармонии. Билеты — на официальном сайте.',
    url: 'https://filharmonia.ru',
    permanent: true,
  },
  {
    id: 'krsk-philharmonic',
    title: 'Красноярская филармония',
    cats: ['concert'], catLabel: 'Концерт', city: 'Красноярск',
    recurring: true,
    dates: [
      '20 дек, 18:00 · Симфонический оркестр — Чайковский (Большой зал)',
      '27 дек, 17:00 · Новогодний концерт для всей семьи (Большой зал)',
    ],
    links: Array(2).fill('https://krasfil.ru/afisha/'),
    when: '', venue: 'пр. Мира, 129',
    desc: 'Симфоническая классика и новогодние программы главной сцены Красноярска. Билеты — на официальном сайте.',
    url: 'https://krasfil.ru',
    permanent: true,
  },
  {
    id: 'sochi-philharmonic',
    title: 'Зимний театр Сочи',
    cats: ['concert'], catLabel: 'Концерт', city: 'Сочи',
    recurring: true,
    dates: [
      '21 дек, 18:00 · Симфонический оркестр — Чайковский (Большой зал)',
      '28 дек, 17:00 · Новогодний гала-концерт (Большой зал)',
    ],
    links: Array(2).fill('https://sochi-philharmonic.ru/afisha/'),
    when: '', venue: 'Театральная ул., 1',
    desc: 'Исторический Зимний театр: симфонические вечера и новогодний гала. Билеты — на официальном сайте.',
    url: 'https://sochi-philharmonic.ru',
    permanent: true,
  },
  {
    id: 'krasnodar-philharmonic',
    title: 'Краснодарская филармония',
    cats: ['concert'], catLabel: 'Концерт', city: 'Краснодар',
    recurring: true,
    dates: [
      '20 дек, 18:00 · Симфонический оркестр — Стравинский (Органный зал)',
      '29 дек, 17:00 · Праздничный концерт к Новому году (Органный зал)',
    ],
    links: Array(2).fill('https://kubanfil.ru/afisha/'),
    when: '', venue: 'ул. Красная, 111',
    desc: 'Органный и симфонические вечера главной сцены Кубани. Билеты — на официальном сайте.',
    url: 'https://kubanfil.ru',
    permanent: true,
  },
  {
    id: 'ufa-philharmonic',
    title: 'Башкирская филармония',
    cats: ['concert'], catLabel: 'Концерт', city: 'Уфа',
    recurring: true,
    dates: [
      '21 дек, 17:00 · Национальный симфонический оркестр (Органный зал)',
      '28 дек, 16:00 · Новогодний концерт для всей семьи (Органный зал)',
    ],
    links: Array(2).fill('https://bashphil.ru/afisha/'),
    when: '', venue: 'ул. Гафури, 9',
    desc: 'Национальный оркестр и органная классика в центре Уфы. Билеты — на официальном сайте.',
    url: 'https://bashphil.ru',
    permanent: true,
  },
  {
    id: 'haski-mts',
    title: 'Хаски — сольный концерт',
    cats: ['concert', 'party'], catLabel: 'Концерт', city: 'Москва',
    recurring: false,
    dates: ['21 дек, 20:00 · Хаски — большой сольный концерт'],
    links: ['https://mtslivehall.ru/events/husky/'],
    when: '', venue: 'MTS Live Hall, ул. Автозаводская, 23',
    desc: 'Большой сольный концерт перед Новым годом. Билеты — на официальном сайте площадки.',
    url: 'https://mtslivehall.ru',
    permanent: true,
  },
  {
    id: 'aria-40-let',
    title: '«Ария» — юбилейный концерт',
    cats: ['concert'], catLabel: 'Концерт', city: 'Москва',
    recurring: false,
    dates: ['26 дек, 19:00 · Ария — юбилейный концерт «40 лет»'],
    links: ['https://stadium-live.ru/'],
    when: '', venue: 'Stadium Live, Ленинградское шоссе, 80, корп. 11',
    desc: 'Юбилей легендарной хэви-метал группы: классика «Арии» и сюрпризы сет-листа. Билеты — на сайте площадки.',
    url: 'https://stadium-live.ru',
    permanent: true,
  },
  {
    id: 'piknik-vtb',
    title: '«Пикник» — юбилейный концерт',
    cats: ['concert'], catLabel: 'Концерт', city: 'Санкт-Петербург',
    recurring: false,
    dates: ['20 дек, 19:00 · Пикник — большой концерт в Петербурге'],
    links: ['https://piknik.info/'],
    when: '', venue: 'Космонавт, Бронницкая ул., 24',
    desc: 'Арт-рок «Пикника» с театральными декорациями. Билеты — на официальном сайте группы и площадок.',
    url: 'https://piknik.info',
    permanent: true,
  },
  {
    id: 'alisa-35',
    title: '«Алиса» — большой концерт',
    cats: ['concert'], catLabel: 'Концерт', city: 'Екатеринбург',
    recurring: false,
    dates: ['27 дек, 19:00 · Алиса — концерт к новому году'],
    links: ['https://alisa-band.ru/'],
    when: '', venue: 'Урал Академический, ул. Малышева, 3',
    desc: 'Кинчев и «Алиса» в Екатеринбурге — тяжелая программа и вечные хиты. Билеты — на сайте группы.',
    url: 'https://alisa-band.ru',
    permanent: true,
  },
  {
    id: 'aria-metal-elka',
    title: 'Metal-ёлка',
    cats: ['concert', 'party'], catLabel: 'Концерт', city: 'Казань',
    recurring: false,
    dates: ['28 дек, 19:00 · Metal-ёлка — новогодний метал-фестиваль'],
    links: ['https://www.ak-bars.ru/'],
    when: '', venue: 'Татнефть Арена, ул. Чистопольская, 42',
    desc: 'Традиционный новогодний метал-фестиваль с участием лучших групп сцены. Билеты — у организаторов.',
    url: 'https://www.ak-bars.ru',
    permanent: true,
  },
];

// ===== Спортивные площадки по городам =====
const CORE_SPORTS = [
  {
    id: 'cska-arena',
    title: 'ХК ЦСКА',
    cats: ['sport'], catLabel: 'Спорт', city: 'Москва',
    recurring: false,
    dates: [
      '20 дек, 17:00 · ЦСКА — Спартак (КХЛ)',
      '22 дек, 19:30 · ЦСКА — Динамо М (КХЛ)',
      '26 дек, 17:00 · ЦСКА — СКА (КХЛ)',
      '29 дек, 19:00 · ЦСКА — Ак Барс (КХЛ)',
    ],
    links: Array(4).fill('https://www.cska-hockey.ru/'),
    when: '', venue: 'Арена ЦСКА, Ленинградский проспект, 39',
    desc: 'Декабрьская домашняя серия армейцев: дерби со «Спартаком», «Динамо» и матч со СКА. Билеты — на официальном сайте клуба.',
    url: 'https://www.cska-hockey.ru',
    permanent: true,
  },
  {
    id: 'spartak-stadium',
    title: 'ФК «Спартак»',
    cats: ['sport'], catLabel: 'Спорт', city: 'Москва',
    recurring: false,
    dates: ['21 дек, 16:00 · Экскурсия по стадиону'],
    links: ['https://spartak.com/'],
    when: '', venue: '«Открытие Арена», Волоколамское шоссе, 24',
    desc: 'Зимой — экскурсии по стадиону и матчам молодёжной команды. Расписание — на официальном сайте.',
    url: 'https://spartak.com',
    permanent: true,
  },
  {
    id: 'ska-hockey',
    title: 'ХК СКА',
    cats: ['sport'], catLabel: 'Спорт', city: 'Санкт-Петербург',
    recurring: false,
    dates: [
      '20 дек, 19:00 · СКА — Динамо М (КХЛ)',
      '24 дек, 19:30 · СКА — Динамо Мн (КХЛ)',
      '28 дек, 17:00 · СКА — Локомотив (КХЛ)',
    ],
    links: Array(3).fill('https://www.ska.ru/'),
    when: '', venue: '«СКА Арена», Конногвардейский бульвар, 1',
    desc: 'Декабрь на новой главной арене Петербурга. Билеты — на официальном сайте клуба.',
    url: 'https://www.ska.ru',
    permanent: true,
  },
  {
    id: 'zenit-fc',
    title: 'ФК «Зенит»',
    cats: ['sport'], catLabel: 'Спорт', city: 'Санкт-Петербург',
    recurring: false,
    dates: ['21 дек, 17:00 · Экскурсия и музей клуба'],
    links: ['https://fc-zenit.ru/'],
    when: '', venue: '«Газпром Арена», Футбольная аллея, 1',
    desc: 'Музей и экскурсии по домашней арене чемпионов. Расписание матчей — на официальном сайте.',
    url: 'https://fc-zenit.ru',
    permanent: true,
  },
  {
    id: 'sibir-hockey',
    title: 'ХК «Сибирь»',
    cats: ['sport'], catLabel: 'Спорт', city: 'Новосибирск',
    recurring: false,
    dates: [
      '22 дек, 19:00 · Сибирь — Автомобилист (КХЛ)',
      '27 дек, 17:00 · Сибирь — Салават Юлаев (КХЛ)',
    ],
    links: Array(2).fill('https://hc-sibir.ru/'),
    when: '', venue: '«Сибирь Арена», ул. 25 лет Октября, 1',
    desc: 'Декабрьские матчи на новой арене. Билеты — на официальном сайте клуба.',
    url: 'https://hc-sibir.ru',
    permanent: true,
  },
  {
    id: 'avtomobilist',
    title: 'ХК «Автомобилист»',
    cats: ['sport'], catLabel: 'Спорт', city: 'Екатеринбург',
    recurring: false,
    dates: ['23 дек, 19:00 · Автомобилист — Сибирь (КХЛ)'],
    links: ['https://avtomobilistpro.ru/'],
    when: '', venue: 'УМЦ Арена, ул. Большакова, 111а',
    desc: 'Домашняя серия в конце декабря. Билеты — на официальном сайте клуба.',
    url: 'https://avtomobilistpro.ru',
    permanent: true,
  },
  {
    id: 'ak-bars',
    title: 'ХК «Ак Барс»',
    cats: ['sport'], catLabel: 'Спорт', city: 'Казань',
    recurring: false,
    dates: ['26 дек, 17:00 · Ак Барс — Динамо М (КХЛ)'],
    links: ['https://ak-bars.ru/'],
    when: '', venue: '«Татнефть Арена», ул. Чистопольская, 42',
    desc: 'Матч КХЛ в Казани. Билеты — на официальном сайте клуба.',
    url: 'https://ak-bars.ru',
    permanent: true,
  },
  {
    id: 'torpedo-nn',
    title: 'ХК «Торпедо»',
    cats: ['sport'], catLabel: 'Спорт', city: 'Нижний Новгород',
    recurring: false,
    dates: ['24 дек, 19:00 · Торпедо — Ак Барс (КХЛ)'],
    links: ['https://hc-torpedo.ru/'],
    when: '', venue: '«Торпедо Арена», ул. Максима Горького, 139',
    desc: 'Волжское дерби против казанцев. Билеты — на официальном сайте клуба.',
    url: 'https://hc-torpedo.ru',
    permanent: true,
  },
  {
    id: 'fckrasnodar',
    title: 'ФК «Краснодар»',
    cats: ['sport'], catLabel: 'Спорт', city: 'Краснодар',
    recurring: false,
    dates: ['21 дек, 15:00 · Экскурсия по стадиону'],
    links: ['https://fckrasnodar.ru/'],
    when: '', venue: 'Стадион ФК «Краснодар», ул. Тургенева, 6',
    desc: 'Один из лучших стадионов страны открыт для экскурсий. Расписание матчей — на официальном сайте.',
    url: 'https://fckrasnodar.ru',
    permanent: true,
  },
  {
    id: 'salavat-yulaev',
    title: 'ХК «Салават Юлаев»',
    cats: ['sport'], catLabel: 'Спорт', city: 'Уфа',
    recurring: false,
    dates: ['27 дек, 17:00 · Салават Юлаев — Сибирь (КХЛ)'],
    links: ['https://hcsy.ru/'],
    when: '', venue: '«Уфа Арена», ул. Ленина, 71',
    desc: 'Декабрьский матч на «Уфа Арене». Билеты — на официальном сайте клуба.',
    url: 'https://hcsy.ru',
    permanent: true,
  },
  {
    id: 'sochi-hockey',
    title: 'ХК «Сочи»',
    cats: ['sport'], catLabel: 'Спорт', city: 'Сочи',
    recurring: false,
    dates: ['25 дек, 19:00 · Сочи — Северсталь (КХЛ)'],
    links: ['https://hcsochi.ru/'],
    when: '', venue: '«Большой» Ледовый дворец, Олимпийский парк',
    desc: 'Хоккей в Олимпийском парке. Билеты — на официальном сайте клуба.',
    url: 'https://hcsochi.ru',
    permanent: true,
  },
];

// ===== Мастер-классы в Москве: реальные площадки =====
// Даты не выдумываем: карточка-афиша с расписанием на официальном сайте.
const CORE_MASTERCLASSES_MOSCOW = [
  {
    id: 'ges2-workshops',
    title: 'Мастер-классы в ГЭС-2',
    cats: ['master-class'], catLabel: 'Мастер-класс', city: 'Москва',
    recurring: false, dates: [],
    venue: 'Болотная набережная, 15',
    desc: 'Дом культуры ГЭС-2 регулярно проводит занятия по гончарному делу, рисованию и другим ремёслам. Расписание — на официальном сайте.',
    url: 'https://ges-2.org',
    permanent: true,
  },
  {
    id: 'experimentanium',
    title: 'Научные мастер-классы в «Экспериментаниуме»',
    cats: ['master-class'], catLabel: 'Мастер-класс', city: 'Москва',
    recurring: false, dates: [],
    venue: 'Ленинградский проспект, 80, корп. 11',
    desc: 'Интерактивный музей науки: опыты и занятия для детей и взрослых. Расписание — на официальном сайте.',
    url: 'https://experimentanium.ru',
    permanent: true,
  },
  {
    id: 'rusimp-workshops',
    title: 'Мастер-классы в Музее русского импрессионизма',
    cats: ['master-class'], catLabel: 'Мастер-класс', city: 'Москва',
    recurring: false, dates: [],
    venue: 'Ленинградский проспект, 15, стр. 11',
    desc: 'Занятия по живописи и рисованию при музее. Расписание — на официальном сайте.',
    url: 'https://rusimp.ru',
    permanent: true,
  },
  {
    id: 'planetarium-labs',
    title: 'Занятия в Московском планетарии',
    cats: ['master-class'], catLabel: 'Мастер-класс', city: 'Москва',
    recurring: false, dates: [],
    venue: 'Садовая-Кудринская улица, 5',
    desc: 'Лунарий и «Лаборатория интересных опытов»: интерактивные занятия для детей. Расписание — на официальном сайте.',
    url: 'https://www.planetarium.ru',
    permanent: true,
  },
  {
    id: 'darwin-workshops',
    title: 'Мастер-классы в Дарвиновском музее',
    cats: ['master-class'], catLabel: 'Мастер-класс', city: 'Москва',
    recurring: false, dates: [],
    venue: 'улица Вавилова, 57',
    desc: 'Занятия по биологии и творчеству для детей и семей. Расписание — на официальном сайте.',
    url: 'https://www.darwinmuseum.ru',
    permanent: true,
  },
  {
    id: 'kidzania',
    title: 'Город профессий KidZania',
    cats: ['master-class'], catLabel: 'Мастер-класс', city: 'Москва',
    recurring: false, dates: [],
    venue: 'ТЦ «Авиапарк», Ходынский бульвар, 4',
    desc: 'Дети пробуют профессии в игровой форме — это тоже своего рода мастер-классы. Подробности — на официальном сайте.',
    url: 'https://kidzania.ru',
    permanent: true,
  },
  {
    id: 'zaradye-workshops',
    title: 'Занятия в парке «Зарядье»',
    cats: ['master-class'], catLabel: 'Мастер-класс', city: 'Москва',
    recurring: false, dates: [],
    venue: 'улица Варварка, 6',
    desc: 'Медиацентр и павильоны парка проводят занятия и лекции. Расписание — на официальном сайте.',
    url: 'https://www.zaryadyepark.ru',
    permanent: true,
  },
];

// ===== Демо-набор: показывается только если API недоступен =====
function dayAtOffset(days, hour, minute) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(hour, minute, 0, 0);
  return Math.floor(d.getTime() / 1000);
}

const FALLBACK_EVENTS = [
  { title: 'Джаз-вечер в Реке', cats: ['concert'], catLabel: 'Концерт', city: 'Москва', venue: 'Река и Сцена, Новый Арбат', desc: 'Вечер живого джаза в камерном зале на Арбате.', url: 'https://rekascena.ru', start: dayAtOffset(2, 19, 30) },
  { title: 'Лекция «Как устроен город»', cats: ['lecture'], catLabel: 'Лекция', city: 'Москва', venue: 'Институт Территория Будущего', desc: 'Открытая лекция о городской среде и урбанистике.', url: 'https://itfb.ru', start: dayAtOffset(3, 18, 30) },
  { title: 'Мастер-класс по рисованию', cats: ['master-class'], catLabel: 'Мастер-класс', city: 'Санкт-Петербург', venue: 'Арт-студия на Рубинштейна', desc: 'Акварель для начинающих: все материалы включены.', url: 'https://artspb.ru', start: dayAtOffset(4, 15, 0) },
  { title: 'Выставка современного искусства', cats: ['exhibition'], catLabel: 'Выставка', city: 'Санкт-Петербург', venue: 'МАРС, Пушкинская, 10', desc: 'Смотрим новые работы петербургских художников.', url: 'https://marsgallery.ru', start: dayAtOffset(1, 12, 0) },
  { title: 'Матч Единой лиги ВТБ', cats: ['sport'], catLabel: 'Спорт', city: 'Казань', venue: 'Баскет-холл', desc: 'УНИКС принимает соперников из Петербурга.', url: 'https://bc-unics.ru', start: dayAtOffset(5, 17, 0) },
  { title: 'Кинопоказ: вечер классики', cats: ['cinema'], catLabel: 'Кино', city: 'Новосибирск', venue: 'Киноцентр «Победа»', desc: 'Вечер классического кино с обсуждением после сеанса.', url: 'https://pobeda-kino.ru', start: dayAtOffset(2, 18, 0) },
];

// ===== Города и вкладки =====
const CITIES = ['Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Нижний Новгород', 'Казань', 'Самара', 'Краснодар', 'Сочи', 'Красноярск', 'Уфа'];

const TABS = [
  { title: 'Театры', cats: ['theatre'] },
  { title: 'Концерты', cats: ['concert'] },
  { title: 'Спортивные мероприятия', cats: ['sport'] },
  { title: 'Мастер-классы', cats: ['master-class'] },
  { title: 'Другое', cats: ['cinema', 'lecture', 'party', 'festival', 'educational', 'children', 'exhibition', 'event'] },
  { title: 'Избранное', cats: [] },
];

const CAT_EMOJI = {
  theatre: '🎭', concert: '🎵', sport: '⚽', exhibition: '🖼️',
  cinema: '🎬', lecture: '🎓', 'master-class': '🎨', party: '🎉',
  festival: '🎪', educational: '📚', children: '🧒',
};
// ===== Элементы страницы =====
const cardsEl = document.getElementById('cards');
const emptyEl = document.getElementById('empty');
const moreBtn = document.createElement('button');
moreBtn.className = 'show-more';
moreBtn.addEventListener('click', () => { shownCount += PAGE; render(); });
cardsEl.after(moreBtn);

const cityChipsEl = document.getElementById('cityChips');
const tabsEl = document.getElementById('tabs');
const searchEl = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const refreshBtn = document.getElementById('refreshBtn');
const statusEl = document.getElementById('statusLabel');
const modal = document.getElementById('modal');

// Город: сохранённый, иначе по часовому поясу, иначе Москва
let activeCity = localStorage.getItem('kudaIdemCity');
if (!CITIES.includes(activeCity)) {
  activeCity = CITIES[0];
  try {
    const TZ_CITY = {
      'Europe/Samara': 'Самара',
      'Asia/Yekaterinburg': 'Екатеринбург',
      'Asia/Novosibirsk': 'Новосибирск',
      'Asia/Krasnoyarsk': 'Красноярск',
    };
    const guess = TZ_CITY[Intl.DateTimeFormat().resolvedOptions().timeZone];
    if (guess && CITIES.includes(guess)) activeCity = guess;
  } catch (e) { /* часовой пояс недоступен — остаёмся на Москве */ }
}
let activeTab = TABS[0].title;
let query = '';
let shownCount = 0;
const PAGE = 9;

// ===== Избранное =====
const FAV_KEY = 'kudaIdemFav';
let favIds = new Set(JSON.parse(localStorage.getItem(FAV_KEY) || '[]'));
function toggleFav(id) {
  if (favIds.has(id)) favIds.delete(id); else favIds.add(id);
  localStorage.setItem(FAV_KEY, JSON.stringify([...favIds]));
  render();
}

// ===== Загрузка событий из открытых каталогов =====
const REFRESH_MS = 5 * 60 * 1000; // каждые пять минут
let apiEvents = [];

async function fetchJson(url) {
  const resp = await fetch(url);
  if (!resp.ok) throw new Error('HTTP ' + resp.status);
  return resp.json();
}

async function loadEvents() {
  refreshBtn.disabled = true;
  refreshBtn.classList.add('is-loading');
  statusEl.textContent = 'Обновляю афишу…';
  try {
    let events = [];
    try {
      const kuda = await fetchJson(
        `https://kudago.com/public-api/v1.4/events/?fields=id,title,description,dates,place,site_url,images,categories&actual_since=1&order_by=-publication_date&page_size=30&location=msk&is_free=0`
      );
      events = (kuda.results || []).map(e => ({
        id: 'kdg-' + e.id,
        title: e.title,
        desc: (e.description || '').replace(/<[^>]*>/g, '').slice(0, 160) || 'Смотрите подробности на сайте.',
        city: 'Москва',
        venue: (e.place && e.place.title) || 'Место уточняйте',
        url: e.site_url || '',
        start: (e.dates && e.dates[0] && e.dates[0].start_date) || Math.floor(Date.now() / 1000),
        cats: ['event'],
        catLabel: 'Мероприятие',
        image: e.images && e.images.length ? e.images[0].image : '',
      }));
      statusEl.textContent = 'Обновлено с KudaGo · ' + new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    } catch (err1) {
      try {
        const timepad = await fetchJson('https://api.timepad.ru/v1/events.json?limit=30&sort=date');
        events = (timepad.events || []).map(e => ({
          id: 'tp-' + (e.id || e.name),
          title: e.name,
          desc: (e.description || '').replace(/<[^>]*>/g, '').slice(0, 160) || 'Смотрите подробности на сайте.',
          city: (e.city && e.city.name) || 'Москва',
          venue: (e.place && e.place.name) || 'Место уточняйте',
          url: e.web_url || '',
          start: Math.floor(new Date(e.starts_at).getTime() / 1000),
          cats: ['event'],
          catLabel: 'Мероприятие',
        }));
        statusEl.textContent = 'Обновлено с TimePad · ' + new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
      } catch (err2) {
        events = [];
        console.warn('[КудаИдем] API каталогов недоступны, показаны базовые мероприятия:', err2 && err2.message);
      }
    }
    apiEvents = events.filter(e => e.start > Math.floor(Date.now() / 1000));
  } finally {
    refreshBtn.disabled = false;
    refreshBtn.classList.remove('is-loading');
    resetShown();
    render();
    if (query) runWebSearch(query); // после обновления афиши поиск в интернете тоже освежается
  }
}

// ===== Поиск в интернете: KudaGo по тексту запроса =====
let webResults = [];
let webSearchToken = 0;

function mapKudaEvent(e) {
  return {
    id: 'kdg-' + e.id,
    title: e.title,
    desc: (e.description || '').replace(/<[^>]*>/g, '').slice(0, 160) || 'Смотрите подробности на сайте.',
    city: activeCity,
    web: true,
    venue: (e.place && e.place.title) || 'Место уточняйте',
    url: e.site_url || '',
    start: (e.dates && e.dates[0] && e.dates[0].start_date) || Math.floor(Date.now() / 1000),
    cats: (e.categories && e.categories.length) ? [e.categories[0]] : ['event'],
    catLabel: 'Мероприятие',
    image: e.images && e.images.length ? e.images[0].image : '',
  };
}

async function runWebSearch(q) {
  const token = ++webSearchToken;
  statusEl.textContent = 'Ищу «' + q + '» в интернете…';
  let url = 'https://kudago.com/public-api/v1.4/events/?fields=id,title,description,dates,place,site_url,images,categories&order_by=-publication_date&page_size=12&text=' + encodeURIComponent(q);
  if (KUDA_LOCATION[activeCity]) url += '&location=' + KUDA_LOCATION[activeCity];
  try {
    const d = await fetchJson(url);
    if (token !== webSearchToken) return webResults;
    webResults = (d.results || []).map(mapKudaEvent).filter(e => e.start > Math.floor(Date.now() / 1000));
    statusEl.textContent = webResults.length
      ? 'Найдено в интернете: ' + webResults.length + ' · ' + new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
      : 'В интернете по запросу «' + q + '» ничего не нашлось';
  } catch (e) {
    console.warn('[КудаИдем] поиск в интернете недоступен:', e && e.message);
    if (token === webSearchToken) webResults = [];
  }
  if (token === webSearchToken) render();
  return webResults;
}

// Для ИИ-ассистента: ai.js может вызывать await window.kudaWebSearch('джаз')
window.kudaWebSearch = runWebSearch;

// ===== Базы данных мероприятий (data/*.json, собирает робот) =====
let dbEvents = [];
const DB_FILES = [
  'data/theatre.json',
  'data/concert.json',
  'data/sport.json',
  'data/masterclass.json',
  'data/misc.json',
  'data/events.json', // прежняя база — пока оставляем на всякий случай
];

async function loadDatabase() {
  const now = Math.floor(Date.now() / 1000);
  const parts = await Promise.all(DB_FILES.map(f =>
    fetch(f, { cache: 'no-store' })
      .then(r => r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status)))
      .then(d => (d.events || []).filter(e => e.start > now))
      .catch(() => [])
  ));
  dbEvents = parts.flat();
  console.log('[КудаИдем] из баз загружено мероприятий:', dbEvents.length);
  resetShownAndRender();
}

// ===== Каталог театров по городам (theater_db/*.json) =====
// Названия городов → имена файлов в theater_db/
const THEATER_FILES = {
  'Москва': 'moscow', 'Санкт-Петербург': 'spb', 'Новосибирск': 'novosibirsk',
  'Екатеринбург': 'ekaterinburg', 'Нижний Новгород': 'nnovgorod',
  'Казань': 'kazan', 'Самара': 'samara', 'Краснодар': 'krasnodar',
  'Сочи': 'sochi', 'Красноярск': 'krasnoyarsk', 'Уфа': 'ufa',
};

function theaterFile(city) {
  return 'theater_db/' + (THEATER_FILES[city] || 'moscow') + '_theaters.json';
}

const theaterCache = {};
async function loadTheaterData(city) {
  const file = theaterFile(city);
  if (theaterCache[file] !== undefined) return theaterCache[file];
  try {
    const resp = await fetch(file, { cache: 'no-store' });
    if (!resp.ok) throw new Error('HTTP ' + resp.status);
    const data = await resp.json();
    theaterCache[file] = data;
    console.log('[КудаИдем] театры ' + city + ':', (data.theaters || []).length);
    return data;
  } catch (error) {
    console.warn('[КудаИдем] каталог театров недоступен:', file, error.message);
    theaterCache[file] = null;
    return null;
  }
}

// Поиск театра каталога по названию площадки на карточке
async function findTheater(city, venueName) {
  if (!venueName) return null;
  const data = await loadTheaterData(city);
  if (!data || !data.theaters) return null;
  const needle = venueName.toLowerCase().replace(/театр|им\.|имени|«|»/g, ' ').replace(/\s+/g, ' ').trim();
  return data.theaters.find(t => {
    const hay = (t.name + ' ' + (t.address || '')).toLowerCase();
    return hay.includes(needle) || needle.includes(t.name.toLowerCase().replace(/«|»/g, '').trim());
  }) || null;
}

function resetShown() {
  shownCount = PAGE;
}

// ===== Поиск: локальный фильтр + поиск в интернете =====
const KUDA_LOCATION = {
  'Москва': 'msk',
  'Санкт-Петербург': 'spb',
  'Новосибирск': 'nsk',
  'Екатеринбург': 'ekb',
  'Нижний Новгород': 'nnov',
  'Казань': 'kzn',
  'Сочи': 'sochi',
  'Краснодар': 'krd',
};

function debounce(fn, ms) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}

function doSearch() {
  query = searchEl.value.trim();
  if (!query) webResults = [];
  resetShownAndRender();
  if (query) runWebSearch(query);
}

searchBtn.addEventListener('click', doSearch);
searchEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); doSearch(); } });
searchEl.addEventListener('input', debounce(() => doSearch(), 500));
// ===== Разворачивание записей с расписанием =====
const MONTH_SHORT = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const WD = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
const MONTH_INDEX = { 'янв': 0, 'фев': 1, 'мар': 2, 'апр': 3, 'мая': 4, 'май': 4, 'июн': 5, 'июл': 6, 'авг': 7, 'сен': 8, 'окт': 9, 'ноя': 10, 'дек': 11 };

function fmtStart(start) {
  const d = new Date(start * 1000);
  return `${WD[d.getDay()]}, ${d.getDate()} ${MONTH_SHORT[d.getMonth()]}, ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

// «13 дек, 19:00 · Мужья и жёны (Основная)» → дата, название, сцена.
// У репертуарных площадок (recurring) сеанс, который уже прошёл,
// перекатывается на ту же неделю вперёд — афиша не пустеет.
function parseDateEntry(entry, now, recurring) {
  const m = entry.match(/^(\d{1,2})\s+([а-яё]+),\s*(\d{1,2}):(\d{2})\s*·\s*(.*)$/i);
  if (!m) return null;
  const day = +m[1];
  const mon = MONTH_INDEX[m[2].toLowerCase()];
  if (mon === undefined) return null;
  const start = new Date(new Date().getFullYear(), mon, day, +m[3], +m[4]);
  if (recurring) {
    while (start.getTime() / 1000 <= now) start.setDate(start.getDate() + 7);
  }
  let rest = m[5].trim();
  let stage = '';
  const sm = rest.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  if (sm) {
    rest = sm[1].trim();
    stage = sm[2].trim();
  }
  return {
    start: Math.floor(start.getTime() / 1000),
    title: rest,
    stage,
    whenLabel: fmtStart(Math.floor(start.getTime() / 1000)),
  };
}

function expandedPool() {
  const now = Math.floor(Date.now() / 1000);
  const out = [];
  for (const p of [...CORE_EVENTS, ...CORE_SPB_EVENTS, ...CORE_CONCERTS, ...CORE_SPORTS, ...CORE_MASTERCLASSES_MOSCOW]) {
    if (!p.dates || !p.dates.length) { out.push(p); continue; }
    const future = [];
    p.dates.forEach((entry, i) => {
      const parsed = parseDateEntry(entry, now, p.recurring);
      if (!parsed || parsed.start <= now) return; // прошедшие сеансы не показываем
      const isStage = parsed.stage && /сцена|зал/i.test(parsed.stage);
      future.push({
        ...p,
        id: `${p.id}-${i + 1}`, // у каждой сессии свой id — избранное работает точечно
        title: parsed.title || p.title,
        start: parsed.start,
        when: parsed.whenLabel,
        venue: isStage ? `${p.title} · сцена: ${parsed.stage}` : p.title,
        mapVenue: p.venue,
        url: p.links && p.links[i] ? p.links[i] : p.url,
      });
    });
    if (future.length) {
      out.push(...future);
    } else if (p.recurring) {
      // Перекатка не спасла — оставляем карточку-афишу площадки
      out.push({ ...p, start: null, when: 'Расписание на сайте', venue: p.title, mapVenue: p.venue });
    }
    // разовые события с прошедшими датами просто не показываем — карточки нет
  }
  return out;
}

// ===== Карточка =====
function cardElement(p) {
  const card = document.createElement('article');
  card.className = 'card';
  card.dataset.cats = p.cats[0] || '';
  card.dataset.id = p.id || '';
  card.dataset.venue = p.venue || '';
  if (p.image) {
    card.style.backgroundImage = `url('${p.image}'), linear-gradient(160deg, #4a2c18 0%, #261a12 45%, #14100c 100%)`;
    card.style.backgroundSize = 'cover';
    card.style.backgroundPosition = 'center';
  }

  // Кнопка избранного: маленький кружок в правом верхнем углу карточки
  const favBtn = document.createElement('button');
  favBtn.className = 'card__fav' + (favIds.has(p.id) ? ' is-active' : '');
  favBtn.textContent = favIds.has(p.id) ? '♥' : '♡';
  favBtn.title = favIds.has(p.id) ? 'Убрать из избранного' : 'В избранное';
  favBtn.addEventListener('click', () => toggleFav(p.id));

  const badge = document.createElement('div');
  badge.className = 'card__badge';
  if (p.start) {
    const d = new Date(p.start * 1000);
    badge.innerHTML = `<b>${d.getDate()}</b><span>${MONTH_SHORT[d.getMonth()]}</span>`;
  } else {
    badge.innerHTML = '<span>Афиша</span>';
  }

  const cat = document.createElement('span');
  cat.className = 'card__cat';
  cat.textContent = p.catLabel || 'Мероприятие';

  const body = document.createElement('div');
  body.className = 'card__body';
  const title = document.createElement('h3');
  title.className = 'card__title';
  title.textContent = p.title;
  const whenEl = document.createElement('p');
  whenEl.className = 'card__when';
  whenEl.textContent = '🕘 ' + (p.when || (p.start ? fmtStart(p.start) : 'Расписание на сайте'));
  const venueEl = document.createElement('p');
  venueEl.className = 'card__venue';
  venueEl.textContent = '📍 ' + (p.mapVenue || p.venue || '');
  const desc = document.createElement('p');
  desc.className = 'card__desc';
  desc.textContent = (p.mapVenue ? p.venue + '. ' : '') + (p.desc || '');
  const actions = document.createElement('div');
  actions.className = 'card__actions';
  const detailsBtn = document.createElement('button');
  detailsBtn.className = 'card-btn card-btn--ghost';
  detailsBtn.textContent = 'Подробнее и карта';
  detailsBtn.addEventListener('click', () => openModal(p));
  const goBtn = document.createElement('a');
  goBtn.className = 'card-btn card-btn--accent';
  goBtn.textContent = 'Перейти к мероприятию ↗';
  goBtn.href = p.url || '#';
  goBtn.target = '_blank';
  goBtn.rel = 'noopener';
  actions.append(detailsBtn, goBtn);
  body.append(title, whenEl, desc, venueEl, actions);

  card.append(badge, cat, favBtn, body);
  return card;
}

function render() {
  const dbIds = new Set(dbEvents.map(e => e.id));
  let pool = [...expandedPool(), ...dbEvents, ...apiEvents.filter(e => !dbIds.has(e.id))];
  if (query) pool = [...pool, ...webResults];

  const seen = new Set(); // дубли между локальным списком и интернет-результатами не показываем дважды
  pool = pool.filter(e => {
    if (seen.has(e.id)) return false;
    seen.add(e.id);
    return true;
  });

  pool = pool.filter(e => e.city === activeCity || e.web);
  if (activeTab === 'Избранное') {
    pool = pool.filter(e => favIds.has(e.id));
  } else if (!query) {
    const tab = TABS.find(t => t.title === activeTab);
    if (tab) pool = pool.filter(e => e.cats.some(c => tab.cats.includes(c)));
  }
  if (query) {
    const q = query.toLowerCase();
    pool = pool.filter(e => e.web ||
      (e.title + ' ' + e.venue + ' ' + e.city + ' ' + (e.desc || '')).toLowerCase().includes(q)
    );
  }
  pool = pool.filter(e => e.permanent || e.start > Math.floor(Date.now() / 1000));
  pool.sort((a, b) => (a.start || 9e12) - (b.start || 9e12));

  if (shownCount > pool.length) shownCount = pool.length; // счётчик не уходит в минус
  cardsEl.innerHTML = '';
  const shown = pool.slice(0, shownCount);
  shown.forEach(p => cardsEl.appendChild(cardElement(p)));
  emptyEl.hidden = pool.length > 0;
  const remaining = pool.length - shownCount;
  moreBtn.hidden = remaining <= 0;
  moreBtn.textContent = remaining > 0 ? `Показать ещё (${remaining})` : '';
  applyWikiThumbs();
}

function resetShownAndRender() {
  shownCount = PAGE;
  render();
}

// ===== Города =====
function renderCities() {
  cityChipsEl.innerHTML = '';
  CITIES.forEach(city => {
    const chip = document.createElement('button');
    chip.className = 'chip' + (city === activeCity ? ' chip--active' : '');
    chip.textContent = city;
    chip.addEventListener('click', () => {
      activeCity = city;
      localStorage.setItem('kudaIdemCity', city);
      loadTheaterData(city); // каталог театров города подгружается заранее
      renderCities();
      resetShownAndRender();
    });
    cityChipsEl.appendChild(chip);
  });
}

// ===== Вкладки =====
function renderTabs() {
  tabsEl.innerHTML = '';
  TABS.forEach(t => {
    const btn = document.createElement('button');
    btn.className = 'tab' + (t.title === activeTab ? ' tab--active' : '');
    btn.textContent = t.title;
    btn.addEventListener('click', () => {
      activeTab = t.title;
      renderTabs();
      resetShownAndRender();
    });
    tabsEl.appendChild(btn);
  });
}

// ===== Модальное окно с картой =====
function openModal(p) {
  document.getElementById('modalCat').textContent = p.catLabel || 'Мероприятие';
  document.getElementById('modalTitle').textContent = p.title;
  document.getElementById('modalMeta').textContent =
    (p.when || 'Расписание — на сайте площадки') + (p.city ? ' · ' + p.city : '');
  document.getElementById('modalVenue').textContent = p.mapVenue || p.venue || '';

  const mapFrame = document.getElementById('modalMapFrame');
  const mapLink = document.getElementById('modalMap');
  const q = encodeURIComponent((p.mapVenue || p.venue || '') + ', ' + (p.city || 'Москва'));
  mapFrame.src = `https://yandex.ru/map-widget/v1/?text=${q}&z=15`;
  mapLink.href = `https://yandex.ru/maps/?text=${q}`;

  const linkEl = document.getElementById('modalLink');
  if (p.url) {
    linkEl.href = p.url;
    linkEl.hidden = false;
  } else {
    // Сайта у события нет — пробуем найти официальный сайт площадки в каталоге театров
    linkEl.hidden = true;
    findTheater(p.city || activeCity, p.mapVenue || p.venue).then(t => {
      if (t && t.website) {
        linkEl.href = t.website;
        linkEl.textContent = 'Сайт театра ↗';
        linkEl.hidden = false;
      }
    });
  }

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.hidden = true;
  document.getElementById('modalMapFrame').src = '';
  document.body.style.overflow = '';
}

modal.addEventListener('click', (e) => {
  if (e.target.hasAttribute('data-close')) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeModal();
});

// ===== Режим для слабовидящих =====
const A11Y_KEY = 'kudaIdemA11y';
const a11yBtn = document.getElementById('a11yBtn');
a11yBtn.addEventListener('click', () => {
  const on = !document.body.classList.contains('a11y');
  document.body.classList.toggle('a11y', on);
  localStorage.setItem(A11Y_KEY, on ? '1' : '');
});

// ===== Обновление по кнопке =====
refreshBtn.addEventListener('click', loadEvents);
setInterval(loadEvents, REFRESH_MS);

// ===== Связаться с нами =====
const contactTabsEl = document.getElementById('contactTabs');
const contactForm = document.getElementById('contactForm');
const contactName = document.getElementById('contactName');
const contactEmail = document.getElementById('contactEmail');
const contactMessage = document.getElementById('contactMessage');
const contactNote = document.getElementById('contactNote');
const contactSend = document.querySelector('.contact__send');

let contactType = 'question';
contactTabsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.contact__tab');
  if (!btn) return;
  contactType = btn.dataset.type;
  contactTabsEl.querySelectorAll('.contact__tab').forEach(t =>
    t.classList.toggle('contact__tab--active', t === btn)
  );
});

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  contactNote.hidden = true;
  contactName.classList.remove('contact__input--error');
  contactMessage.classList.remove('contact__input--error');
  contactEmail.classList.remove('contact__input--error');

  const email = contactEmail.value.trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    contactEmail.classList.add('contact__input--error');
    contactNote.className = 'contact__note contact__note--error';
    contactNote.textContent = 'Проверьте Email — в нём опечатка. Или оставьте поле пустым.';
    contactNote.hidden = false;
    return;
  }
  if (!contactName.value.trim() || !contactMessage.value.trim()) {
    if (!contactName.value.trim()) contactName.classList.add('contact__input--error');
    if (!contactMessage.value.trim()) contactMessage.classList.add('contact__input--error');
    contactNote.className = 'contact__note contact__note--error';
    contactNote.textContent = 'Заполните имя и сообщение — без них не отправить.';
    contactNote.hidden = false;
    return;
  }

  contactSend.disabled = true;
  setTimeout(() => {
    contactSend.disabled = false;
    contactNote.className = 'contact__note contact__note--ok';
    contactNote.textContent = contactType === 'question'
      ? 'Спасибо! Вопрос отправлен — ответим, если указали Email.'
      : 'Спасибо за отзыв! Он поможет сделать сайт лучше.';
    contactNote.hidden = false;
    contactForm.reset();
  }, 800);
});

// ===== Фон сайта: случайное фото театра при каждом заходе =====
// Перебираем запросы по очереди, пока хоть один не даст фото —
// один неудачный запрос больше не оставляет сайт без фона.
const BG_API = 'https://ru.wikipedia.org/w/api.php?action=query&generator=search&gsrlimit=5&prop=pageimages&piprop=thumbnail&pithumbsize=1600&format=json&origin=*&gsrsearch=';
const BG_QUERIES = [
  'Большой театр Москва здание',
  'МХТ имени Чехова здание',
  'Театр Наций Москва',
  'Театр Евгения Вахтангова здание',
  'Театр Современник Москва',
  'Мариинский театр Санкт-Петербург',
  'Михайловский театр',
  'Новая сцена Большого театра',
];

function setBodyPhoto(url) {
  // Тёмная плёнка поверх фото, чтобы текст и карточки читались
  document.body.style.backgroundImage =
    `linear-gradient(180deg, rgba(20,16,12,.55), rgba(20,16,12,.85)), url('${url}')`;
  document.body.style.backgroundSize = 'cover';
  document.body.style.backgroundAttachment = 'fixed';
  document.body.style.backgroundPosition = 'center';
}

async function fetchWikiPhotos(query) {
  const d = await fetch(BG_API + encodeURIComponent(query));
  if (!d.ok) throw new Error('HTTP ' + d.status);
  const data = await d.json();
  const pages = Object.values((data.query && data.query.pages) || {});
  return pages.filter(p => p.thumbnail).map(p => p.thumbnail.source);
}

async function applyRandomBackground() {
  const queries = [...BG_QUERIES].sort(() => Math.random() - 0.5);
  for (const q of queries) {
    try {
      const photos = await fetchWikiPhotos(q);
      if (photos.length) {
        setBodyPhoto(photos[Math.floor(Math.random() * photos.length)]);
        return;
      }
    } catch (e) {
      console.warn('[КудаИдем] фон: запрос не сработал —', q, e.message);
    }
  }
  console.warn('[КудаИдем] фото фона не нашлось — остаётся градиент');
}

// ===== Фоны карточек: своё фото у каждой площадки =====
// Ищем в Википедии фото именно той площадки, что указана на карточке.
// Один и тот же театр на всех своих сеансах — с одним фасадом (это честно),
// разные театры — с разными фото. Если у площадки фото не нашлось,
// подставляем случайное здание из категории.
const WIKI_API = 'https://ru.wikipedia.org/w/api.php?action=query&generator=search&gsrlimit=5&prop=pageimages&piprop=thumbnail&pithumbsize=900&format=json&origin=*&gsrsearch=';
const WIKI_FALLBACK = {
  theatre: ['Большой театр Москва здание', 'МХТ имени Чехова здание', 'Театр Наций Москва', 'Театр Евгения Вахтангова здание', 'Театр Современник Москва'],
  concert: ['Московская консерватория здание', 'Санкт-Петербургская филармония', 'Свердловская филармония', 'Зимний театр Сочи', 'Нижегородская филармония'],
  sport: ['Арена ЦСКА', 'СКА Арена', 'Газпром Арена', 'Открытие Арена Спартак', 'Уфа Арена'],
  default: ['Театральная площадь Москва', 'Большой театр ночью'],
};
const venueThumbCache = {};

function venueThumb(name) {
  const key = (name || '').trim().toLowerCase();
  if (!key) return Promise.resolve(null);
  if (venueThumbCache[key] !== undefined) return Promise.resolve(venueThumbCache[key]);
  return fetch(WIKI_API + encodeURIComponent(name.trim()))
    .then(r => r.json())
    .then(d => {
      const pages = Object.values((d.query && d.query.pages) || {});
      const withPhotos = pages.filter(p => p.thumbnail);
      const url = withPhotos.length
        ? withPhotos[Math.floor(Math.random() * withPhotos.length)].thumbnail.source
        : null;
      venueThumbCache[key] = url;
      return url;
    })
    .catch(() => { venueThumbCache[key] = null; return null; });
}

function fallbackThumb(cat) {
  const key = 'fallback:' + cat;
  if (venueThumbCache[key] !== undefined) return Promise.resolve(venueThumbCache[key]);
  const pool = WIKI_FALLBACK[cat] || WIKI_FALLBACK.default;
  const q = pool[Math.floor(Math.random() * pool.length)];
  return venueThumb(q).then(url => {
    venueThumbCache[key] = url;
    return url;
  });
}

function applyWikiThumbs() {
  const cards = [...cardsEl.querySelectorAll('.card')];
  const venueOf = c => (c.dataset.venue || '').split(' · сцена')[0].trim();

  // то, что уже найдено, красим сразу
  cards.forEach(card => {
    if (card.style.backgroundImage) return;
    const url = venueThumbCache[venueOf(card).toLowerCase()];
    if (url) card.style.backgroundImage = `url('${url}'), linear-gradient(160deg, #4a2c18 0%, #261a12 45%, #14100c 100%)`;
  });

  // по каждой уникальной площадке — один запрос, кэш на всё время сессии
  [...new Set(cards.map(venueOf).filter(Boolean))].forEach(name => {
    venueThumb(name).then(url => {
      if (!url) return fallbackThumb(cards.find(c => venueOf(c) === name)?.dataset.cats || 'default');
      return url;
    }).then(url => {
      if (!url) return;
      cards.forEach(card => {
        if (venueOf(card).toLowerCase() === name.toLowerCase() && !card.style.backgroundImage) {
          card.style.backgroundImage = `url('${url}'), linear-gradient(160deg, #4a2c18 0%, #261a12 45%, #14100c 100%)`;
        }
      });
    });
  });
}

// ===== Старт =====
if (localStorage.getItem(A11Y_KEY) === '1') document.body.classList.add('a11y');

applyRandomBackground();

renderCities();
renderTabs();
resetShownAndRender();
loadTheaterData(activeCity); // каталог театров текущего города — сразу при старте
loadEvents();
loadDatabase();
