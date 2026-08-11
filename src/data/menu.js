// Menu mirrors the live online-ordering prices (their POS at fromtherestaurant.com),
// verified from the raw ordering page so the website matches what customers pay online.
// NOTE: these are online-ordering prices (higher than the in-store board).

export const menu = [
  {
    id: 'entrees',
    title: 'Hibachi Entrées',
    note: 'Served with white rice, mixed vegetables & your choice of signature sauce.',
    items: [
      { name: 'Veggie', price: 16.65, photo: '/photos/veggie-hibachi.webp', tag: 'veggie' },
      { name: 'Chicken', price: 18.75, photo: '/photos/chicken-hibachi.webp', tag: 'favorite' },
      { name: 'Steak', price: 19.80, photo: '/photos/steak-hibachi.webp', tag: 'favorite' },
      { name: 'Shrimp', price: 20.85, photo: '/photos/shrimp-hibachi.webp' },
      { name: 'Salmon', price: 20.85, photo: '/photos/salmon-hibachi.webp' },
      { name: 'Scallops', price: 20.85, photo: '/photos/mixed-hibachi.webp' },
      { name: 'Double Entrée', price: 22.95, desc: 'Combine any two meats', photo: '/photos/combo-hibachi.webp' },
      { name: 'Double Seafood', price: 26.10, desc: 'Any two seafood' },
      { name: 'Trio', price: 27.15, desc: 'Chicken, steak & shrimp' },
      { name: 'Seafood Trio', price: 28.20, desc: 'Salmon, scallops & shrimp' },
    ],
  },
  {
    id: 'curries',
    title: 'Rice Curries',
    note: 'Hibachi curry served over rice.',
    items: [
      { name: 'Chicken Curry', price: 18.75 },
      { name: 'Steak Curry', price: 19.80 },
      { name: 'Shrimp Curry', price: 20.85 },
      { name: 'Scallop Curry', price: 20.85 },
      { name: 'Salmon Curry', price: 20.85 },
    ],
  },
  {
    id: 'combos',
    title: 'Wing Combos',
    note: 'Served with fries.',
    items: [
      { name: '6 Wings & Fries', price: 21.90 },
      { name: '12 Wings & Fries', price: 29.25 },
    ],
  },
  {
    id: 'appetizers',
    title: 'Appetizers',
    items: [
      { name: 'Egg Roll', price: 5.10, desc: 'Veggie, chicken or pork' },
      { name: 'Crab Rangoon', price: 9.30 },
      { name: 'Potstickers', price: 10.35 },
      { name: 'Fried Shrimp Tempura', price: 11.40 },
    ],
  },
  {
    id: 'sides',
    title: 'Sides',
    note: 'Add to any order.',
    items: [
      { name: 'White Rice', price: 7.73 },
      { name: 'Fried Rice', price: 8.78 },
      { name: 'Veggies', price: 8.25 },
      { name: 'Noodles', price: 9.30 },
      { name: 'Chicken', price: 10.35 },
      { name: 'Steak', price: 10.35 },
      { name: 'Seafood', price: 11.40 },
    ],
  },
  {
    id: 'kids',
    title: 'Kids Menu',
    note: 'Snack-size portions.',
    items: [
      { name: 'Veggie Snack', price: 12.98 },
      { name: 'Chicken Snack', price: 14.55 },
      { name: 'Steak Snack', price: 15.60 },
      { name: 'Shrimp Snack', price: 16.65 },
      { name: 'Salmon Snack', price: 16.65 },
      { name: 'Scallop Snack', price: 16.65 },
    ],
  },
  {
    id: 'sauces',
    title: 'Signature Sauces',
    note: 'The famous homemade YumYum is a must.',
    items: [
      { name: 'YumYum', price: 3.79 },
      { name: 'Ginger', price: 3.79 },
      { name: 'Sriracha', price: 3.79 },
      { name: 'Teriyaki', price: 3.79 },
      { name: 'Soy', price: 3.79 },
      { name: 'BBQ', price: 3.79 },
      { name: 'Ketchup', price: 3.79 },
    ],
  },
  {
    id: 'beverages',
    title: 'Beverages',
    items: [
      { name: 'Bottled Water', price: 5.10 },
      { name: 'Soft Drink (15.9 oz)', price: 5.89 },
      { name: 'Fountain Drink (20 oz)', price: 6.15 },
      { name: '2-Liter', price: 7.20 },
    ],
  },
  {
    id: 'desserts',
    title: 'Desserts',
    items: [
      { name: 'Chocolate-Filled Churros', price: 8.25 },
      { name: 'Gourmet Chocolate Chip Cookie', price: 6.15 },
      { name: 'Gourmet Coffee Cake', price: 6.15 },
      { name: 'Gourmet Chocolate Brownie', price: 6.15 },
      { name: 'Black & White Supreme Cake', price: 6.15 },
      { name: 'Gourmet Corn Bread', price: 34.50 },
    ],
  },
]

// "Our Favorites" featured on the homepage (online-ordering prices)
export const favorites = [
  {
    name: 'Hibachi Steak',
    price: 19.80,
    photo: '/photos/steak-hibachi.webp',
    blurb: 'Tender steak seared over the flame on a bed of rice with grilled veggies.',
  },
  {
    name: 'Hibachi Chicken',
    price: 18.75,
    photo: '/photos/chicken-hibachi.webp',
    blurb: 'Juicy, char-grilled chicken with our signature seasoning.',
  },
  {
    name: 'Hibachi Shrimp',
    price: 20.85,
    photo: '/photos/shrimp-hibachi.webp',
    blurb: 'Plump shrimp grilled to order with onions and fresh vegetables.',
  },
  {
    name: 'Hibachi Salmon',
    price: 20.85,
    photo: '/photos/salmon-hibachi.webp',
    blurb: 'Flaky salmon glazed and grilled, served with rice and veggies.',
  },
]
