const foods = [
  { id: 1, name: "Steamed chicken momos", category: "Momos", description: "Juicy chicken, ginger, house chilli chutney", price: 189, rating: "4.9", time: "18 min", tag: "Bestseller", image: "photo-1563245372-f21724e3856d" },
  { id: 2, name: "Tandoori paneer momos", category: "Momos", description: "Smoky paneer, tandoori masala, mint dip", price: 169, rating: "4.8", time: "18 min", tag: "Veg favorite", image: "https://images.pexels.com/photos/41076413/pexels-photo-41076413.jpeg" },
  { id: 3, name: "Paneer tikka pizza", category: "Pizza", description: "Tandoori paneer, capsicum, onion, molten cheese", price: 279, rating: "4.8", time: "25 min", tag: "Popular", image: "photo-1579751626657-72bc17010498" },
  { id: 4, name: "Masala corn cheese pizza", category: "Pizza", description: "Sweet corn, green chilli, cheese, oregano", price: 249, rating: "4.7", time: "25 min", tag: "", image: "photo-1628840042765-356cda07504e" },
  { id: 5, name: "Aloo tikki street burger", category: "Burger", description: "Crispy potato patty, spicy chutneys, crunchy onion", price: 129, rating: "4.8", time: "15 min", tag: "Bestseller", image: "photo-1568901346375-23c9450c58cd" },
  { id: 6, name: "Desi chicken zinger", category: "Burger", description: "Crispy chicken, pepper mayo, fresh lettuce", price: 199, rating: "4.9", time: "18 min", tag: "", image: "photo-1550547660-d9450f859349" },
  { id: 7, name: "Peri peri masala fries", category: "French Fries", description: "Golden fries tossed in our fiery house masala", price: 99, rating: "4.7", time: "12 min", tag: "A little heat", image: "photo-1573080496219-bb080dd4f877" },
  { id: 8, name: "Loaded cheesy fries", category: "French Fries", description: "Crispy fries, cheese sauce, spring onion", price: 149, rating: "4.8", time: "14 min", tag: "", image: "photo-1630384060421-cb20d0e0649d" },
  { id: 9, name: "Veg hakka chowmein", category: "Chowmein", description: "Wok-tossed noodles, crunchy vegetables, soy", price: 149, rating: "4.8", time: "18 min", tag: "Street favorite", image: "photo-1585032226651-759b368d7246" },
  { id: 10, name: "Chilli garlic chicken chowmein", category: "Chowmein", description: "Smoky wok noodles, chicken, bold garlic chilli", price: 189, rating: "4.9", time: "20 min", tag: "", image: "photo-1569718212165-3a8278d5f624" },
  { id: 11, name: "Crispy veg spring rolls", category: "Spring Rolls", description: "Cabbage, carrot, pepper, sweet chilli dip", price: 129, rating: "4.7", time: "15 min", tag: "Veg favorite", image: "https://images.pexels.com/photos/11041855/pexels-photo-11041855.jpeg" },
  { id: 12, name: "Spicy chicken spring rolls", category: "Spring Rolls", description: "Seasoned chicken, crunchy veg, chilli mayo", price: 169, rating: "4.8", time: "16 min", tag: "", image: "https://images.pexels.com/photos/14849252/pexels-photo-14849252.jpeg" },
  { id: 13, name: "Bombay masala sandwich", category: "Sandwich", description: "Potato masala, cucumber, chutney, toasted bread", price: 119, rating: "4.7", time: "12 min", tag: "", image: "https://images.pexels.com/photos/36268518/pexels-photo-36268518.jpeg" },
  { id: 14, name: "Grilled paneer tikka sandwich", category: "Sandwich", description: "Tandoori paneer, peppers, mint yoghurt", price: 169, rating: "4.8", time: "15 min", tag: "Popular", image: "https://images.pexels.com/photos/36268517/pexels-photo-36268517.jpeg" },
  { id: 15, name: "Mango kesar lassi", category: "Cold Drinks", description: "Chilled mango, creamy yoghurt, a pinch of kesar", price: 89, rating: "4.9", time: "5 min", tag: "Cool favorite", image: "photo-1570197788417-0e82375c9371" },
  { id: 16, name: "Nimbu masala soda", category: "Cold Drinks", description: "Fresh lime, fizz, kala namak, roasted jeera", price: 69, rating: "4.7", time: "5 min", tag: "Refreshing", image: "photo-1544145945-f90425340c7e" },
  { id: 17, name: "Kurkure momos", category: "Momos", description: "Crispy fried momos tossed in tangy chilli masala", price: 199, rating: "4.9", time: "20 min", tag: "Crunchy favorite", image: "https://images.pexels.com/photos/39328833/pexels-photo-39328833.jpeg" },
  { id: 18, name: "Paneer momos", category: "Momos", description: "Soft dumplings filled with spiced paneer and herbs", price: 159, rating: "4.7", time: "18 min", tag: "Veg favorite", image: "https://images.pexels.com/photos/28445589/pexels-photo-28445589.jpeg" },
  { id: 19, name: "Marinated momos", category: "Momos", description: "Juicy momos coated in our smoky tandoori marinade", price: 189, rating: "4.8", time: "20 min", tag: "Chef's pick", image: "https://images.pexels.com/photos/18803174/pexels-photo-18803174.jpeg" },
  { id: 20, name: "Fanta", category: "Cold Drinks", description: "Chilled orange soda, bright, bubbly and refreshing", price: 40, rating: "4.6", time: "5 min", tag: "Chilled", image: "https://images.pexels.com/photos/34993951/pexels-photo-34993951.jpeg" },
  { id: 21, name: "Thums Up", category: "Cold Drinks", description: "Bold, fizzy cola served ice cold", price: 40, rating: "4.7", time: "5 min", tag: "Chilled", image: "https://images.pexels.com/photos/27693022/pexels-photo-27693022.jpeg" },
  { id: 22, name: "Coca-Cola", category: "Cold Drinks", description: "Classic, crisp cola served chilled", price: 40, rating: "4.7", time: "5 min", tag: "Classic", image: "https://images.pexels.com/photos/35020136/pexels-photo-35020136.jpeg" },
  { id: 23, name: "Diet Coke", category: "Cold Drinks", description: "Light, refreshing cola with a crisp finish", price: 45, rating: "4.6", time: "5 min", tag: "Zero sugar", image: "photo-1492558830530-c134e4d828fc" },
  { id: 24, name: "Chilli potato", category: "Potato Specials", description: "Crispy potato bites tossed with chilli garlic sauce", price: 149, rating: "4.8", time: "18 min", tag: "Street favorite", image: "https://images.pexels.com/photos/11485199/pexels-photo-11485199.jpeg" },
  { id: 25, name: "Honey chilli potato", category: "Potato Specials", description: "Crisp potatoes glazed with honey, sesame and chilli", price: 169, rating: "4.9", time: "18 min", tag: "Sweet & spicy", image: "https://images.pexels.com/photos/28490824/pexels-photo-28490824.jpeg" },
  { id: 26, name: "Mint juice", category: "Juices", description: "Fresh mint, lime and a cool splash of sweetness", price: 79, rating: "4.7", time: "5 min", tag: "Freshly made", image: "https://images.pexels.com/photos/33116728/pexels-photo-33116728.jpeg" },
  { id: 27, name: "Garlic bread", category: "Garlic Bread", description: "Toasted bread brushed with garlic butter and herbs", price: 119, rating: "4.7", time: "15 min", tag: "Oven baked", image: "https://images.pexels.com/photos/37043987/pexels-photo-37043987.jpeg" },
  { id: 28, name: "Cheese garlic bread", category: "Garlic Bread", description: "Warm garlic bread loaded with gooey melted cheese", price: 159, rating: "4.9", time: "16 min", tag: "Cheesy favorite", image: "https://images.pexels.com/photos/9951852/pexels-photo-9951852.jpeg" },
  { id: 29, name: "Red sauce pasta", category: "Pasta", description: "Penne in tangy tomato sauce with herbs and parmesan", price: 199, rating: "4.8", time: "22 min", tag: "Italian favorite", image: "https://images.pexels.com/photos/39853057/pexels-photo-39853057.jpeg" },
  { id: 30, name: "White sauce pasta", category: "Pasta", description: "Creamy white sauce pasta with vegetables and herbs", price: 219, rating: "4.9", time: "22 min", tag: "Creamy favorite", image: "https://images.pexels.com/photos/5175578/pexels-photo-5175578.jpeg" },
  { id: 31, name: "Veg noodles", category: "Chinese Specials", description: "Wok-tossed noodles with crunchy vegetables and soy", price: 149, rating: "4.7", time: "18 min", tag: "Wok tossed", image: "https://images.pexels.com/photos/3926135/pexels-photo-3926135.jpeg" },
  { id: 32, name: "Schezwan noodles", category: "Chinese Specials", description: "Spicy noodles tossed in bold Schezwan chilli sauce", price: 169, rating: "4.9", time: "18 min", tag: "A little heat", image: "https://images.pexels.com/photos/38579055/pexels-photo-38579055.jpeg" },
  { id: 33, name: "Spring roll", category: "Chinese Specials", description: "Crispy golden vegetable rolls with sweet chilli dip", price: 129, rating: "4.7", time: "15 min", tag: "Crispy favorite", image: "https://images.pexels.com/photos/16976637/pexels-photo-16976637.jpeg" },
];

export const FOODS = foods;
export const CATEGORIES = [...new Set(foods.map((food) => food.category))];

export function foodImageUrl(image, width = 720) {
  if (/^https?:\/\//i.test(image)) {
    return image;
  }
  return `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&q=85`;
}

export function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
