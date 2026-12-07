import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";

const ADMIN_LINKS = [
  { to: "/admin", label: "Overview", icon: "⌂", end: true },
  { to: "/admin/orders", label: "Orders", icon: "▤" },
  { to: "/admin/food", label: "Food", icon: "✦" },
  { to: "/admin/categories", label: "Categories", icon: "◈" },
  { to: "/admin/customers", label: "Customers", icon: "♧" },
  { to: "/admin/payments", label: "Payments", icon: "₹" },
  { to: "/admin/offers", label: "Offers", icon: "%" },
  { to: "/admin/reviews", label: "Reviews", icon: "☆" },
  { to: "/admin/delivery", label: "Delivery", icon: "⌖" },
  { to: "/admin/profile", label: "Admin profile", icon: "○" },
];

export function AdminLayout({ onLogout }) {
  const navigate = useNavigate();

  function signOut() {
    onLogout();
    navigate("/admin/login", { replace: true });
  }

  return (
    <div className="admin-app">
      <header className="admin-topbar">
        <Link className="admin-brand" to="/admin">
          <span className="admin-brand-mark">c</span>
          <span><strong>CraveKart</strong><small>by Harshita · Admin</small></span>
        </Link>
        <div className="admin-top-actions">
          <span className="admin-demo-chip">DEMO PANEL</span>
          <Link className="admin-store-link" to="/">View storefront <span aria-hidden="true">↗</span></Link>
          <button className="admin-logout" type="button" onClick={signOut}>Sign out</button>
        </div>
      </header>
      <div className="admin-workspace">
        <aside className="admin-sidebar">
          <p className="admin-nav-label">WORKSPACE</p>
          <nav aria-label="Admin navigation">
            {ADMIN_LINKS.map((item) => (
              <NavLink end={item.end} to={item.to} key={item.to}>
                <span aria-hidden="true">{item.icon}</span>{item.label}
              </NavLink>
            ))}
          </nav>
          <div className="admin-sidebar-note">
            <span aria-hidden="true">✦</span>
            <strong>Frontend preview</strong>
            <small>Changes stay in this browser session.</small>
          </div>
        </aside>
        <main className="admin-content"><Outlet /></main>
      </div>
    </div>
  );
}
