// SkyBite — demo data (mock, no backend)

const CATEGORIES = [
  { id: 'all', name: 'Все' },
  { id: 'pizza', name: 'Пицца' },
  { id: 'burgers', name: 'Бургеры' },
  { id: 'sushi', name: 'Суши' },
  { id: 'healthy', name: 'Здоровое' },
  { id: 'asian', name: 'Азиатская' },
  { id: 'bakery', name: 'Выпечка' }
];

const RESTAURANTS = [
  {
    id: 'teremok',
    name: 'Теремок',
    category: 'bakery',
    rating: 4.8,
    time: '15-20 мин',
    tag: 'Русская кухня',
    image: 'images/partners/rest-teremok-cover.jpg',
    menu: [
      { group: 'Блины', items: [
        { id: 't1', name: 'Блин с ветчиной и сыром', desc: 'Классический блин с начинкой', price: 220, time: '10 мин', img: 'images/dishes/dish-blin-vetchina.jpg' },
        { id: 't2', name: 'Блин с творогом', desc: 'Нежная творожная начинка', price: 190, time: '10 мин', img: 'images/dishes/dish-blin-tvorog.jpg' }
      ]},
      { group: 'Каши', items: [
        { id: 't3', name: 'Гречневая каша с грибами', desc: 'Сытная гречка с лесными грибами', price: 260, time: '12 мин', img: 'images/dishes/dish-grechka-griby.jpg' }
      ]}
    ]
  },
  {
    id: 'blackstar',
    name: 'Black Star Burger',
    category: 'burgers',
    rating: 4.7,
    time: '20-25 мин',
    tag: 'Бургеры без перчаток',
    image: 'images/partners/rest-blackstar-cover.jpg',
    menu: [
      { group: 'Бургеры', items: [
        { id: 'b1', name: 'BS Classic', desc: 'Говяжья котлета, чеддер, соус BS', price: 490, time: '20 мин', img: 'images/dishes/dish-bs-classic.jpg' },
        { id: 'b2', name: 'Double Cheese', desc: 'Двойная котлета, двойной сыр', price: 620, time: '22 мин', img: 'images/dishes/dish-double-cheese.jpg' }
      ]},
      { group: 'Гарниры', items: [
        { id: 'b3', name: 'Картофель фри', desc: 'Хрустящий картофель с соусом', price: 190, time: '10 мин', img: 'images/dishes/dish-fries.jpg' }
      ]}
    ]
  },
  {
    id: 'ozonfresh',
    name: 'Ozon fresh',
    category: 'healthy',
    rating: 4.6,
    time: '15-20 мин',
    tag: 'Продукты и готовая еда',
    image: 'images/partners/rest-ozonfresh-cover.jpg',
    menu: [
      { group: 'Салаты', items: [
        { id: 'o1', name: 'Салат с киноа и авокадо', desc: 'Киноа, авокадо, черри, лимонная заправка', price: 340, time: '10 мин', img: 'images/dishes/dish-salat-kinoa.jpg' }
      ]},
      { group: 'Напитки', items: [
        { id: 'o2', name: 'Смузи манго-банан', desc: 'Свежевыжатый смузи', price: 250, time: '8 мин', img: 'images/dishes/dish-smoothie-mango.jpg' }
      ]}
    ]
  },
  {
    id: 'tanuki',
    name: 'Тануки',
    category: 'sushi',
    rating: 4.9,
    time: '20-30 мин',
    tag: 'Японская кухня',
    image: 'images/partners/rest-tanuki-cover.jpg',
    menu: [
      { group: 'Роллы', items: [
        { id: 'ta1', name: 'Ролл Филадельфия', desc: 'Лосось, сливочный сыр, огурец', price: 420, time: '18 мин', img: 'images/dishes/dish-roll-philadelphia.jpg' },
        { id: 'ta2', name: 'Ролл Калифорния', desc: 'Краб, авокадо, икра тобико', price: 380, time: '18 мин', img: 'images/dishes/dish-roll-california.jpg' }
      ]},
      { group: 'Супы', items: [
        { id: 'ta3', name: 'Рамен с курицей', desc: 'Наваристый бульон, курица, яйцо, лапша', price: 490, time: '25 мин', img: 'images/dishes/dish-ramen-chicken.jpg' }
      ]}
    ]
  },
  {
    id: 'vkusvill',
    name: 'Вкусвилл',
    category: 'healthy',
    rating: 4.5,
    time: '15-20 мин',
    tag: 'Фермерские продукты',
    image: 'images/partners/rest-vkusvill-cover.jpg',
    menu: [
      { group: 'Готовая еда', items: [
        { id: 'v1', name: 'Паста Карбонара', desc: 'Спагетти, бекон, сливочный соус, пармезан', price: 450, time: '30 мин', img: 'images/dishes/dish-pasta-carbonara.jpg' },
        { id: 'v2', name: 'Боул с курицей и овощами', desc: 'Куриное филе гриль, рис, овощи', price: 380, time: '15 мин', img: 'images/dishes/dish-bowl-chicken.jpg' }
      ]}
    ]
  },
  {
    id: 'pims',
    name: 'PIMS',
    category: 'pizza',
    rating: 4.7,
    time: '25-30 мин',
    tag: 'Пицца и паста',
    image: 'images/partners/rest-pims-cover.jpg',
    menu: [
      { group: 'Пицца', items: [
        { id: 'p1', name: 'Маргарита', desc: 'Томатный соус, моцарелла, базилик', price: 480, time: '25 мин', img: 'images/dishes/dish-pizza-margherita.jpg' },
        { id: 'p2', name: 'Пепперони', desc: 'Острая пепперони, моцарелла', price: 540, time: '25 мин', img: 'images/dishes/dish-pizza-pepperoni.jpg' }
      ]}
    ]
  }
];
