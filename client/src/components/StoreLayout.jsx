import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth.js";
import { foodImageUrl, formatPrice } from "../data/foods.js";

function StoreHeader({ cartCount, onCartOpen, searchQuery }) {
  const [search, setSearch] = useState(searchQuery);
  const navigate = useNavigate();
  const { user } = useAuth();

  function submitSearch(event) {
    event.preventDefault();
    const query = search.trim();
    navigate(query ? `/menu?search=${encodeURIComponent(query)}` : "/menu");
  }

  return (
    <header className="topbar">
      <Link className="brand" to="/" aria-label="CraveKart by Harshita home">
        <span className="brand-mark">c</span>
        <span className="brand-copy">
          <span className="brand-name">CraveKart<span className="brand-period">.</span></span>
          <span className="brand-byline">by Harshita</span>
        </span>
      </Link>
      <div className="delivery-location">
        <span className="location-pin" aria-hidden="true">⌖</span>
        <span>
          <small>Delivering to</small>
          <strong>Meerut, Uttar Pradesh, India</strong>
        </span>
      </div>
      <form className="search-box" role="search" onSubmit={submitSearch}>
        <label className="visually-hidden" htmlFor="store-search">Search dishes</label>
        <span aria-hidden="true">⌕</span>
        <input
          id="store-search"
          type="search"
          placeholder="Search your cravings"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </form>
      <button className="cart-top" type="button" onClick={onCartOpen} aria-label={`Open cart, ${cartCount} items`}>
        <span aria-hidden="true">♧</span>
        <span>Cart</span>
        <span className="cart-count">{cartCount}</span>
      </button>
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/menu">Menu</NavLink>
        <NavLink to="/categories">Categories</NavLink>
        {user ? <NavLink to="/profile">My profile</NavLink> : <NavLink to="/login">Sign in</NavLink>}
      </nav>
    </header>
  );
}

function CartDrawer({ cart, onClose, onQuantityChange }) {
  if (!cart.length) {
    return (
      <div className="cart-empty">
        <span aria-hidden="true">♧</span>
        <strong>Your cart is feeling light</strong>
        <p>Add something delicious to get started.</p>
      </div>
    );
  }

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const delivery = subtotal >= 499 ? 0 : 39;

  return (
    <>
      <div className="cart-items">
        {cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={foodImageUrl(item.image, 120)} alt="" />
            <div className="cart-item-info">
              <strong>{item.name}</strong>
              <span>{formatPrice(item.price)}</span>
            </div>
            <div className="quantity-control" aria-label={`${item.name} quantity`}>
              <button type="button" onClick={() => onQuantityChange(item.id, -1)} aria-label={`Remove one ${item.name}`}>−</button>
              <span>{item.quantity}</span>
              <button type="button" onClick={() => onQuantityChange(item.id, 1)} aria-label={`Add one ${item.name}`}>+</button>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-footer">
        <div className="cart-subtotal"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
        <div className="cart-delivery"><span>Delivery</span><span>{delivery ? formatPrice(delivery) : "Free"}</span></div>
        <div className="cart-total"><span>Total</span><strong>{formatPrice(subtotal + delivery)}</strong></div>
        <p className="cart-footnote">Free delivery on orders of ₹499 or more.</p>
        <Link className="primary-link cart-view-link" to="/cart" onClick={onClose}>
          Review your cart <span aria-hidden="true">→</span>
        </Link>
      </div>
    </>
  );
}

export function StoreLayout({
  cart,
  cartCount,
  cartOpen,
  onCartClose,
  onCartOpen,
  onQuantityChange,
  children,
}) {
  const location = useLocation();
  const searchQuery = new URLSearchParams(location.search).get("search") ?? "";

  return (
    <div className="app">
      <StoreHeader
        key={location.search}
        cartCount={cartCount}
        onCartOpen={onCartOpen}
        searchQuery={searchQuery}
      />
      {children}
      <footer className="site-footer">
        <Link className="footer-brand" to="/">CraveKart<span>.</span><small>by Harshita</small></Link>
        <span>Good food brings us together.</span>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/admin/login">Admin demo</Link>
        </nav>
      </footer>
      {cartOpen && (
        <div className="cart-layer">
          <button className="cart-backdrop" onClick={onCartClose} aria-label="Close cart" type="button" />
          <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-heading">
            <div className="cart-heading">
              <div>
                <p className="eyebrow">YOUR ORDER</p>
                <h2 id="cart-heading">Your cart</h2>
              </div>
              <button className="dialog-close" type="button" onClick={onCartClose} aria-label="Close cart">×</button>
            </div>
            <CartDrawer cart={cart} onClose={onCartClose} onQuantityChange={onQuantityChange} />
          </aside>
        </div>
      )}
    </div>
  );
}
