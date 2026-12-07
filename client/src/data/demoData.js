import { FOODS, foodImageUrl } from "./foods.js";

const CATEGORY_COPY = {
  Momos: "Steamed, crispy and packed with flavor.",
  Pizza: "Cheesy favorites with a desi twist.",
  Burger: "Big bites, bold fillings and fresh buns.",
  "French Fries": "Golden, crispy sides with a little spice.",
  Chowmein: "Wok-tossed noodles made fresh to order.",
  "Spring Rolls": "Crispy rolls with savory fillings.",
  Sandwich: "Toasted and layered with tasty fillings.",
  "Cold Drinks": "Something cool to go with your meal.",
  "Potato Specials": "Street-style potato, sweet, spicy and crisp.",
  Juices: "Refreshing drinks with a fresh twist.",
  "Garlic Bread": "Warm, herby and baked until golden.",
  Pasta: "Comforting pasta in rich, flavorful sauces.",
  "Chinese Specials": "Wok-fired street-food favorites.",
  "South Indian": "Crispy dosas and comforting South Indian classics.",
  Snacks: "Quick, crunchy bites for every craving.",
};

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export const DEMO_FOODS = [
  ...FOODS,
  {
    id: 34,
    name: "Masala dosa",
    category: "South Indian",
    description: "Crisp rice crepe filled with spiced potato and served with chutney",
    price: 159,
    rating: "4.8",
    time: "22 min",
    tag: "South Indian favorite",
    image: "https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg",
  },
  {
    id: 35,
    name: "Idli sambar",
    category: "South Indian",
    description: "Soft steamed idlis with warm, gently spiced sambar",
    price: 119,
    rating: "4.7",
    time: "18 min",
    tag: "Comfort food",
    image: "https://images.pexels.com/photos/4331489/pexels-photo-4331489.jpeg",
  },
  {
    id: 36,
    name: "Samosa chaat",
    category: "Snacks",
    description: "Crispy samosa topped with chutneys, yogurt and crunchy sev",
    price: 99,
    rating: "4.8",
    time: "12 min",
    tag: "Street favorite",
    image: "https://images.pexels.com/photos/4958792/pexels-photo-4958792.jpeg",
  },
  {
    id: 37,
    name: "Paneer tikka roll",
    category: "Snacks",
    description: "Smoky paneer, crunchy onions and mint chutney wrapped fresh",
    price: 149,
    rating: "4.8",
    time: "16 min",
    tag: "Popular",
    image: "https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg",
  },
];

export function createDemoCategories(foods = DEMO_FOODS) {
  return [...new Set(foods.map((food) => food.category))].map((name) => {
    const sample = foods.find((food) => food.category === name);
    return {
      id: `category-${slugify(name)}`,
      name,
      description: CATEGORY_COPY[name] ?? `Discover our ${name.toLowerCase()} favorites.`,
      image: sample ? foodImageUrl(sample.image, 720) : "",
    };
  });
}

export const DEMO_CUSTOMERS = [
  { id: "customer-1", name: "Harshita Sharma", email: "harshita.demo@example.com", phone: "+91 98765 43210", orders: 8, joined: "2026-08-12" },
  { id: "customer-2", name: "Aarav Mehta", email: "aarav.demo@example.com", phone: "+91 98765 12345", orders: 5, joined: "2026-09-04" },
  { id: "customer-3", name: "Mira Kapoor", email: "mira.demo@example.com", phone: "+91 99887 66554", orders: 3, joined: "2026-10-19" },
  { id: "customer-4", name: "Kabir Verma", email: "kabir.demo@example.com", phone: "+91 91234 56780", orders: 2, joined: "2026-11-02" },
];

export const DEMO_ORDERS = [
  {
    id: "CK-1042",
    customerName: "Harshita Sharma",
    customerEmail: "harshita.demo@example.com",
    customerPhone: "+91 98765 43210",
    deliveryAddress: "24 Green Park, Meerut, Uttar Pradesh",
    items: [
      { productId: 1, name: "Steamed chicken momos", category: "Momos", price: 189, quantity: 1, image: FOODS[0].image },
      { productId: 7, name: "Peri peri masala fries", category: "French Fries", price: 99, quantity: 1, image: FOODS[6].image },
    ],
    subtotal: 288,
    deliveryFee: 39,
    total: 327,
    status: "out_for_delivery",
    payment: { method: "cash_on_delivery", status: "pending" },
    createdAt: new Date(Date.now() - 34 * 60 * 1000).toISOString(),
  },
  {
    id: "CK-1038",
    customerName: "Aarav Mehta",
    customerEmail: "aarav.demo@example.com",
    customerPhone: "+91 98765 12345",
    deliveryAddress: "7 Civil Lines, Meerut, Uttar Pradesh",
    items: [
      { productId: 3, name: "Paneer tikka pizza", category: "Pizza", price: 279, quantity: 1, image: FOODS[2].image },
      { productId: 15, name: "Mango kesar lassi", category: "Cold Drinks", price: 89, quantity: 2, image: FOODS[14].image },
    ],
    subtotal: 457,
    deliveryFee: 39,
    total: 496,
    status: "preparing",
    payment: { method: "manual", status: "pending" },
    createdAt: new Date(Date.now() - 18 * 60 * 1000).toISOString(),
  },
  {
    id: "CK-1031",
    customerName: "Mira Kapoor",
    customerEmail: "mira.demo@example.com",
    customerPhone: "+91 99887 66554",
    deliveryAddress: "18 Shastri Nagar, Meerut, Uttar Pradesh",
    items: [
      { productId: 5, name: "Aloo tikki street burger", category: "Burger", price: 129, quantity: 2, image: FOODS[4].image },
    ],
    subtotal: 258,
    deliveryFee: 39,
    total: 297,
    status: "delivered",
    payment: { method: "cash_on_delivery", status: "paid" },
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const DEMO_OFFERS = [
  { id: "offer-1", code: "CRAVE10", label: "10% off your first order", discount: 10, type: "percentage", active: true, expires: "2027-01-31" },
  { id: "offer-2", code: "PURPLE50", label: "₹50 off orders over ₹399", discount: 50, type: "flat", active: true, expires: "2027-02-15" },
];

export const DEMO_REVIEWS = [
  { id: "review-1", customer: "Ananya S.", food: "Tandoori paneer momos", rating: 5, date: "2026-12-03", message: "So flavorful and the mint dip was perfect!", visible: true },
  { id: "review-2", customer: "Rohan K.", food: "Veg hakka chowmein", rating: 4, date: "2026-12-01", message: "Great portion and arrived piping hot.", visible: true },
  { id: "review-3", customer: "Priya M.", food: "Masala corn cheese pizza", rating: 3, date: "2026-11-28", message: "Tasty, but a little less spicy than expected.", visible: false },
];

export const DEMO_ADMIN_PROFILE = {
  name: "Harshita Sharma",
  email: "admin@cravekart.demo",
  phone: "+91 98765 43210",
  role: "Store owner",
};
