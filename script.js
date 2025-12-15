// --- 1. БАЗА ДАННЫХ (Имитация) ---

// ИЗМЕНЕНИЕ (Req 1/2): Во всех каталогах теперь по 12 товаров
const allProducts = {
    'fruits': [
        { id: 'f1', name: 'Яблоки "Ред" (1 кг)', price: 120, img: 'img/фрукт/яблоки.jpg' },
        { id: 'f2', name: 'Бананы Эквадор (1 кг)', price: 85, img: 'img/фрукт/бананы.jpg' },
        { id: 'f3', name: 'Апельсины Марокко (1 кг)', price: 150, img: 'img/фрукт/апельсин.jpg' },
        { id: 'f4', name: 'Виноград "Кишмиш" (1 кг)', price: 250, img: 'img/фрукт/виноград.jpg' },
        { id: 'f5', name: 'Манго "Кент" (1 кг)', price: 300, img: 'img/фрукт/Манго Кент.jpg' },
        { id: 'f6', name: 'Лимоны (1 кг)', price: 180, img: 'img/фрукт/лимоны.jpg' },
        { id: 'f7', name: 'Киви (1 кг)', price: 220, img: 'img/фрукт/киви.jpg' },
        { id: 'f8', name: 'Груши "Конференц" (1 кг)', price: 190, img: 'img/фрукт/груша.jpg' },
        { id: 'f9', name: 'Авокадо "Хасс" (1 кг)', price: 110, img: 'img/фрукт/авокадо.jpg' },
        { id: 'f10', name: 'Гранат (1 кг)', price: 280, img: 'img/фрукт/гранат.jpg' },
        { id: 'f11', name: 'Слива (1 кг)', price: 210, img: 'img/фрукт/слива.jpg' },
        { id: 'f12', name: 'Ананас (1 кг)', price: 400, img: 'img/фрукт/ананас.jpg' }
    ],
    'vegetables': [
        { id: 'v1', name: 'Помидоры "Черри" (1 кг)', price: 300, img: 'img/овощ/помидоры.jpg' },
        { id: 'v2', name: 'Огурцы (1 кг)', price: 140, img: 'img/овощ/огурцы.jpg' },
        { id: 'v3', name: 'Картофель молодой (1 кг)', price: 50, img: 'img/овощ/картофель.jpg' },
        { id: 'v4', name: 'Морковь (1 кг)', price: 40, img: 'img/овощ/морковь.jpg' },
        { id: 'v5', name: 'Капуста белокочанная (1 кг)', price: 60, img: 'img/овощ/капуста.jpg' },
        { id: 'v6', name: 'Перец "Рамиро" (1 кг)', price: 350, img: 'img/овощ/перец.jpg' },
        { id: 'v7', name: 'Лук репчатый (1 кг)', price: 35, img: 'img/овощ/лук.jpg' },
        { id: 'v8', name: 'Баклажаны (1 кг)', price: 190, img: 'img/овощ/баклажаны.jpg' },
        { id: 'v9', name: 'Кабачки (1 кг)', price: 130, img: 'img/овощ/кабачки.jpg' },
        { id: 'v10', name: 'Чеснок (1 кг)', price: 250, img: 'img/овощ/чеснок.jpg' },
        { id: 'v11', name: 'Редис (1 кг)', price: 90, img: 'img/овощ/редис.jpg' },
        { id: 'v12', name: 'Зелень (Укроп)', price: 70, img: 'img/овощ/укроп.jpg' }
    ],
    'dairy': [
        { id: 'd1', name: 'Молоко 3.2%', price: 90, img: 'img/молоко/молоко.jpg' },
        { id: 'd2', name: 'Сыр "Российский"', price: 220, img: 'img/молоко/сыр рос.jpg' },
        { id: 'd3', name: 'Творог 9%', price: 130, img: 'img/молоко/творог.jpg' },
        { id: 'd4', name: 'Кефир 1%', price: 85, img: 'img/молоко/кефир.jpg' },
        { id: 'd5', name: 'Масло сливочное', price: 180, img: 'img/молоко/сливочное.jpg' },
        { id: 'd6', name: 'Сметана 20%', price: 95, img: 'img/молоко/сметана.jpg' },
        { id: 'd7', name: 'Йогурт "Греческий"', price: 70, img: 'img/молоко/йогурт.jpg' },
        { id: 'd8', name: 'Сливки 10%', price: 110, img: 'img/молоко/сливки.jpg' },
        { id: 'd9', name: 'Сыр "Пармезан"', price: 450, img: 'img/молоко/сыр пармезан.jpg' },
        { id: 'd10', name: 'Ряженка', price: 90, img: 'img/молоко/ряженка.jpg' },
        { id: 'd11', name: 'Яйца С1 10шт', price: 120, img: 'img/молоко/яйца.jpg' },
        { id: 'd12', name: 'Сыр "Моцарелла"', price: 190, img: 'img/молоко/сыр моцарелла.jpg' }
    ],
    'meat': [
        { id: 'm1', name: 'Говядина, вырезка', price: 700, img: 'img/мясо/говядина.jpg' },
        { id: 'm2', name: 'Куриное филе', price: 350, img: 'img/мясо/курица.jpg' },
        { id: 'm3', name: 'Свиная шея', price: 450, img: 'img/мясо/не халяль.jpg' },
        { id: 'm4', name: 'Фарш "Домашний"', price: 250, img: 'img/мясо/фарш.jpg' },
        { id: 'm5', name: 'Индейка, филе', price: 500, img: 'img/мясо/индейка.jpg' },
        { id: 'm6', name: 'Сосиски "Молочные"', price: 280, img: 'img/мясо/сосиски.jpg' },
        { id: 'm7', name: 'Колбаса "Докторская"', price: 320, img: 'img/мясо/колбаса.jpg' },
        { id: 'm8', name: 'Бекон', price: 290, img: 'img/мясо/бекон.jpg' },
        { id: 'm9', name: 'Куриные ножки', price: 220, img: 'img/мясо/кур ножки.jpg' },
        { id: 'm10', name: 'Печень говяжья', price: 280, img: 'img/мясо/печень.jpg' },
        { id: 'm11', name: 'Ребра свиные', price: 410, img: 'img/мясо/ребра.jpg' },
        { id: 'm12', name: 'Курица (тушка)', price: 240, img: 'img/мясо/тушка.jpg' }
    ],
    'bakery': [
        { id: 'b1', name: 'Хлеб "Бородинский"', price: 60, img: 'img/выпечка/хлеб.jpg' },
        { id: 'b2', name: 'Багет "Французский"', price: 70, img: 'img/выпечка/Багет.jpg' },
        { id: 'b3', name: 'Круассан', price: 80, img: 'img/выпечка/Круассан.jpg' },
        { id: 'b4', name: 'Булочка "Синнабон"', price: 120, img: 'img/выпечка/синнабон.jpg' },
        { id: 'b5', name: 'Лаваш армянский', price: 50, img: 'img/выпечка/лаваш.jpg' },
        { id: 'b6', name: 'Чизкейк "Нью-Йорк"', price: 250, img: 'img/выпечка/чизкейк.jpg' },
        { id: 'b7', name: 'Хлеб "Нарезной"', price: 55, img: 'img/выпечка/нарезной.jpg' },
        { id: 'b8', name: 'Ватрушка с творогом', price: 65, img: 'img/выпечка/ватрушка.jpg' },
        { id: 'b9', name: 'Пирожное "Картошка"', price: 75, img: 'img/выпечка/картошка.jpg' },
        { id: 'b10', name: 'Хлебцы', price: 90, img: 'img/выпечка/хлебцы.jpg' },
        { id: 'b11', name: 'Торт "Наполеон"', price: 550, img: 'img/выпечка/наполеон.jpg' },
        { id: 'b12', name: 'Пита', price: 60, img: 'img/выпечка/пита.jpg' }
    ],
    'drinks': [
        { id: 'dr1', name: 'Вода "Aqua" 1л', price: 50, img: 'img/напитки/аква.jpg' },
        { id: 'dr2', name: 'Добрый Кола 0,5 л', price: 110, img: 'img/напитки/кола.jpg' },
        { id: 'dr3', name: 'Добрый Кола Малина 0,5 л', price: 110, img: 'img/напитки/кола малина.jpg' },
        { id: 'dr4', name: 'Сок "Яблоко" 1л', price: 140, img: 'img/напитки/сок яблоко.jpg' },
        { id: 'dr5', name: 'Сок "Апельсин" 1л', price: 140, img: 'img/напитки/сок апельсин.jpg' },
        { id: 'dr6', name: 'Сок "Вишня" 1л', price: 160, img: 'img/напитки/сок вишня.jpg' },
        { id: 'dr7', name: 'Кофе "Jacobs" 100г', price: 350, img: 'img/напитки/кофе.jpg' },
        { id: 'dr8', name: 'Чай "Greenfield" 25п', price: 150, img: 'img/напитки/чай.jpg' },
        { id: 'dr9', name: 'Pepsi 1л', price: 110, img: 'img/напитки/пепси.jpg' },
        { id: 'dr10', name: 'Лимонад "Груша"', price: 40, img: 'img/напитки/лимонад.jpg' },
        { id: 'dr11', name: 'Морс "Клюква" 1л', price: 130, img: 'img/напитки/морс.jpg' },
        { id: 'dr12', name: 'Вода "Боржоми" 0.5л', price: 100, img: 'img/напитки/вода.jpg' },
        { id: 'dr13', name: 'Квас "Очаковский" 1л', price: 115, img: 'img/напитки/квас.jpg' },
        { id: 'dr14', name: '"Sprite" 1л', price: 100, img: 'img/напитки/спрайт.jpg' },
        { id: 'dr15', name: 'Холодный чай Lipton Зеленый чай 0.5 л', price: 80, img: 'img/напитки/липтон зеленый.jpg' },
        { id: 'dr16', name: 'Холодный Чай Lipton Лимон 0.5 л', price: 80, img: 'img/напитки/липтон лимон.jpg' }
    ],
    'fish': [
        { id: 'fi1', name: 'Лосось, "Сёмга" филе, 300г', price: 1200, img: 'img/рыба/лосось.jpg' },
        { id: 'fi2', name: 'Креветки "Корол." 1кг', price: 800, img: 'img/рыба/креветка.jpg' },
        { id: 'fi3', name: 'Сибас', price: 600, img: 'img/рыба/сибас.jpg' },
        { id: 'fi4', name: 'Дорадо', price: 620, img: 'img/рыба/дорада.jpg' },
        { id: 'fi5', name: 'Форель, стейк', price: 900, img: 'img/рыба/форель.jpg' },
        { id: 'fi6', name: 'Треска, филе', price: 450, img: 'img/рыба/треска.jpg' },
        { id: 'fi7', name: 'Икра красная 100г', price: 700, img: 'img/рыба/икра.jpg' },
        { id: 'fi8', name: 'Сельдь "Матиас"', price: 180, img: 'img/рыба/матиас.jpg' },
        { id: 'fi9', name: 'Мидии', price: 350, img: 'img/рыба/мидии.jpg' },
        { id: 'fi10', name: 'Кальмары, тушка', price: 300, img: 'img/рыба/кальмар.jpg' },
        { id: 'fi11', name: 'Скумбрия х/к', price: 280, img: 'img/рыба/скумбрия.jpg' },
        { id: 'fi12', name: 'Морской коктейль', price: 420, img: 'img/рыба/морской.jpg' }
    ],
    'grocery': [
        { id: 'g1', name: 'Гречка 1кг', price: 110, img: 'img/бакалея/гречка.jpg' },
        { id: 'g2', name: 'Рис "Басмати" 1кг', price: 200, img: 'img/бакалея/рис.jpg' },
        { id: 'g3', name: 'Макароны "Barilla"', price: 150, img: 'img/бакалея/макароны.jpg' },
        { id: 'g4', name: 'Масло "Олейна" 1л', price: 140, img: 'img/бакалея/масло.jpg' },
        { id: 'g5', name: 'Масло "Оливковое"', price: 500, img: 'img/бакалея/оливковое.jpg' },
        { id: 'g6', name: 'Мука "Макфа" 2кг', price: 130, img: 'img/бакалея/мука.jpg' },
        { id: 'g7', name: 'Сахар 1кг', price: 80, img: 'img/бакалея/сахар.jpg' },
        { id: 'g8', name: 'Соль 1кг', price: 30, img: 'img/бакалея/соль.jpg' },
        { id: 'g9', name: 'Горошек "Bonduelle"', price: 100, img: 'img/бакалея/горох.jpg' },
        { id: 'g10', name: 'Кукуруза "Bonduelle"', price: 100, img: 'img/бакалея/кукуруза.jpg' },
        { id: 'g11', name: 'Овсянка "Геркулес"', price: 85, img: 'img/бакалея/овсянка.jpg' },
        { id: 'g12', name: 'Чечевица', price: 130, img: 'img/бакалея/чечевица.jpg' }
    ],
    'frozen': [
        { id: 'fr1', name: 'Пельмени "Сибирские"', price: 450, img: 'img/заморозка/пельмени.jpg' },
        { id: 'fr2', name: 'Вареники "Вишня"', price: 300, img: 'img/заморозка/вареники вишня.jpg' },
        { id: 'fr3', name: 'Пицца "Маргарита"', price: 300, img: 'img/заморозка/маргарита.jpg' },
        { id: 'fr4', name: 'Котлеты "Мираторг"', price: 280, img: 'img/заморозка/котлеты.jpg' },
        { id: 'fr5', name: 'Наггетсы', price: 250, img: 'img/заморозка/наггетсы.jpg' },
        { id: 'fr6', name: 'Мороженое "Пломбир"', price: 100, img: 'img/заморозка/пломбир.jpg' },
        { id: 'fr7', name: 'Брокколи зам.', price: 150, img: 'img/заморозка/брокколи.jpg' },
        { id: 'fr8', name: 'Смесь "Мексиканская"', price: 180, img: 'img/заморозка/смесь.jpg' },
        { id: 'fr9', name: 'Крабовые палочки', price: 120, img: 'img/заморозка/крабовые.jpg' },
        { id: 'fr10', name: 'Тесто слоеное', price: 140, img: 'img/заморозка/тесто.jpg' },
        { id: 'fr11', name: 'Мороженое (Эскимо)', price: 80, img: 'img/заморозка/эскимо.jpg' },
        { id: 'fr12', name: 'Стрипсы куриные', price: 290, img: 'img/заморозка/стрипсы.jpg' }
    ],
    'sweets': [
        { id: 's1', name: 'Дубайский шоколад', price: 1400, img: 'img/конфеты/дуб шоколад.jpg' },
        { id: 's2', name: 'Чипсы "Lays"', price: 130, img: 'img/конфеты/чипсы.jpg' },
        { id: 's3', name: 'Конфеты "Rafaello"', price: 350, img: 'img/конфеты/раф.jpg' },
        { id: 's4', name: 'Печенье "Oreo"', price: 110, img: 'img/конфеты/орео.jpg' },
        { id: 's5', name: 'Мармелад "Haribo"', price: 120, img: 'img/конфеты/харибо.jpg' },
        { id: 's6', name: 'Батончик "Snickers"', price: 70, img: 'img/конфеты/сникерс.jpg' },
        { id: 's7', name: 'Зефир', price: 150, img: 'img/конфеты/зефир.jpg' },
        { id: 's8', name: 'Пастила', price: 140, img: 'img/конфеты/пастила.jpg' },
        { id: 's9', name: 'Орехи "Миндаль"', price: 300, img: 'img/конфеты/миндаль.jpg' },
        { id: 's10', name: 'Сухарики "Кириешки"', price: 50, img: 'img/конфеты/кириешки.jpg' },
        { id: 's11', name: 'Шоколад "Milka"', price: 110, img: 'img/конфеты/милка.jpg' },
        { id: 's12', name: 'Батончик "Bounty"', price: 70, img: 'img/конфеты/баунти.jpg' }
    ],
    'household': [
        { id: 'h1', name: 'Мыло "Dove"', price: 70, img: 'img/хозтовары/мыло.jpg' },
        { id: 'h2', name: 'Шампунь "Head&Sh"', price: 350, img: 'img/хозтовары/шампунь.jpg' },
        { id: 'h3', name: 'Зубная паста "Colgate"', price: 150, img: 'img/хозтовары/паста.jpg' },
        { id: 'h4', name: 'Туалетная бумага', price: 200, img: 'img/хозтовары/бумага.jpg' },
        { id: 'h5', name: 'Губки для посуды', price: 90, img: 'img/хозтовары/губки.jpg' },
        { id: 'h6', name: 'Средство "Fairy"', price: 180, img: 'img/хозтовары/средство.jpg' },
        { id: 'h7', name: 'Порошок "Tide" 1кг', price: 300, img: 'img/хозтовары/порошок.jpg' },
        { id: 'h8', name: 'Пакеты для мусора', price: 120, img: 'img/хозтовары/пакеты.jpg' },
        { id: 'h9', name: 'Салфетки влажные', price: 100, img: 'img/хозтовары/влажные.jpg' },
        { id: 'h10', name: 'Освежитель воздуха', price: 220, img: 'img/хозтовары/освежитель.jpg' },
        { id: 'h11', name: 'Бумажные полотенца', price: 130, img: 'img/хозтовары/полотенца.jpg' },
        { id: 'h12', name: 'Лампочка LED', price: 150, img: 'img/хозтовары/лампочка.jpg' }
    ],
    'pets': [
        { id: 'pe1', name: 'Корм "Whiskas" (кош)', price: 200, img: 'img/живот/вискас.jpg' },
        { id: 'pe2', name: 'Корм "Pedigree" (соб)', price: 250, img: 'img/живот/педигри.jpg' },
        { id: 'pe3', name: 'Наполнитель 5л', price: 400, img: 'img/живот/наполнитель.jpg' },
        { id: 'pe4', name: 'Лакомство (кош)', price: 150, img: 'img/живот/лакомство кот.jpg' },
        { id: 'pe5', name: 'Лакомство (соб)', price: 180, img: 'img/живот/лакомство собак.jpg' },
        { id: 'pe6', name: 'Корм "Purina One" 1кг', price: 600, img: 'img/живот/пурино ван.jpg' },
        { id: 'pe7', name: 'Корм для рыб', price: 130, img: 'img/живот/корм рыб.jpg' },
        { id: 'pe8', name: 'Опилки для грызунов', price: 200, img: 'img/живот/опилки.jpg' },
        { id: 'pe9', name: 'Игрушка "Мышка"', price: 100, img: 'img/живот/мышка.jpg' },
        { id: 'pe10', name: 'Шампунь (соб)', price: 350, img: 'img/живот/шампунь соб.jpg' },
        { id: 'pe11', name: 'Корм "Felix" (кош)', price: 40, img: 'img/живот/феликс.jpg' },
        { id: 'pe12', name: 'Когтеточка', price: 550, img: 'img/живот/когтеточка.jpg' }
    ],
    'baby': [
        { id: 'ba1', name: 'Подгузники "Pampers"', price: 1500, img: 'img/детские/подгузники.jpg' },
        { id: 'ba2', name: 'Пюре "Яблоко"', price: 60, img: 'img/детские/пюре ябл.jpg' },
        { id: 'ba3', name: 'Пюре "Брокколи"', price: 70, img: 'img/детские/пюре брок.jpg' },
        { id: 'ba4', name: 'Пюре "Мясо"', price: 110, img: 'img/детские/пюре мясо.jpg' },
        { id: 'ba5', name: 'Смесь "Nestogen" 1', price: 700, img: 'img/детские/смесь.jpg' },
        { id: 'ba6', name: 'Каша "Гречневая"', price: 180, img: 'img/детские/греч каша.jpg' },
        { id: 'ba7', name: 'Сок "Малышам"', price: 50, img: 'img/детские/сок ябл.jpg' },
        { id: 'ba8', name: 'Салфетки влажные дет.', price: 150, img: 'img/детские/влажные.jpg' },
        { id: 'ba9', 'name': 'Крем под подгузник', price: 250, img: 'img/детские/крем.jpg' },
        { id: 'ba10', name: 'Присыпка', price: 130, img: 'img/детские/присыпка.jpg' },
        { id: 'ba11', name: 'Подгузники "Huggies"', price: 1450, img: 'img/детские/хагис.jpg' },
        { id: 'ba12', name: 'Бутылочка', price: 350, img: 'img/детские/бутылочка.jpg' }
    ],
    'coffee_tea': [
        { id: 'ct1', name: 'Кофе "Lavazza" 250г', price: 450, img: 'img/кофечай/лаваза.jpg' },
        { id: 'ct2', name: 'Чай "Lipton" 100п', price: 300, img: 'img/кофечай/липтон.jpg' },
        { id: 'ct3', name: 'Кофе "Jacobs" 200г', price: 400, img: 'img/кофечай/джейкобс.jpg' },
        { id: 'ct4', name: 'Чай "Greenfield" 100п', price: 320, img: 'img/кофечай/гринфилд.jpg' },
        { id: 'ct5', name: 'Кофе "Nescafe" 100г', price: 310, img: 'img/кофечай/нескафе.jpg' },
        { id: 'ct6', name: 'Чай "Ahmad" 100п', price: 290, img: 'img/кофечай/ахмад.jpg' },
        { id: 'ct7', name: 'Кофе (зерно) 1кг', price: 1200, img: 'img/кофечай/арабика.jpg' },
        { id: 'ct8', name: 'Чай (листовой)', price: 200, img: 'img/кофечай/тес.jpg' },
        { id: 'ct9', name: 'Какао "Nesquik"', price: 250, img: 'img/кофечай/несквик.jpg' },
        { id: 'ct10', name: 'Цикорий', price: 150, img: 'img/кофечай/цикорий.jpg' },
        { id: 'ct11', name: 'Кофе (капсулы)', price: 500, img: 'img/кофечай/гимока.jpg' },
        { id: 'ct12', name: 'Чай "Tess" 25п', price: 140, img: 'img/кофечай/тесс.jpg' }
    ],
    'canned_goods': [
        { id: 'cg1', name: 'Тушенка говяжья', price: 250, img: 'img/консервы/тушенка.jpg' },
        { id: 'cg2', name: 'Огурцы маринованные', price: 180, img: 'img/консервы/огурцы.jpg' },
        { id: 'cg3', name: 'Помидоры маринованные', price: 170, img: 'img/консервы/помидоры.jpg' },
        { id: 'cg4', name: 'Горошек "Bonduelle"', price: 100, img: 'img/консервы/горох.jpg' },
        { id: 'cg5', name: 'Кукуруза "Bonduelle"', price: 100, img: 'img/консервы/бандюэль.jpg' },
        { id: 'cg6', name: 'Фасоль красная', price: 90, img: 'img/консервы/фасоль.jpg' },
        { id: 'cg7', name: 'Шпроты в масле', price: 140, img: 'img/консервы/шпроты.jpg' },
        { id: 'cg8', name: 'Сайра (конс.)', price: 160, img: 'img/консервы/сайра.jpg' },
        { id: 'cg9', name: 'Тунец (конс.)', price: 200, img: 'img/консервы/тунец.jpg' },
        { id: 'cg10', name: 'Оливки', price: 130, img: 'img/консервы/оливки.jpg' },
        { id: 'cg11', name: 'Маслины', price: 130, img: 'img/консервы/маслины.jpg' },
        { id: 'cg12', name: 'Паштет печеночный', price: 80, img: 'img/консервы/паштет.jpg' }
    ]
};
// Русские названия (без изменений, т.к. новые категории уже были)
const categoryNames = {
    'fruits': 'Фрукты',
    'vegetables': 'Овощи',
    'dairy': 'Молочные продукты',
    'meat': 'Мясо и Птица',
    'bakery': 'Хлеб и выпечка',
    'drinks': 'Напитки',
    'fish': 'Рыба и морепродукты',
    'grocery': 'Бакалея',
    'frozen': 'Заморозка',
    'sweets': 'Сладости и снеки',
    'household': 'Хозтовары',
    'pets': 'Для животных',
    'baby': 'Детские товары',
    'coffee_tea': 'Кофе и Чай',
    'canned_goods': 'Консервы'
};

