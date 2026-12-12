import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../auth/useAuth.js";
import { foodImageUrl, formatPrice } from "../data/foods.js";

function RequestError({ message }) {
  return <p className="request-error" role="alert">{message}</p>;
}

function AuthPage({ mode }) {
  const isSignup = mode === "signup";
  const { user, login, signup } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/profile" replace />;

  async function submit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    const formData = new FormData(event.currentTarget);
    try {
      if (isSignup) {
        await signup({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          password: formData.get("password"),
        });
      } else {
        await login(formData.get("email"), formData.get("password"));
      }
      const returnPath = location.state?.from?.pathname ?? "/profile";
      navigate(returnPath, { replace: true });
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not authenticate.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="page-main auth-page">
      <section className="auth-panel">
        <p className="eyebrow">{isSignup ? "JOIN THE TABLE" : "WELCOME BACK"}</p>
        <h1>{isSignup ? "Create your account" : "Sign in to CraveKart"}</h1>
        <p className="page-description">
          {isSignup ? "Keep your orders close and your cravings closer." : "Sign in to continue to your orders and profile."}
        </p>
        <p className="demo-notice">Frontend demo only — no account details are sent or saved. Use any valid email and password.</p>
        <form className="form-stack" onSubmit={submit}>
          {isSignup && (
            <label>
              Full name
              <input name="name" autoComplete="name" minLength="2" maxLength="80" required />
            </label>
          )}
          <label>
            Email address
            <input name="email" type="email" autoComplete="email" maxLength="254" required />
          </label>
          {isSignup && (
            <label>
              Mobile number
              <input name="phone" type="tel" autoComplete="tel" minLength="8" maxLength="20" required />
            </label>
          )}
          <label>
            Password
            <input
              name="password"
              type="password"
              autoComplete={isSignup ? "new-password" : "current-password"}
              minLength={isSignup ? 12 : 1}
              maxLength="128"
              required
            />
            {isSignup && <small>Use at least 12 characters.</small>}
          </label>
          {error && <RequestError message={error} />}
          <button className="primary-link form-submit" type="submit" disabled={submitting}>
            {submitting ? "Please wait…" : isSignup ? "Create account" : "Sign in"}
          </button>
        </form>
        <p className="auth-switch">
          {isSignup ? "Already have an account?" : "New to CraveKart?"}{" "}
          <Link to={isSignup ? "/login" : "/signup"}>{isSignup ? "Sign in" : "Create an account"}</Link>
        </p>
      </section>
    </main>
  );
}

export function LoginPage() {
  return <AuthPage mode="login" />;
}

export function SignupPage() {
  return <AuthPage mode="signup" />;
}

export function CartPage({ cart, onQuantityChange }) {
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const deliveryFee = subtotal === 0 || subtotal >= 499 ? 0 : 39;

  return (
    <main className="page-main">
      <div className="page-intro">
        <p className="eyebrow">ALMOST THERE</p>
        <h1>Your cart</h1>
        <p className="page-description">Review your picks before checkout.</p>
      </div>
      {!cart.length ? (
        <div className="empty-state">
          <span aria-hidden="true">♧</span>
          <h2>Your cart is empty</h2>
          <p>Find something delicious to get started.</p>
          <Link className="primary-link" to="/menu">Explore the menu <span aria-hidden="true">→</span></Link>
        </div>
      ) : (
        <div className="checkout-layout">
          <section className="cart-page-items" aria-label="Items in your cart">
            {cart.map((item) => (
              <article className="cart-page-item" key={item.id}>
                <Link to={`/food/${item.id}`}><img src={foodImageUrl(item.image, 180)} alt={item.name} /></Link>
                <div className="cart-page-item-copy">
                  <Link to={`/food/${item.id}`}><strong>{item.name}</strong></Link>
                  <span>{formatPrice(item.price)} each</span>
                </div>
                <div className="quantity-control" aria-label={`${item.name} quantity`}>
                  <button type="button" onClick={() => onQuantityChange(item.id, -1)} aria-label={`Remove one ${item.name}`}>−</button>
                  <span>{item.quantity}</span>
                  <button type="button" onClick={() => onQuantityChange(item.id, 1)} aria-label={`Add one ${item.name}`}>+</button>
                </div>
                <strong className="cart-line-total">{formatPrice(item.price * item.quantity)}</strong>
              </article>
            ))}
            <Link className="text-link continue-shopping" to="/menu">← Continue shopping</Link>
          </section>
          <aside className="order-summary">
            <h2>Order summary</h2>
            <div className="cart-subtotal"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
            <div className="cart-delivery"><span>Delivery</span><span>{deliveryFee ? formatPrice(deliveryFee) : "Free"}</span></div>
            <div className="cart-total"><span>Total</span><strong>{formatPrice(subtotal + deliveryFee)}</strong></div>
            <Link className="primary-link form-submit" to="/checkout">Continue to checkout <span aria-hidden="true">→</span></Link>
            <p className="cart-footnote">Free delivery on orders of ₹499 or more.</p>
          </aside>
        </div>
      )}
    </main>
  );
}

