import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { foodImageUrl, formatPrice } from "../data/foods.js";

const ORDER_STATUSES = [
  ["pending", "Pending"],
  ["accepted", "Accepted"],
  ["preparing", "Preparing"],
  ["out_for_delivery", "Out for delivery"],
  ["delivered", "Delivered"],
  ["cancelled", "Cancelled"],
];

function PageHeading({ eyebrow = "CRAVEKART ADMIN", title, description, children }) {
  return (
    <div className="admin-page-heading">
      <div><p className="admin-eyebrow">{eyebrow}</p><h1>{title}</h1>{description && <p>{description}</p>}</div>
      {children}
    </div>
  );
}

function DemoBanner({ children = "Demo data only. Changes are temporary and stay in this browser session." }) {
  return <p className="admin-demo-banner"><span aria-hidden="true">✦</span>{children}</p>;
}

function StatusBadge({ status }) {
  return <span className={`admin-status status-${status}`}>{String(status).replaceAll("_", " ")}</span>;
}

function EmptyTable({ children }) {
  return <div className="admin-empty">{children}</div>;
}

function formatDate(value) {
  return new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export function AdminLoginPage({ onLogin }) {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  function submit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    if (!formData.get("email") || !formData.get("password")) {
      setMessage("Enter an email and password to open the demo panel.");
      return;
    }
    onLogin();
    navigate("/admin", { replace: true });
  }

  return (
    <main className="admin-login-page">
      <Link className="admin-login-back" to="/">← Back to CraveKart</Link>
      <section className="admin-login-card">
        <Link className="admin-brand admin-login-brand" to="/">
          <span className="admin-brand-mark">c</span>
          <span><strong>CraveKart</strong><small>by Harshita · Admin</small></span>
        </Link>
        <p className="admin-eyebrow">STORE WORKSPACE</p>
        <h1>Welcome back.</h1>
        <p className="admin-login-intro">Sign in to explore the CraveKart admin dashboard preview.</p>
        <DemoBanner>This is a visual frontend demo, not a secure login. No credentials are checked or sent.</DemoBanner>
        <form className="admin-form" onSubmit={submit}>
          <label>Email address<input name="email" type="email" autoComplete="username" placeholder="admin@cravekart.demo" required /></label>
          <label>Password<input name="password" type="password" autoComplete="current-password" placeholder="Enter any demo password" required /></label>
          {message && <p className="admin-form-message" role="alert">{message}</p>}
          <button className="admin-primary-button" type="submit">Open admin dashboard <span aria-hidden="true">→</span></button>
        </form>
        <p className="admin-login-footnote">For preview purposes only. This screen does not provide authentication or access control.</p>
      </section>
    </main>
  );
}

export function AdminDashboardPage({ foods, orders, customers }) {
  const paidRevenue = orders
    .filter((order) => order.payment?.status === "paid")
    .reduce((sum, order) => sum + order.total, 0);
  const activeOrders = orders.filter((order) => !["delivered", "cancelled"].includes(order.status)).length;
  const latestOrders = [...orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 4);

  return (
    <>
      <PageHeading title="Good afternoon, Harshita" description="Here’s a snapshot of your CraveKart storefront." />
      <DemoBanner />
      <section className="admin-stats-grid" aria-label="Store overview">
        <article className="admin-stat-card"><span className="admin-stat-icon">▤</span><small>Total orders</small><strong>{orders.length}</strong><span className="admin-stat-note">{activeOrders} active right now</span></article>
        <article className="admin-stat-card"><span className="admin-stat-icon">♧</span><small>Customers</small><strong>{customers.length}</strong><span className="admin-stat-note">Demo customer profiles</span></article>
        <article className="admin-stat-card"><span className="admin-stat-icon">✦</span><small>Food items</small><strong>{foods.length}</strong><span className="admin-stat-note">Across your menu</span></article>
        <article className="admin-stat-card"><span className="admin-stat-icon">₹</span><small>Collected revenue</small><strong>{formatPrice(paidRevenue)}</strong><span className="admin-stat-note">Paid demo orders only</span></article>
      </section>
      <section className="admin-panel">
        <div className="admin-section-heading"><div><p className="admin-eyebrow">THE LATEST</p><h2>Recent orders</h2></div><Link to="/admin/orders">Manage orders <span aria-hidden="true">→</span></Link></div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th></tr></thead>
            <tbody>{latestOrders.map((order) => (
              <tr key={order.id}><td><strong>#{order.id}</strong></td><td>{order.customerName}</td><td>{formatDate(order.createdAt)}</td><td>{formatPrice(order.total)}</td><td><StatusBadge status={order.status} /></td></tr>
            ))}</tbody>
          </table>
        </div>
      </section>
      <section className="admin-shortcuts">
        <Link to="/admin/food"><span>✦</span><strong>Update the menu</strong><small>Add or edit a dish</small></Link>
        <Link to="/admin/offers"><span>%</span><strong>Create an offer</strong><small>Set up a demo coupon</small></Link>
        <Link to="/admin/delivery"><span>⌖</span><strong>Check delivery</strong><small>Update order progress</small></Link>
      </section>
    </>
  );
}

