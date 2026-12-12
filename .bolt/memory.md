# Project memory

## Product intent & audience

- **CraveKart** — food ordering web app (client-side demo flow, in-memory data; no backend wired into client yet; `server/` is a separate Express app not called by the demo flow).
- Audience: everyday Indian food customers — mix of home-style meals (dosa, idli, paneer roll) and street/fast food (momos, pizza, burgers, fries, noodles).
- Tagline: "Ghar jaisa swaad, har roz" (Hindi, home-style comfort positioning).

## Brand personality & voice

- Warm, homely, premium-casual. Echoes the tagline on key screens (hero, Thank You page) for brand recall.
- Friendly appreciation tone post-order.

## Visual design & UX direction

- **Theme**: premium lavender + cream. Warm cream backgrounds, lavender and deep-plum accents; purple-gradient used in brand assets.
- **Logo**: custom CraveKart emblem — purple-gradient kart mark, unique to the site.
- Typography/spacing follow existing stylesheet conventions (new styles appended to `App.css`; theme via CSS variables).

## Decisions, constraints & rationale

- **Do not delete or break existing features** — cart, checkout, admin panel, sign in/sign up, tracking all preserved. Changes are redesign + new screens only.
- **Three connected screens**:
  1. **Welcome** (`Home` in `StorePages.jsx`): redesigned hero with logo, tagline headline, "Explore Our Menu" button → menu.
  2. **Menu**: split into two distinct sections — "CraveKart Fast Food" and "CraveKart Daily Meals". Food names, photos, prices, size options, Add to Cart unchanged; category filters and search still apply across both sections.
  3. **Thank You** (`/thank-you`, new): shown after successful payment (payment page navigates here instead of tracking page). Shows order number, total, pop-in check mark, "Order Again" button (returns to menu with fresh cart) and order-tracking link. Old tracking page (`/orders/:id`) still reachable from profile.
- **Architecture notes**: routes in `client/src/App.jsx` with shared `StoreLayout` + cart drawer; cart is in-memory React state in `AppContent`; admin routes gated by demo admin sign-in; all data from `client/src/data/demoData.js`.
- Verification step: install deps in `client/` and ensure clean build after changes.

## Open questions & assumptions

- No Supabase/client-backend integration yet — full flow runs on demo data; persistence may be needed later.
- Payment flow appears demo-level; real gateway integration is unaddressed.
- Admin panel and auth remain on demo sign-in; production auth approach unresolved.
- User was shown the plan but skipped explicit approval — confirm no further structural changes without a plan first.