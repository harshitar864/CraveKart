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
        <NavLink to="/meal-schedule">Meal Schedule</NavLink>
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

// TODO: replace with the official business number (digits only, with country code) once provided.
const WHATSAPP_NUMBER = "";

function WhatsAppFab() {
  const hasNumber = Boolean(WHATSAPP_NUMBER);

  if (!hasNumber) {
    return (
      <span
        className="whatsapp-fab is-disabled"
        aria-disabled="true"
        title="WhatsApp ordering is coming soon"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.02c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.27-4.38c0-4.54 3.7-8.24 8.24-8.24s8.23 3.7 8.23 8.24-3.69 8.25-8.16 8.25zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z"/>
        </svg>
        <span>WhatsApp — coming soon</span>
      </span>
    );
  }

  return (
    <a
      className="whatsapp-fab"
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi CraveKart! I'd like to place an order.")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with CraveKart on WhatsApp to place an order"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.02c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.27-4.38c0-4.54 3.7-8.24 8.24-8.24s8.23 3.7 8.23 8.24-3.69 8.25-8.16 8.25zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29z"/>
      </svg>
      <span>WhatsApp Order Support</span>
    </a>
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
      <WhatsAppFab />
      <footer className="site-footer">
        <Link className="footer-brand" to="/">CraveKart<span>.</span><small>by Harshita</small></Link>
        <span>Good food brings us together.</span>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/meal-schedule">Meal Schedule</Link>
          <Link to="/#reviews">Reviews</Link>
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