export function CheckoutPage({ cart }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!cart.length) return <Navigate to="/cart" replace />;

  function submit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    navigate("/payment", {
      state: {
        checkout: {
          customerName: formData.get("customerName"),
          customerPhone: formData.get("customerPhone"),
          deliveryAddress: {
            line1: formData.get("line1"),
            line2: formData.get("line2"),
            city: formData.get("city"),
            state: formData.get("state"),
            postalCode: formData.get("postalCode"),
          },
        },
      },
    });
  }

  return (
    <main className="page-main">
      <div className="page-intro">
        <p className="eyebrow">DELIVERY DETAILS</p>
        <h1>Where should we bring it?</h1>
        <p className="page-description">Your order will be connected to your CraveKart account.</p>
      </div>
      <div className="checkout-layout">
        <form className="form-panel form-stack" onSubmit={submit}>
          <h2>Contact</h2>
          <label>Full name<input name="customerName" autoComplete="name" defaultValue={user.name} minLength="2" maxLength="80" required /></label>
          <label>Mobile number<input name="customerPhone" type="tel" autoComplete="tel" defaultValue={user.phone} minLength="8" maxLength="20" required /></label>
          <h2>Delivery address</h2>
          <label>Address line 1<input name="line1" autoComplete="address-line1" minLength="3" maxLength="200" required /></label>
          <label>Address line 2 <span className="optional-label">Optional</span><input name="line2" autoComplete="address-line2" maxLength="200" /></label>
          <div className="form-row">
            <label>City<input name="city" autoComplete="address-level2" minLength="2" maxLength="80" required /></label>
            <label>State<input name="state" autoComplete="address-level1" minLength="2" maxLength="80" required /></label>
          </div>
          <label>Postal code<input name="postalCode" autoComplete="postal-code" minLength="4" maxLength="12" required /></label>
          <button className="primary-link form-submit" type="submit">Continue to payment method <span aria-hidden="true">→</span></button>
        </form>
        <OrderSummary cart={cart} />
      </div>
    </main>
  );
}

function OrderSummary({ cart }) {
  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const deliveryFee = subtotal >= 499 ? 0 : 39;

  return (
    <aside className="order-summary">
      <h2>Order summary</h2>
      {cart.map((item) => (
        <div className="summary-item" key={item.id}>
          <span>{item.quantity} × {item.name}</span>
          <strong>{formatPrice(item.price * item.quantity)}</strong>
        </div>
      ))}
      <div className="cart-subtotal"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
      <div className="cart-delivery"><span>Delivery</span><span>{deliveryFee ? formatPrice(deliveryFee) : "Free"}</span></div>
      <div className="cart-total"><span>Total</span><strong>{formatPrice(subtotal + deliveryFee)}</strong></div>
    </aside>
  );
}

