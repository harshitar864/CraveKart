import { useMemo, useState } from "react";
import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext.jsx";
import { useAuth } from "./auth/useAuth.js";
import { StoreLayout } from "./components/StoreLayout.jsx";
import {
  createDemoCategories,
  DEMO_FOODS,
  DEMO_ADMIN_PROFILE,
  DEMO_CUSTOMERS,
  DEMO_OFFERS,
  DEMO_ORDERS,
  DEMO_REVIEWS,
} from "./data/demoData.js";
import { AboutPage, ContactPage } from "./pages/AboutContactPages.jsx";
import {
  AdminDashboardPage,
  AdminLoginPage,
  AdminProfilePage,
  CustomersPage,
  DeliveryPage,
  ManageCategoriesPage,
  ManageFoodPage,
  ManageOrdersPage,
  OffersPage,
  PaymentsPage,
  ReviewsPage,
} from "./pages/AdminPages.jsx";
import { AdminLayout } from "./components/AdminLayout.jsx";
import {
  CartPage,
  CheckoutPage,
  LoginPage,
  OrderTrackingPage,
  PaymentPage,
  ProfilePage,
  SignupPage,
  ThankYouPage,
} from "./pages/CustomerPages.jsx";
import {
  CategoriesPage,
  FoodDetailsPage,
  HomePage,
  MenuPage,
  NotFoundPage,
} from "./pages/StorePages.jsx";
import { MealSchedulePage } from "./pages/MealSchedulePage.jsx";
import { ReviewsSection } from "./pages/ReviewsSection.jsx";
import "./App.css";
import "./Admin.css";

function ProtectedCustomerRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
}

function AdminGate({ isAdmin }) {
  return isAdmin ? <Outlet /> : <Navigate to="/admin/login" replace />;
}

function StoreShell({ cart, cartCount, cartOpen, onCartClose, onCartOpen, onQuantityChange }) {
  return (
    <StoreLayout
      cart={cart}
      cartCount={cartCount}
      cartOpen={cartOpen}
      onCartClose={onCartClose}
      onCartOpen={onCartOpen}
      onQuantityChange={onQuantityChange}
    >
      <Outlet />
    </StoreLayout>
  );
}

