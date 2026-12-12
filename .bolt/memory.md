# Project memory

## Product intent & audience

- **CraveKart** — food ordering web app (client-side demo flow, in-memory data; no backend wired into client yet; `server/` is a separate Express app not called by the demo flow).
- Audience: everyday Indian food customers — home-style meals (dosa, idli, paneer roll) plus street/fast food (momos, pizza, burgers, fries, noodles).
- Tagline: "Ghar jaisa swaad, har roz" — echoed on hero and Thank You page.
- No fake content allowed: reviews must come only from real in-app submissions; order statuses must reflect actual state — no seeded/fake data.

## Brand personality & voice

- Warm, homely, premium-casual; friendly appreciation tone post-order.
- Order tracking rewritten to use human, customer-friendly language instead of bare/admin status labels.

## Visual design & UX direction

- Premium lavender + cream theme: cream backgrounds, lavender/deep-plum accents, purple-gradient brand assets; custom kart logo emblem. New styles appended to `App.css` via CSS variables — new features must match this theme.
- Floating WhatsApp support button on all customer pages via `WhatsAppFab` in `StoreLayout`; currently a **disabled, muted gray-green "WhatsApp — coming soon" state** (non-clickable, opens no chat). When the official business number is provided, it activates with a pre-filled "I'd like to place an order" message in a new tab — no chat-flow rebuild needed.
- Reviews section on Home with live average score; empty state shows an honest "be the first reviewer" message (starts empty by design).
- Tracking page: friendlier empty/not-found screen with quick links home/menu.

## Decisions, constraints & rationale

- **Do not delete or break existing features** — cart, checkout, admin panel, sign in/sign up, tracking all preserved; changes are redesign + additive screens.
- **Connected screens**: Welcome (redesigned hero, "Explore Our Menu" → menu), Menu (split into "CraveKart Fast Food" and "CraveKart Daily Meals"; names/photos/prices/sizes/Add to Cart unchanged; filters + search span both), Thank You (`/thank-you` after payment; order number, total, pop-in check, "Order Again" resets cart, tracking link).
- **New features added**:
  - **Daily Meal Schedule** (`Meal Schedule` page, linked in nav + footer): pick a real Daily Meals dish, Lunch/Dinner slot, optional note (e.g. "less spicy") per weekday; saved on-device (localStorage-style persistence).
  - **Reviews & Ratings**: Home section; signed-in customers submit dish + star rating + text; only genuine device-local submissions shown.
  - **Order Tracking**: `orders/:id` rewritten customer-friendly; no sign-in required to check a delivery; fixed Thank You link so missing order data can't produce an empty path.
- **WhatsApp number policy (user-mandated)**: never use demo, random, or placeholder phone numbers. The button stays disabled until the user supplies their official business number.
- Architecture: routes in `client/src/App.jsx`, shared `StoreLayout` + cart drawer, cart in React state in `AppContent`, admin gated by demo sign-in, data from `client/src/data/demoData.js`.
- Fixed a broken closing-tag typo encountered in a schedule-related file.
- Verification habit: reinstall deps in `client/` (they can reset) and ensure a clean build after changes.

## Open questions & assumptions

- Official WhatsApp business number not yet provided — button remains disabled until then.
- No Supabase/client-backend integration; meal schedules and reviews persist only on-device.
- Payment flow is demo-level; real gateway integration unaddressed.
- Admin/auth remain on demo sign-in; production auth unresolved.
- Review data, like orders, is not shared across devices or users — acceptable until a backend exists.