export function ManageOrdersPage({ orders, onUpdateOrder }) {
  const [filter, setFilter] = useState("all");
  const filteredOrders = filter === "all" ? orders : orders.filter((order) => order.status === filter);

  return (
    <>
      <PageHeading title="Manage orders" description="Review demo orders and move them through the kitchen." />
      <DemoBanner />
      <div className="admin-toolbar"><label className="admin-filter-label">Filter status
        <select value={filter} onChange={(event) => setFilter(event.target.value)}>
          <option value="all">All orders</option>{ORDER_STATUSES.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
        </select>
      </label><span>{filteredOrders.length} orders</span></div>
      {filteredOrders.length ? (
        <div className="admin-panel admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Update</th></tr></thead>
            <tbody>{filteredOrders.map((order) => (
              <tr key={order.id}>
                <td><strong>#{order.id}</strong><small>{formatDate(order.createdAt)}</small></td>
                <td>{order.customerName}<small>{order.customerPhone}</small></td>
                <td>{order.items.reduce((sum, item) => sum + item.quantity, 0)} items</td>
                <td>{formatPrice(order.total)}</td>
                <td><StatusBadge status={order.status} /></td>
                <td><select aria-label={`Update status for ${order.id}`} value={order.status} onChange={(event) => onUpdateOrder(order.id, { status: event.target.value })}>
                  {ORDER_STATUSES.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
                </select></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      ) : <EmptyTable>No orders match this status.</EmptyTable>}
    </>
  );
}

const EMPTY_FOOD = { name: "", category: "", description: "", price: "", image: "", tag: "" };

export function ManageFoodPage({ foods, categories, onChange }) {
  const [draft, setDraft] = useState(() => ({ ...EMPTY_FOOD, category: categories[0]?.name ?? "" }));
  const [editingId, setEditingId] = useState(null);
  const [query, setQuery] = useState("");
  const visibleFoods = foods.filter((food) =>
    `${food.name} ${food.category}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  function resetForm() {
    setDraft({ ...EMPTY_FOOD, category: categories[0]?.name ?? "" });
    setEditingId(null);
  }

  function submit(event) {
    event.preventDefault();
    const payload = {
      ...draft,
      id: editingId ?? `demo-food-${Date.now()}`,
      price: Number(draft.price),
      rating: "4.8",
      time: "20 min",
      tag: draft.tag.trim(),
      image: draft.image.trim() || foods[0]?.image || "",
    };
    if (editingId) onChange(foods.map((food) => food.id === editingId ? { ...food, ...payload } : food));
    else onChange([payload, ...foods]);
    resetForm();
  }

  function editFood(food) {
    setEditingId(food.id);
    setDraft({
      name: food.name,
      category: food.category,
      description: food.description,
      price: String(food.price),
      image: food.image,
      tag: food.tag ?? "",
    });
  }

  return (
    <>
      <PageHeading title="Manage food" description="Keep the demo menu fresh with dishes your customers love." />
      <DemoBanner />
      <div className="admin-manage-grid">
        <form className="admin-panel admin-form" onSubmit={submit}>
          <div className="admin-section-heading"><div><p className="admin-eyebrow">{editingId ? "UPDATE ITEM" : "NEW MENU ITEM"}</p><h2>{editingId ? "Edit dish" : "Add a dish"}</h2></div></div>
          <label>Dish name<input value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} minLength="2" maxLength="100" required /></label>
          <label>Category<select value={draft.category || categories[0]?.name || ""} onChange={(event) => setDraft({ ...draft, category: event.target.value })} required>
            {categories.map((category) => <option value={category.name} key={category.id}>{category.name}</option>)}
          </select></label>
          <label>Description<textarea value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} rows="3" maxLength="240" required /></label>
          <div className="admin-form-row">
            <label>Price (₹)<input type="number" min="1" max="50000" step="1" value={draft.price} onChange={(event) => setDraft({ ...draft, price: event.target.value })} required /></label>
            <label>Badge <input value={draft.tag} onChange={(event) => setDraft({ ...draft, tag: event.target.value })} maxLength="28" placeholder="Popular" /></label>
          </div>
          <label>Image URL or Unsplash photo ID<input value={draft.image} onChange={(event) => setDraft({ ...draft, image: event.target.value })} maxLength="300" placeholder="photo-id or https://…" /></label>
          <div className="admin-form-actions"><button className="admin-primary-button" type="submit">{editingId ? "Save changes" : "Add to menu"}</button>{editingId && <button className="admin-secondary-button" type="button" onClick={resetForm}>Cancel edit</button>}</div>
        </form>
        <section className="admin-menu-list">
          <div className="admin-toolbar"><label className="admin-search-label">Search menu<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Dish or category" /></label><span>{visibleFoods.length} dishes</span></div>
          {visibleFoods.map((food) => (
            <article className="admin-food-row" key={food.id}>
              <img src={foodImageUrl(food.image, 160)} alt="" />
              <div><strong>{food.name}</strong><small>{food.category} · {formatPrice(food.price)}</small></div>
              <button type="button" className="admin-icon-button" onClick={() => editFood(food)} aria-label={`Edit ${food.name}`}>Edit</button>
              <button type="button" className="admin-icon-button is-danger" onClick={() => {
                onChange(foods.filter((item) => item.id !== food.id));
                if (editingId === food.id) resetForm();
              }} aria-label={`Delete ${food.name}`}>Delete</button>
            </article>
          ))}
          {!visibleFoods.length && <EmptyTable>No dishes found.</EmptyTable>}
        </section>
      </div>
    </>
  );
}

export function ManageCategoriesPage({ categories, foods, onChange, onFoodsChange }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  function submit(event) {
    event.preventDefault();
    if (categories.some((category) =>
      category.id !== editingId && category.name.toLowerCase() === name.trim().toLowerCase(),
    )) {
      setMessage("That category already exists.");
      return;
    }
    const updatedCategory = {
      id: editingId ?? `category-${Date.now()}`,
      name: name.trim(),
      description: description.trim(),
      image: categories.find((category) => category.id === editingId)?.image
        ?? (foods[0] ? foodImageUrl(foods[0].image, 720) : ""),
    };
    if (editingId) {
      const previousName = categories.find((category) => category.id === editingId)?.name;
      onChange(categories.map((category) => category.id === editingId ? updatedCategory : category));
      if (previousName && previousName !== updatedCategory.name) {
        onFoodsChange(foods.map((food) =>
          food.category === previousName ? { ...food, category: updatedCategory.name } : food,
        ));
      }
      setMessage("Category updated in the storefront demo.");
    } else {
      onChange([...categories, updatedCategory]);
      setMessage("Category added to the storefront demo.");
    }
    setName("");
    setDescription("");
    setEditingId(null);
  }

  function editCategory(category) {
    setEditingId(category.id);
    setName(category.name);
    setDescription(category.description);
    setMessage("");
  }

  function removeCategory(category) {
    if (foods.some((food) => food.category === category.name)) {
      setMessage(`Move or delete ${category.name} dishes before removing this category.`);
      return;
    }
    onChange(categories.filter((item) => item.id !== category.id));
    setMessage(`${category.name} was removed.`);
  }

  return (
    <>
      <PageHeading title="Manage categories" description="Organize the menu so every craving finds its place." />
      <DemoBanner />
      <form className="admin-panel admin-inline-form" onSubmit={submit}>
        <label>Category name<input value={name} onChange={(event) => setName(event.target.value)} minLength="2" maxLength="50" required /></label>
        <label>Description<input value={description} onChange={(event) => setDescription(event.target.value)} maxLength="120" required /></label>
        <button className="admin-primary-button" type="submit">{editingId ? "Save category" : "Add category"}</button>
        {editingId && <button className="admin-secondary-button" type="button" onClick={() => {
          setName("");
          setDescription("");
          setEditingId(null);
        }}>Cancel</button>}
      </form>
      {message && <p className="admin-inline-message" role="status">{message}</p>}
      <section className="admin-category-grid">
        {categories.map((category) => (
          <article className="admin-category-card" key={category.id}>
            <span className="admin-category-icon" aria-hidden="true">◈</span>
            <div><strong>{category.name}</strong><small>{foods.filter((food) => food.category === category.name).length} menu items</small><p>{category.description}</p></div>
            <div className="admin-category-actions">
              <button type="button" className="admin-icon-button" onClick={() => editCategory(category)}>Edit</button>
              <button type="button" className="admin-icon-button is-danger" onClick={() => removeCategory(category)}>Delete</button>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

export function CustomersPage({ customers, orders }) {
  const [query, setQuery] = useState("");
  const visibleCustomers = customers.filter((customer) =>
    `${customer.name} ${customer.email} ${customer.phone}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <PageHeading title="Customers" description="A read-only look at sample CraveKart customer profiles." />
      <DemoBanner />
      <div className="admin-toolbar"><label className="admin-search-label">Search customers<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Name, email or phone" /></label><span>{visibleCustomers.length} customers</span></div>
      <section className="admin-panel admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>Customer</th><th>Contact</th><th>Orders</th><th>Joined</th></tr></thead>
          <tbody>{visibleCustomers.map((customer) => {
            const orderCount = orders.filter((order) => order.customerEmail === customer.email).length || customer.orders;
            return <tr key={customer.id}><td><strong>{customer.name}</strong></td><td>{customer.email}<small>{customer.phone}</small></td><td>{orderCount}</td><td>{customer.joined}</td></tr>;
          })}</tbody>
        </table>
        {!visibleCustomers.length && <EmptyTable>No customers match your search.</EmptyTable>}
      </section>
    </>
  );
}

export function PaymentsPage({ orders, onUpdateOrder }) {
  return (
    <>
      <PageHeading title="Payments" description="Track payment methods and demo payment states. No money is processed here." />
      <DemoBanner />
      <section className="admin-panel admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>Payment</th><th>Order</th><th>Method</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>{orders.map((order) => (
            <tr key={order.id}>
              <td><strong>PAY-{order.id.replace("CK-", "")}</strong></td><td>#{order.id}<small>{formatDate(order.createdAt)}</small></td>
              <td>{order.payment?.method?.replaceAll("_", " ") ?? "Not selected"}</td><td>{formatPrice(order.total)}</td>
              <td><StatusBadge status={order.payment?.status ?? "pending"} /></td>
              <td>{order.payment?.status === "paid" ? "—" : <button className="admin-icon-button" type="button" onClick={() => onUpdateOrder(order.id, { payment: { ...order.payment, status: "paid" } })}>Mark received</button>}</td>
            </tr>
          ))}</tbody>
        </table>
      </section>
      <p className="admin-footnote">“Mark received” only changes sample UI state; it does not initiate or record a real payment.</p>
    </>
  );
}

const EMPTY_OFFER = { code: "", label: "", discount: "", type: "percentage", expires: "" };

export function OffersPage({ offers, onChange }) {
  const [draft, setDraft] = useState(EMPTY_OFFER);
  const [message, setMessage] = useState("");

  function submit(event) {
    event.preventDefault();
    if (offers.some((offer) => offer.code.toLowerCase() === draft.code.trim().toLowerCase())) {
      setMessage("A coupon with that code already exists.");
      return;
    }
    onChange([{ ...draft, id: `offer-${Date.now()}`, code: draft.code.trim().toUpperCase(), discount: Number(draft.discount), active: true }, ...offers]);
    setDraft(EMPTY_OFFER);
    setMessage("Demo offer created.");
  }

  return (
    <>
      <PageHeading title="Manage offers" description="Create and control sample discount coupons for the storefront preview." />
      <DemoBanner />
      <form className="admin-panel admin-inline-form offer-form" onSubmit={submit}>
        <label>Coupon code<input value={draft.code} onChange={(event) => setDraft({ ...draft, code: event.target.value.toUpperCase() })} minLength="3" maxLength="18" required /></label>
        <label>Offer label<input value={draft.label} onChange={(event) => setDraft({ ...draft, label: event.target.value })} minLength="4" maxLength="80" required /></label>
        <label>Discount<input type="number" min="1" max={draft.type === "percentage" ? "100" : "5000"} value={draft.discount} onChange={(event) => setDraft({ ...draft, discount: event.target.value })} required /></label>
        <label>Type<select value={draft.type} onChange={(event) => setDraft({ ...draft, type: event.target.value })}><option value="percentage">Percent</option><option value="flat">Flat ₹</option></select></label>
        <label>Expires<input type="date" value={draft.expires} onChange={(event) => setDraft({ ...draft, expires: event.target.value })} required /></label>
        <button className="admin-primary-button" type="submit">Create offer</button>
      </form>
      {message && <p className="admin-inline-message" role="status">{message}</p>}
      <section className="admin-offer-grid">
        {offers.map((offer) => (
          <article className={`admin-offer-card${offer.active ? "" : " is-inactive"}`} key={offer.id}>
            <div className="admin-offer-code">{offer.code}</div>
            <div><strong>{offer.label}</strong><small>{offer.type === "percentage" ? `${offer.discount}% off` : `${formatPrice(offer.discount)} off`} · Expires {offer.expires}</small></div>
            <span className={`admin-status status-${offer.active ? "active" : "inactive"}`}>{offer.active ? "Active" : "Paused"}</span>
            <button className="admin-icon-button" type="button" onClick={() => onChange(offers.map((item) => item.id === offer.id ? { ...item, active: !item.active } : item))}>{offer.active ? "Pause" : "Activate"}</button>
            <button className="admin-icon-button is-danger" type="button" onClick={() => onChange(offers.filter((item) => item.id !== offer.id))}>Delete</button>
          </article>
        ))}
      </section>
    </>
  );
}

export function ReviewsPage({ reviews, onChange }) {
  return (
    <>
      <PageHeading title="Reviews" description="Review sample customer feedback and choose what appears on the storefront." />
      <DemoBanner />
      <section className="admin-review-list">
        {reviews.map((review) => (
          <article className="admin-panel admin-review-card" key={review.id}>
            <div className="admin-review-top"><div><strong>{review.customer}</strong><small>{review.food} · {formatDate(review.date)}</small></div><span className="admin-review-stars" aria-label={`${review.rating} out of 5 stars`}>{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</span></div>
            <p>“{review.message}”</p>
            <div className="admin-review-actions"><StatusBadge status={review.visible ? "visible" : "hidden"} /><button className="admin-icon-button" type="button" onClick={() => onChange(reviews.map((item) => item.id === review.id ? { ...item, visible: !item.visible } : item))}>{review.visible ? "Hide review" : "Show review"}</button><button className="admin-icon-button is-danger" type="button" onClick={() => onChange(reviews.filter((item) => item.id !== review.id))}>Delete</button></div>
          </article>
        ))}
        {!reviews.length && <EmptyTable>No reviews in this demo.</EmptyTable>}
      </section>
    </>
  );
}

export function DeliveryPage({ orders, onUpdateOrder }) {
  const deliveryOrders = orders.filter((order) => !["delivered", "cancelled"].includes(order.status));

  return (
    <>
      <PageHeading title="Delivery" description="Follow active orders and update their delivery milestones." />
      <DemoBanner />
      {deliveryOrders.length ? (
        <section className="admin-delivery-list">
          {deliveryOrders.map((order) => (
            <article className="admin-panel admin-delivery-card" key={order.id}>
              <div className="admin-delivery-icon" aria-hidden="true">⌖</div>
              <div className="admin-delivery-info"><span className="admin-eyebrow">ORDER #{order.id}</span><strong>{order.customerName}</strong><small>{typeof order.deliveryAddress === "string" ? order.deliveryAddress : [order.deliveryAddress?.line1, order.deliveryAddress?.city, order.deliveryAddress?.state].filter(Boolean).join(", ")}</small></div>
              <div className="admin-delivery-state"><StatusBadge status={order.status} /><select aria-label={`Update delivery status for ${order.id}`} value={order.status} onChange={(event) => onUpdateOrder(order.id, { status: event.target.value })}>{ORDER_STATUSES.map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select></div>
            </article>
          ))}
        </section>
      ) : <EmptyTable>All demo orders have been delivered or cancelled.</EmptyTable>}
      <p className="admin-footnote">Status changes also appear on the corresponding customer order-tracking page.</p>
    </>
  );
}

export function AdminProfilePage({ profile, onSave }) {
  const [saved, setSaved] = useState(false);

  function submit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    onSave({
      name: String(formData.get("name")).trim(),
      email: String(formData.get("email")).trim(),
      phone: String(formData.get("phone")).trim(),
      role: profile.role,
    });
    setSaved(true);
  }

  return (
    <>
      <PageHeading title="Admin profile" description="Edit the sample details shown for the store owner." />
      <DemoBanner />
      <form className="admin-panel admin-profile-form" onSubmit={submit}>
        <div className="admin-profile-avatar">{profile.name.charAt(0).toUpperCase()}</div>
        <label>Full name<input name="name" defaultValue={profile.name} minLength="2" maxLength="80" required /></label>
        <label>Email address<input name="email" type="email" defaultValue={profile.email} maxLength="254" required /></label>
        <label>Phone number<input name="phone" type="tel" defaultValue={profile.phone} minLength="8" maxLength="20" required /></label>
        <label>Role<input value={profile.role} readOnly /></label>
        {saved && <p className="form-success" role="status">Profile updated in this demo session.</p>}
        <button className="admin-primary-button" type="submit">Save profile</button>
      </form>
    </>
  );
}