export function PaymentPage({ cart, onOrderPlaced, onOrderComplete }) {
  const location = useLocation();
  const navigate = useNavigate();
  const checkout = location.state?.checkout;
  const [method, setMethod] = useState("cash_on_delivery");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!checkout) return <Navigate to="/checkout" replace />;
  if (!cart.length && !orderPlaced) return <Navigate to="/cart" replace />;

  function submit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const order = onOrderPlaced({
        ...checkout,
        items: cart,
        paymentMethod: method,
      });
      setOrderPlaced(true);
      navigate("/thank-you", { replace: true, state: { orderId: order.id } });
      onOrderComplete();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not place your demo order.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="page-main">
      <div className="page-intro">
        <p className="eyebrow">PAYMENT METHOD</p>
        <h1>Choose how you’ll pay</h1>
        <p className="page-description">Choose a hand-off payment option. This demo does not collect or process money.</p>
      </div>
      <div className="checkout-layout">
        <form className="form-panel form-stack" onSubmit={submit}>
          <label className="payment-option">
            <input type="radio" name="paymentMethod" value="cash_on_delivery" checked={method === "cash_on_delivery"} onChange={() => setMethod("cash_on_delivery")} />
            <span><strong>Cash on delivery</strong><small>Pay directly when your order arrives.</small></span>
          </label>
          <label className="payment-option">
            <input type="radio" name="paymentMethod" value="manual" checked={method === "manual"} onChange={() => setMethod("manual")} />
            <span><strong>Pay in person</strong><small>Arrange payment with the restaurant; no online charge is made.</small></span>
          </label>
          {error && <RequestError message={error} />}
          <button className="primary-link form-submit" type="submit" disabled={submitting}>
            {submitting ? "Placing order…" : "Place order"} <span aria-hidden="true">→</span>
          </button>
          <p className="payment-disclaimer">Your order and selected method will be saved. No card or UPI payment is processed.</p>
        </form>
        <OrderSummary cart={cart} />
      </div>
    </main>
  );
}

export function ThankYouPage({ order }) {
  const navigate = useNavigate();

  function orderAgain() {
    navigate("/menu");
  }

  return (
    <main className="page-main thankyou-page">
      <section className="thankyou-panel">
        <span className="thankyou-mark" aria-hidden="true">✓</span>
        <p className="eyebrow">ORDER PLACED SUCCESSFULLY</p>
        <h1>Thank you for ordering from CraveKart!</h1>
        <p className="thankyou-message">
          We're so grateful you chose us. Your meal is being prepared with the same
          love and care you'd find at home — ghar jaisa swaad, har roz. We can't wait
          to serve you again soon!
        </p>
        {order && (
          <p className="thankyou-order-ref">Order <strong>#{order.id.slice(-8).toUpperCase()}</strong> · {formatPrice(order.total)}</p>
        )}
        <div className="thankyou-actions">
          <button className="primary-link form-submit" type="button" onClick={orderAgain}>Order Again</button>
          <Link className="secondary-link" to={order ? `/orders/${order.id}` : "/profile"}>Track your order</Link>
        </div>
      </section>
    </main>
  );
}

const ORDER_STEPS = [
  { key: "pending", label: "Pending" },
  { key: "accepted", label: "Accepted" },
  { key: "preparing", label: "Preparing" },
  { key: "out_for_delivery", label: "Out for delivery" },
  { key: "delivered", label: "Delivered" },
];

