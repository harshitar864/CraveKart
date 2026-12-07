
import { useState } from "react";
import "./App.css";

const foods = [
  { id: 1, name: "Kurkure Momos", category: "Momos", price: 120, image: "https://images.unsplash.com/photo-1694923450868-b432a8ee52aa?w=500" },
  { id: 2, name: "Paneer Momos", category: "Momos", price: 140, image: "https://images.unsplash.com/photo-1647999019630-dabe1a837693?w=500" },
  { id: 3, name: "Chilli Potato", category: "Snacks", price: 110, image: "https://images.unsplash.com/photo-1609530127564-bee93ebe1c9e?w=500" },
  { id: 4, name: "Honey Chilli Potato", category: "Snacks", price: 130, image: "https://images.unsplash.com/photo-1788621138354-a086d0162478?w=500" },
  { id: 5, name: "Red Sauce Pasta", category: "Pasta", price: 150, image: "https://images.unsplash.com/photo-1598866594230-a7c12756260f?w=500" },
  { id: 6, name: "White Sauce Pasta", category: "Pasta", price: 170, image: "https://images.unsplash.com/photo-1570549986390-6bd150ac3515?w=500" },
  { id: 7, name: "Veg Noodles", category: "Noodles", price: 100, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500" },
  { id: 8, name: "Schezwan Noodles", category: "Noodles", price: 120, image: "https://images.unsplash.com/photo-1664337873053-840ea51d271d?w=500" },
  { id: 9, name: "Garlic Bread", category: "Snacks", price: 90, image: "https://images.unsplash.com/photo-1556008531-57e6eefc7be4?w=500" },
  { id: 10, name: "Spring Roll", category: "Snacks", price: 100, image: "https://images.unsplash.com/photo-1787273670681-b1886c2807a3?w=500" },
];

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showCart, setShowCart] = useState(false);

  const categories = ["All", "Momos", "Snacks", "Pasta", "Noodles"];

  const filteredFoods = foods.filter((food) =>
    food.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || food.category === category)
  );

  function addToCart(food) {
    setCart((oldCart) => {
      const found = oldCart.find((item) => item.id === food.id);
      if (found) {
        return oldCart.map((item) =>
          item.id === food.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...oldCart, { ...food, qty: 1 }];
    });
  }

  function changeQty(id, amount) {
    setCart((oldCart) =>
      oldCart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + amount } : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="app">
      <header className="navbar">
        <h1>💜 CraveKart</h1>
        <button onClick={() => setShowCart(!showCart)}>
          🛒 Cart ({totalItems})
        </button>
      </header>

      <section className="hero">
        <p className="tagline">TASTY FOOD, HAPPY MOOD</p>
        <h2>Your Cravings, Delivered!</h2>
        <p>Delicious food for every mood.</p>
        <input
          type="text"
          placeholder="Search your favourite food..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      <main className="menu">
        <h2>Explore Our Menu</h2>
        <div className="categories">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="food-grid">
          {filteredFoods.map((food) => (
            <div className="food-card" key={food.id}>
              <img src={food.image} alt={food.name} />
              <div className="food-info">
                <h3>{food.name}</h3>
                <p>₹{food.price}</p>
                <button onClick={() => addToCart(food)}>Add to Cart +</button>
              </div>
            </div>
          ))}
        </div>
        {filteredFoods.length === 0 && <p>No food items found.</p>}
      </main>

      {showCart && (
        <section className="cart-panel">
          <h2>Your Cart</h2>
          <button className="close-btn" onClick={() => setShowCart(false)}>Close ×</button>
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <>
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <span>{item.name} – ₹{item.price}</span>
                  <div>
                    <button onClick={() => changeQty(item.id, -1)}>−</button>
                    <span> {item.qty} </span>
                    <button onClick={() => changeQty(item.id, 1)}>+</button>
                  </div>
                </div>
              ))}
              <h3>Total: ₹{totalPrice}</h3>
              <p className="demo-note">Checkout is currently a demo feature.</p>
            </>
          )}
        </section>
      )}

      <footer>
        <h2>CraveKart 💜</h2>
        <p>Made with love for food lovers.</p>
      </footer>
    </div>
  );
}

export default App;
