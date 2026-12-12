import { useState } from "react";
import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import { FoodCard } from "../components/FoodCard.jsx";
import { foodImageUrl, formatPrice } from "../data/foods.js";
import heroPlatterImage from "../assets/Cheesy Fast Food Feast Board.png";

const CATEGORY_DETAILS = {
  Momos: { symbol: "🥟", description: "Steamed, crispy and packed with flavor." },
  Pizza: { symbol: "🍕", description: "Cheesy favorites with a desi twist." },
  Burger: { symbol: "🍔", description: "Big bites, bold fillings and fresh buns." },
  "French Fries": { symbol: "🍟", description: "Golden, crispy sides with a little spice." },
  Chowmein: { symbol: "🍜", description: "Wok-tossed noodles made fresh to order." },
  "Spring Rolls": { symbol: "🥢", description: "Crispy rolls with savory fillings." },
  Sandwich: { symbol: "🥪", description: "Toasted and layered with tasty fillings." },
  "Cold Drinks": { symbol: "🥤", description: "Something cool to go with your meal." },
  "Potato Specials": { symbol: "🥔", description: "Street-style potato, sweet, spicy and crisp." },
  Juices: { symbol: "🍹", description: "Refreshing drinks with a fresh twist." },
  "Garlic Bread": { symbol: "🍞", description: "Warm, herby and baked until golden." },
  Pasta: { symbol: "🍝", description: "Comforting pasta in rich, flavorful sauces." },
  "Chinese Specials": { symbol: "🥡", description: "Wok-fired street-food favorites." },
};