// --- 2. УПРАВЛЕНИЕ КОРЗИНОЙ (Без изменений) ---

let cart = JSON.parse(localStorage.getItem('muratVamRadCart')) || {};
function saveCart() {
    localStorage.setItem('muratVamRadCart', JSON.stringify(cart));
    updateCartCount();
}

function addToCart(productId) {
    cart[productId] = (cart[productId] || 0) + 1;
    saveCart();
}

function removeFromCart(productId) {
    if (cart[productId] > 0) {
        cart[productId]--;
        if (cart[productId] === 0) {
            delete cart[productId];
        }
    }
    saveCart();
}

function getCartTotalItems() {
    return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
}

function updateCartCount() {
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.innerText = getCartTotalItems();
    }
}

function findProductById(productId) {
    for (const category in allProducts) {
        const product = allProducts[category].find(p => p.id === productId);
        if (product) {
            return product;
        }
    }
    return null;
}

// --- 3. ЛОГИКА СТРАНИЦ (Без изменений) ---

document.addEventListener('DOMContentLoaded', () => {
    
    updateCartCount();

    const catalogSection = document.getElementById('catalog-section');
    const productGrid = document.querySelector('.product-grid');
    const cartContainer = document.getElementById('cart-items-container');

    if (catalogSection) {
        setupSearch();
    }
    
    if (productGrid && !catalogSection) {
        loadCatalogPage(productGrid);
    }
    
    if (cartContainer) {
        loadCartPage();

 
        cartContainer.addEventListener('click', (event) => {
            const target = event.target;
            const cartItem = target.closest('.cart-item');
            if (!cartItem) return;

            const productId = cartItem.dataset.id;

            if (target.classList.contains('plus-btn')) {
                addToCart(productId);
                loadCartPage(); 
            }

            if (target.classList.contains('minus-btn')) {
                removeFromCart(productId);
                loadCartPage(); 
            }
        });
        
        const clearCartBtn = document.getElementById('clear-cart-btn');
        clearCartBtn.addEventListener('click', () => {
            if (confirm('Вы уверены, что хотите очистить корзину?')) {
                cart = {}; 
                saveCart();
                loadCartPage(); 
            }
        });
    }
});