function AppContent() {
  const location = useLocation();
  const { user } = useAuth();
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);
  const [foods, setFoods] = useState(DEMO_FOODS);
  const [categories, setCategories] = useState(() => createDemoCategories(DEMO_FOODS));
  const [orders, setOrders] = useState(DEMO_ORDERS);
  const [offers, setOffers] = useState(DEMO_OFFERS);
  const [reviews, setReviews] = useState(DEMO_REVIEWS);
  const [adminProfile, setAdminProfile] = useState(DEMO_ADMIN_PROFILE);
  const [adminSignedIn, setAdminSignedIn] = useState(false);

  const customers = useMemo(() => {
    if (!user || DEMO_CUSTOMERS.some((customer) => customer.email === user.email)) {
      return DEMO_CUSTOMERS;
    }
    return [
      { id: user.id, name: user.name, email: user.email, phone: user.phone || "Not provided", orders: 0, joined: "Today" },
      ...DEMO_CUSTOMERS,
    ];
  }, [user]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  function addToCart(food, quantity = 1) {
    setCart((currentCart) => {
      const currentItem = currentCart.find((item) => item.id === food.id);
      if (currentItem) {
        return currentCart.map((item) =>
          item.id === food.id ? { ...item, quantity: item.quantity + quantity } : item,
        );
      }
      return [...currentCart, { ...food, quantity }];
    });
    setCartOpen(true);
  }

  function changeQuantity(foodId, amount) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === foodId ? { ...item, quantity: item.quantity + amount } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function placeDemoOrder(details) {
    if (!details.items.length) {
      throw new Error("Add at least one dish before placing an order.");
    }
    const subtotal = details.items.reduce((total, item) => total + item.price * item.quantity, 0);
    const deliveryFee = subtotal >= 499 ? 0 : 39;
    const order = {
      ...details,
      id: `CK-${String(Date.now()).slice(-8)}`,
      customerEmail: user?.email ?? "",
      items: details.items.map((item) => ({ ...item, productId: item.id })),
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      status: "pending",
      payment: { method: details.paymentMethod, status: "pending" },
      createdAt: new Date().toISOString(),
    };
    setOrders((current) => [order, ...current]);
    setLastOrder(order);
    return order;
  }

  function clearCart() {
    setCart([]);
    setCartOpen(false);
  }

  function updateOrder(orderId, changes) {
    setOrders((current) => current.map((order) =>
      order.id === orderId ? { ...order, ...changes } : order,
    ));
  }

  const sharedPageProps = {
    foods,
    categories,
    catalogStatus: "ready",
    catalogError: "",
    onRetry: () => {},
    onAdd: addToCart,
  };
  const customerOrders = user
    ? orders.filter((order) => order.customerEmail === user.email)
    : [];

  return (
    <Routes>
      <Route
        element={
          <StoreShell
            cart={cart}
            cartCount={cartCount}
            cartOpen={cartOpen}
            onCartClose={() => setCartOpen(false)}
            onCartOpen={() => setCartOpen(true)}
            onQuantityChange={changeQuantity}
          />
        }
      >
        <Route index element={<HomePage {...sharedPageProps} offers={offers} reviewsSlot={<ReviewsSection foods={foods} />} />} />
        <Route path="menu" element={<MenuPage {...sharedPageProps} />} />
        <Route path="meal-schedule" element={<MealSchedulePage foods={foods} />} />
        <Route path="categories" element={<CategoriesPage {...sharedPageProps} />} />
        <Route
          path="food/:foodId"
          element={<FoodDetailsPage key={location.pathname} {...sharedPageProps} />}
        />
        <Route path="cart" element={<CartPage cart={cart} onQuantityChange={changeQuantity} />} />
        <Route path="checkout" element={<ProtectedCustomerRoute><CheckoutPage cart={cart} /></ProtectedCustomerRoute>} />
        <Route
          path="payment"
          element={
            <ProtectedCustomerRoute>
              <PaymentPage cart={cart} onOrderPlaced={placeDemoOrder} onOrderComplete={clearCart} />
            </ProtectedCustomerRoute>
          }
        />
        <Route
          path="orders/:orderId"
          element={<ProtectedCustomerRoute><OrderTrackingPage orders={orders} /></ProtectedCustomerRoute>}
        />
        <Route path="thank-you" element={<ThankYouPage order={lastOrder} />} />
        <Route path="profile" element={<ProtectedCustomerRoute><ProfilePage orders={customerOrders} /></ProtectedCustomerRoute>} />
        <Route path="login" element={<LoginPage />} />
        <Route path="signup" element={<SignupPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="not-found" element={<NotFoundPage />} />
      </Route>

      <Route path="admin/login" element={<AdminLoginPage onLogin={() => setAdminSignedIn(true)} />} />
      <Route path="admin" element={<AdminGate isAdmin={adminSignedIn} />}>
        <Route element={<AdminLayout onLogout={() => setAdminSignedIn(false)} />}>
          <Route index element={<AdminDashboardPage foods={foods} orders={orders} customers={customers} />} />
          <Route path="orders" element={<ManageOrdersPage orders={orders} onUpdateOrder={updateOrder} />} />
          <Route
            path="food"
            element={<ManageFoodPage foods={foods} categories={categories} onChange={setFoods} />}
          />
          <Route
            path="categories"
            element={<ManageCategoriesPage categories={categories} foods={foods} onChange={setCategories} onFoodsChange={setFoods} />}
          />
          <Route path="customers" element={<CustomersPage customers={customers} orders={orders} />} />
          <Route path="payments" element={<PaymentsPage orders={orders} />} />
          <Route path="offers" element={<OffersPage offers={offers} onChange={setOffers} />} />
          <Route path="reviews" element={<ReviewsPage reviews={reviews} onChange={setReviews} />} />
          <Route path="delivery" element={<DeliveryPage orders={orders} onUpdateOrder={updateOrder} />} />
          <Route path="profile" element={<AdminProfilePage profile={adminProfile} onSave={setAdminProfile} />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/not-found" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