function CraveKartLogo({ size = 64 }) {
  return (
    <svg
      className="crave-logo"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="CraveKart logo"
    >
      <defs>
        <linearGradient id="ckLogoGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c9a7ec" />
          <stop offset="100%" stopColor="#7c5cbf" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="18" fill="url(#ckLogoGradient)" />
      <path
        d="M18 24h26a2 2 0 0 1 1.95 2.45l-2.6 11A4 4 0 0 1 39.45 40H26.5a4 4 0 0 1-3.9-3.1L19.5 24"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="27" cy="47" r="3.4" fill="#fff" />
      <circle cx="38" cy="47" r="3.4" fill="#fff" />
      <path
        d="M28 17c0-2.2 1.8-3 1.8-5M33 18c0-3 2.4-3.6 2.4-6M38 17c0-2.2 1.8-3 1.8-5"
        stroke="#ffe9b8"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function PageIntro({ eyebrow, title, description, children }) {
  return (
    <div className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-description">{description}</p>
      {children}
    </div>
  );
}

function CatalogFeedback({ status, error, onRetry }) {
  if (status === "loading") {
    return <p className="loading-state" role="status"><span className="loading-spinner" /> Loading the menu…</p>;
  }
  if (status === "error") {
    return (
      <div className="request-error" role="alert">
        <p>{error}</p>
        <button className="secondary-link" type="button" onClick={onRetry}>Try again</button>
      </div>
    );
  }
  return null;
}

export function HomePage({
  foods,
  categories,
  offers = [],
  reviewsSlot = null,
  catalogStatus,
  catalogError,
  onRetry,
  onAdd,
}) {
  const featuredFoods = foods.filter((food) =>
    ["Bestseller", "Popular"].includes(food.tag),
  );
  const featuredCategories = categories.slice(0, 6);

  return (
    <main>
      <section className="welcome-row">
        <div className="welcome-copy">
          <div className="hero-logo-row">
            <CraveKartLogo size={72} />
            <span className="hero-logo-name">CraveKart<span>.</span></span>
          </div>
          <p className="eyebrow"><span className="eyebrow-dot" /> GHAR JAISA SWAAD, HAR ROZ</p>
          <h1 className="hero-tagline">Ghar jaisa swaad,<br /><em>har roz.</em></h1>
          <p className="welcome-description">
            From steaming momos to masala fries, your favorite local flavors are just around the corner.
          </p>
          <div className="delivery-note">
            <span aria-hidden="true">◷</span> Hot at your door in <strong>20–35 min</strong>
            <span className="note-divider" />
            <span aria-hidden="true">✦</span> Free delivery over ₹499
          </div>
          <div className="hero-actions">
            <Link className="primary-link" to="/menu">Explore Our Menu <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <div className="welcome-photo">
          <img
            className="hero-platter-image"
            src={heroPlatterImage}
            alt="A wooden platter with steamed and fried momos, cheesy pizza, a burger, and golden fries"
            loading="eager"
            decoding="async"
          />
        </div>
      </section>

      {offers.some((offer) => offer.active) && (
        <section className="home-section offers-section">
          <div className="section-heading">
            <div><p className="eyebrow">A LITTLE EXTRA JOY</p><h2>Offers for your next craving</h2></div>
          </div>
          <div className="offer-grid">
            {offers.filter((offer) => offer.active).slice(0, 2).map((offer) => (
              <article className="store-offer-card" key={offer.id}>
                <span className="store-offer-spark" aria-hidden="true">✦</span>
                <div>
                  <p className="eyebrow">A CRAVEKART TREAT</p>
                  <h3>{offer.label}</h3>
                  <p>Use code <strong>{offer.code}</strong> at checkout in a future full-service experience.</p>
                </div>
                <Link to="/menu" aria-label={`Browse menu for offer ${offer.code}`}>Browse menu <span aria-hidden="true">→</span></Link>
              </article>
            ))}
          </div>
          <p className="offer-demo-note">Offer codes are sample display content and are not applied to demo orders.</p>
        </section>
      )}

      <section className="home-section">
        <div className="section-heading">
          <div><p className="eyebrow">A LITTLE SOMETHING FOR EVERY MOOD</p><h2>Find your favorite</h2></div>
          <Link className="text-link" to="/categories">All categories <span aria-hidden="true">→</span></Link>
        </div>
        {catalogStatus === "ready" && (
          <div className="category-grid category-grid-compact">
            {featuredCategories.map((category) => (
              <Link
                className="category-card"
                key={category.id}
                to={`/menu?category=${encodeURIComponent(category.name)}`}
              >
                <span className="category-symbol" aria-hidden="true">{CATEGORY_DETAILS[category.name]?.symbol ?? "🍽️"}</span>
                <span className="category-card-copy"><strong>{category.name}</strong><small>Explore the menu</small></span>
                <span className="category-arrow" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="home-section">
        <div className="section-heading">
          <div><p className="eyebrow">THE CROWD-PLEASERS</p><h2>Popular right now</h2></div>
          <Link className="text-link" to="/menu">View full menu <span aria-hidden="true">→</span></Link>
        </div>
        <CatalogFeedback status={catalogStatus} error={catalogError} onRetry={onRetry} />
        {catalogStatus === "ready" && (
          featuredFoods.length ? (
            <div className="food-grid">
              {featuredFoods.slice(0, 6).map((food) => <FoodCard key={food.id} food={food} onAdd={onAdd} />)}
            </div>
          ) : <p className="empty-copy">Our menu is being refreshed. Please check back soon.</p>
        )}
      </section>

      {reviewsSlot}
    </main>
  );
}

export function MenuPage({
  foods,
  categories,
  catalogStatus,
  catalogError,
  onRetry,
  onAdd,
}) {
  const FAST_FOOD_CATEGORIES = [
    "Momos", "Pizza", "Burger", "French Fries", "Chowmein", "Spring Rolls",
    "Sandwich", "Cold Drinks", "Potato Specials", "Juices", "Garlic Bread",
    "Pasta", "Chinese Specials", "Snacks",
  ];

  function splitMenu(list) {
    return {
      fastFood: list.filter((food) => FAST_FOOD_CATEGORIES.includes(food.category)),
      dailyMeals: list.filter((food) => !FAST_FOOD_CATEGORIES.includes(food.category)),
    };
  }

  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") ?? "All";
  const query = searchParams.get("search") ?? "";
  const normalizedQuery = query.trim().toLowerCase();
  const visibleFoods = foods.filter((food) => {
    const matchesCategory = activeCategory === "All" || food.category === activeCategory;
    const matchesSearch = `${food.name} ${food.description} ${food.category}`
      .toLowerCase()
      .includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });
  const { fastFood, dailyMeals } = splitMenu(visibleFoods);

  function selectCategory(category) {
    const nextParams = new URLSearchParams(searchParams);
    if (category === "All") nextParams.delete("category");
    else nextParams.set("category", category);
    setSearchParams(nextParams);
  }

  return (
    <main className="page-main">
      <PageIntro
        eyebrow="YOUR STREET FOOD FAVORITES"
        title="The CraveKart menu"
        description="Made with love, full of flavor. Find something delicious for your next meal."
      >
        {catalogStatus === "ready" && (
          <p className="menu-result-count">{visibleFoods.length} {visibleFoods.length === 1 ? "dish" : "dishes"}</p>
        )}
      </PageIntro>
      {catalogStatus === "ready" && (
        <div className="category-list" aria-label="Filter by category">
          <button
            className={`category-button${activeCategory === "All" ? " is-active" : ""}`}
            type="button"
            aria-pressed={activeCategory === "All"}
            onClick={() => selectCategory("All")}
          >
            Everything
          </button>
          {categories.map((category) => (
            <button
              className={`category-button${activeCategory === category.name ? " is-active" : ""}`}
              key={category.id}
              type="button"
              aria-pressed={activeCategory === category.name}
              onClick={() => selectCategory(category.name)}
            >
              {category.name}
            </button>
          ))}
        </div>
      )}
      {catalogStatus !== "ready" ? (
        <CatalogFeedback status={catalogStatus} error={catalogError} onRetry={onRetry} />
      ) : visibleFoods.length ? (
        <>
          {fastFood.length > 0 && (
            <section className="menu-section" aria-label="CraveKart Fast Food">
              <div className="menu-section-heading">
                <h2>CraveKart Fast Food</h2>
                <p>Street favorites, wok-fired and crispy — {fastFood.length} {fastFood.length === 1 ? "dish" : "dishes"}.</p>
              </div>
              <div className="food-grid">
                {fastFood.map((food) => <FoodCard key={food.id} food={food} onAdd={onAdd} />)}
              </div>
            </section>
          )}
          {dailyMeals.length > 0 && (
            <section className="menu-section" aria-label="CraveKart Daily Meals">
              <div className="menu-section-heading">
                <h2>CraveKart Daily Meals</h2>
                <p>Comforting, home-style plates for every day — {dailyMeals.length} {dailyMeals.length === 1 ? "dish" : "dishes"}.</p>
              </div>
              <div className="food-grid">
                {dailyMeals.map((food) => <FoodCard key={food.id} food={food} onAdd={onAdd} />)}
              </div>
            </section>
          )}
        </>
      ) : (
        <div className="empty-state">
          <span aria-hidden="true">⌕</span>
          <h2>No dishes found</h2>
          <p>Try a different search or browse the full menu.</p>
          <button className="secondary-link" type="button" onClick={() => setSearchParams({})}>Clear filters</button>
        </div>
      )}
    </main>
  );
}

export function CategoriesPage({
  foods,
  categories,
  catalogStatus,
  catalogError,
  onRetry,
}) {
  return (
    <main className="page-main">
      <PageIntro
        eyebrow="PICK YOUR KIND OF DELICIOUS"
        title="Browse categories"
        description="Explore the flavors you love, from crispy street snacks to comforting pasta."
      />
      {catalogStatus !== "ready" ? (
        <CatalogFeedback status={catalogStatus} error={catalogError} onRetry={onRetry} />
      ) : (
        <div className="category-grid">
          {categories.map((category) => {
            const count = foods.filter((food) => food.category === category.name).length;
            const details = CATEGORY_DETAILS[category.name];
            return (
              <Link
                className="category-tile"
                key={category.id}
                to={`/menu?category=${encodeURIComponent(category.name)}`}
              >
                <img src={category.image} alt="" loading="lazy" />
                <span className="category-tile-shade" />
                <span className="category-tile-symbol" aria-hidden="true">{details?.symbol ?? "🍽️"}</span>
                <span className="category-tile-copy">
                  <strong>{category.name}</strong>
                  <small>{details?.description ?? category.description}</small>
                  <small>{count} {count === 1 ? "dish" : "dishes"} <span aria-hidden="true">→</span></small>
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </main>
  );
}

export function FoodDetailsPage({
  foods,
  catalogStatus,
  catalogError,
  onRetry,
  onAdd,
}) {
  const { foodId } = useParams();
  const [quantity, setQuantity] = useState(1);
  const food = foods.find((item) => String(item.id) === foodId);

  if (catalogStatus !== "ready") {
    return (
      <main className="page-main">
        <CatalogFeedback status={catalogStatus} error={catalogError} onRetry={onRetry} />
      </main>
    );
  }
  if (!food) return <Navigate to="/not-found" replace />;

  return (
    <main className="page-main">
      <div className="breadcrumbs">
        <Link to="/menu">Menu</Link><span aria-hidden="true">/</span>
        <Link to={`/menu?category=${encodeURIComponent(food.category)}`}>{food.category}</Link>
        <span aria-hidden="true">/</span><span>{food.name}</span>
      </div>
      <section className="food-detail">
        <div className="food-detail-image-wrap">
          <img className="food-detail-image" src={foodImageUrl(food.image, 1000)} alt={food.name} />
          {food.tag && <span className="food-tag">{food.tag}</span>}
        </div>
        <div className="food-detail-copy">
          <p className="eyebrow">{food.category.toUpperCase()}</p>
          <h1>{food.name}</h1>
          <div className="detail-meta"><span>★ {food.rating}</span><span>◷ Ready in {food.time}</span></div>
          <p className="food-detail-description">{food.description} — prepared fresh and served with the flavors you crave.</p>
          <strong className="detail-price">{formatPrice(food.price)}</strong>
          <div className="detail-actions">
            <div className="detail-quantity" aria-label="Select quantity">
              <button type="button" onClick={() => setQuantity((current) => Math.max(1, current - 1))} aria-label="Decrease quantity">−</button>
              <span>{quantity}</span>
              <button type="button" onClick={() => setQuantity((current) => current + 1)} aria-label="Increase quantity">+</button>
            </div>
            <button className="primary-link detail-add" type="button" onClick={() => onAdd(food, quantity)}>
              Add to cart · {formatPrice(food.price * quantity)}
            </button>
          </div>
          <p className="detail-note">Free delivery on orders of ₹499 or more.</p>
        </div>
      </section>
    </main>
  );
}

export function NotFoundPage() {
  return (
    <main className="page-main not-found">
      <p className="eyebrow">OOPS, WRONG TURN</p>
      <h1>We couldn't find that page.</h1>
      <p>Let's get you back to something delicious.</p>
      <Link className="primary-link" to="/menu">Explore the menu <span aria-hidden="true">→</span></Link>
    </main>
  );
}