// --- 3.1. Логика страницы каталога (catalog.html) (Без изменений) ---

function loadCatalogPage(grid) {
    const title = document.getElementById('category-title');
    const params = new URLSearchParams(window.location.search);
    const categoryId = params.get('category');

    if (!categoryId || !allProducts[categoryId]) {
        title.innerText = "Категория не найдена";
        return;
    }

    title.innerText = categoryNames[categoryId];
    const products = allProducts[categoryId];
    
    renderProducts(products, grid); 
}

// --- 3.2. Логика страницы корзины (cart.html) (ИЗМЕНЕНО) ---

function loadCartPage() {
    const container = document.getElementById('cart-items-container');
    const totalElement = document.getElementById('total-price');
    container.innerHTML = '';
    
    let totalPrice = 0;
    const productIds = Object.keys(cart);
    if (productIds.length === 0) {
        container.innerHTML = '<p>Ваша корзина пуста. <a href="index.html">Перейти в каталог</a></p>';
        totalElement.innerText = '0 ₽';
        return;
    }

    productIds.forEach(productId => {
        const product = findProductById(productId);
        if (!product) return;

        const quantity = cart[productId];
        const subtotal = product.price * quantity;
        totalPrice += subtotal;

        const item = document.createElement('div');
        item.className = 'cart-item';
        item.dataset.id = productId;
        
        item.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <div class="cart-item-info">
                <h4>${product.name}</h4>
                <p>${product.price} ₽</p>
            </div>
            <div class="quantity-control">
                <button class="quantity-btn minus-btn">-</button>
                <span class="quantity">${quantity}</span>
                <button class="quantity-btn plus-btn">+</button>
            </div>
            <p class="cart-item-subtotal">${subtotal} ₽</p>
        `;
       
        container.appendChild(item);
    });

    totalElement.innerText = `${totalPrice} ₽`;
}


// --- 3.3. Логика поиска (для index.html) (Без изменений) ---

function setupSearch() {
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('search-input');
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            handleSearch();
        }
    });
}

function handleSearch() {
    const searchInput = document.getElementById('search-input');
    const query = searchInput.value.toLowerCase().trim();
    
    const catalogSection = document.getElementById('catalog-section');
    const searchResults = document.getElementById('search-results');
    const searchResultsGrid = document.getElementById('search-results-grid');
    const searchTitle = document.getElementById('search-title');
    
    if (!query) {
        catalogSection.style.display = 'block';
        searchResults.style.display = 'none';
        return;
    }

    let results = [];
    for (const category in allProducts) {
        allProducts[category].forEach(product => {
            if (product.name.toLowerCase().includes(query)) {
                results.push(product);
            }
        });
    }

    catalogSection.style.display = 'none';
    searchResults.style.display = 'block';
    
    if (results.length === 0) {
        searchTitle.innerText = `По запросу "${query}" ничего не найдено`;
        searchResultsGrid.innerHTML = '<p>Попробуйте изменить запрос или <a href="index.html">вернуться в каталог</a>.</p>';
    } else {
        searchTitle.innerText = `Найдено ${results.length} товаров по запросу "${query}"`;
        renderProducts(results, searchResultsGrid);
    }
}

// --- 3.4. Общая функция для отрисовки товаров (Без изменений) ---

function renderProducts(products, gridElement) {
    gridElement.innerHTML = '';
    if (products.length === 0) {
        gridElement.innerHTML = '<p>В этом каталоге пока нет товаров.</p>';
        return;
    }

    products.forEach(product => {
        const quantityInCart = cart[product.id] || 0;
        const card = document.createElement('div');
        card.className = 'product-card';
        card.dataset.id = product.id;

        card.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <h4>${product.name}</h4>
            <p class="price">${product.price} ₽</p>
            <div class="quantity-control">
                <button class="quantity-btn minus-btn">-</button>
                <span class="quantity">${quantityInCart}</span>
                <button class="quantity-btn plus-btn">+</button>
            </div>
        `;
        gridElement.appendChild(card);
    });

    // Этот обработчик теперь должен быть уникальным для каждого gridElement
    // Удаляем старый, если он был, чтобы избежать дублирования
    const newGridElement = gridElement.cloneNode(true);
    gridElement.parentNode.replaceChild(newGridElement, gridElement);

    newGridElement.addEventListener('click', (event) => {
        const target = event.target;
        const productCard = target.closest('.product-card');
        if (!productCard) return;

        const productId = productCard.dataset.id;
        const quantitySpan = productCard.querySelector('.quantity');

        if (target.classList.contains('plus-btn')) {
            addToCart(productId);
            quantitySpan.innerText = cart[productId];
        }

        if (target.classList.contains('minus-btn')) {
            removeFromCart(productId);
            quantitySpan.innerText = cart[productId] || 0;
        }
    });
}