export function OrderTrackingPage({ orders }) {
  const { orderId } = useParams();
  const order = orders.find((item) => item.id === orderId);

  if (!order) {
    return (
      <main className="page-main">
        <div className="page-intro"><p className="eyebrow">ORDER TRACKING</p><h1>We couldn't find that order</h1></div>
        <p className="page-description">Double-check your order confirmation, or browse the menu to place a new order.</p>
        <Link className="primary-link" to="/menu">Explore Our Menu <span aria-hidden="true">→</span></Link>
      </main>
    );
  }

  const currentStep = ORDER_STEPS.findIndex((step) => step.key === order.status);
  const friendlyMessages = {
    pending: "We've received your order and will start shortly.",
    accepted: "The kitchen has accepted your order.",
    preparing: "Your food is being freshly prepared right now.",
    out_for_delivery: "Your meal is on the way — keep your phone nearby!",
    delivered: "Enjoy your meal! Thank you for ordering from CraveKart.",
    cancelled: "This order was cancelled. You can place a new one anytime.",
  };

  return (
    <main className="page-main">
      <div className="page-intro">
        <p className="eyebrow">ORDER TRACKING</p>
        <h1>{order.status === "cancelled" ? "This order was cancelled" : "Your food is on its way!"}</h1>
        <p className="page-description">
          Order #{order.id.slice(-8).toUpperCase()} · placed {new Date(order.createdAt).toLocaleString()}
        </p>
      </div>
      <section className="tracking-panel">
        {order.status === "cancelled" ? (
          <p className="tracking-cancelled">This order was cancelled.</p>
        ) : (
          <>
            <p className="tracking-friendly-message">{friendlyMessages[order.status] ?? "We're getting your food ready."}</p>
            <ol className="tracking-steps">
              {ORDER_STEPS.map((step, index) => (
                <li className={index <= currentStep ? "is-complete" : ""} key={step.key}>
                  <span className="tracking-step-mark">{index < currentStep ? "✓" : index + 1}</span>
                  <span>{step.label}</span>
                </li>
              ))}
            </ol>
          </>
        )}
        <p className="demo-notice">Tracking updates live as the kitchen updates your order.</p>
      </section>
      <OrderSummary cart={order.items.map((item) => ({ ...item, id: item.productId ?? item.id }))} />
      <p className="payment-disclaimer">Payment status: {order.payment?.status ?? "unavailable"} · {order.payment?.method?.replaceAll("_", " ") ?? "method unavailable"}. No online payment was collected.</p>
      <div className="tracking-actions">
        <Link className="secondary-link" to="/">Back to home</Link>
        <Link className="secondary-link" to="/menu">Order something else</Link>
      </div>
    </main>
  );
}

export function ProfilePage({ orders }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function signOut() {
    logout();
    navigate("/", { replace: true });
  }

  return (
    <main className="page-main">
      <div className="profile-header">
        <div><p className="eyebrow">YOUR ACCOUNT</p><h1>My profile</h1></div>
        <button className="secondary-link" type="button" onClick={signOut}>Sign out</button>
      </div>
      <section className="profile-card">
        <div className="profile-avatar" aria-hidden="true">{user.name.slice(0, 1).toUpperCase()}</div>
        <div><h2>{user.name}</h2><p>{user.email}</p><p>{user.phone}</p></div>
      </section>
      <section className="profile-orders">
        <div className="section-heading">
          <div><p className="eyebrow">YOUR CRAVEKART HISTORY</p><h2>My orders</h2></div>
        </div>
        {!orders.length && (
          <div className="empty-state">
            <h2>No orders yet</h2>
            <p>Your next favorite meal is waiting.</p>
            <Link className="primary-link" to="/menu">Explore the menu</Link>
          </div>
        )}
        {orders.length > 0 && (
          <div className="profile-order-list">
            {orders.map((order) => (
              <Link className="profile-order" to={`/orders/${order.id}`} key={order.id}>
                <span><strong>Order #{order.id.slice(-8).toUpperCase()}</strong><small>{new Date(order.createdAt).toLocaleDateString()} · {order.items.length} items</small></span>
                <span><strong>{formatPrice(order.total)}</strong><small>{order.status.replaceAll("_", " ")}</small></span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
