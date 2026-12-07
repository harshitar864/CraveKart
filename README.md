# CraveKart by Harshita

CraveKart is being upgraded in phases. The existing standalone website at the repository root (`index.html` and `style.css`) is preserved unchanged. The React application lives in `client/`; the Express API and MongoDB models live in `server/`.

## Requirements

- Node.js 20 or newer
- npm
- A MongoDB Atlas cluster and connection URI for running the API

## Run the React client

```powershell
cd client
npm install
npm run dev
```

The client includes Home, Menu, Categories, Food Details, Cart, Checkout, Payment Method, Order Tracking, Login, Signup, and Profile routes. The catalog, customer authentication, order creation, and order history use the API. The cart and bearer-token session remain in memory; signing out or reloading clears them.

Configure the API URL for the client:

```powershell
Copy-Item .env.example .env
```

The local default is `http://localhost:4000/api`.

To check the client:

```powershell
npm run lint
npm run build
```

## Configure and run the API

```powershell
cd server
npm install
Copy-Item .env.example .env
```

Edit `server/.env` and set:

- `MONGODB_URI` to your MongoDB Atlas connection URI.
- `JWT_SECRET` to a private random value of at least 32 characters. For example, generate one locally with `node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"`.
- `CLIENT_ORIGINS` to a comma-separated allowlist of client origins. For local development, use `http://localhost:5173`.
- `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` only when creating the first administrator. Admin passwords must be at least 12 characters.

Never commit `.env` or place database credentials or signing secrets in the client. The root `.gitignore` excludes environment files while allowing `.env.example`.

Create the initial admin account from the server directory, then start the API:

```powershell
npm run seed:catalog
npm run seed:admin
npm run dev
```

`seed:catalog` adds the existing menu and categories to MongoDB without overwriting existing records. The API listens on port `4000` by default. `TRUST_PROXY` defaults to `0`; set it to `1` only when the server is behind the expected trusted reverse proxy.

## Current API surface

- `GET /api/health` — API health response.
- `POST /api/auth/signup` — validate and create a customer account.
- `POST /api/auth/login` — customer login.
- `GET /api/auth/me` — authenticated customer profile.
- `POST /api/admin/auth/login` — administrator login; there is no public admin signup endpoint.
- `GET /api/admin/auth/me` — active administrator profile, protected by a role check.
- `GET /api/products` and `GET /api/products/:productId` — available catalog items.
- `GET /api/categories` — active categories.
- `POST /api/orders` — create an authenticated customer order; the server calculates prices and stores a pending payment record.
- `GET /api/orders/mine` and `GET /api/orders/:orderId` — authenticated customer's own order history and tracking data.

Authentication uses short-lived bearer JWTs, bcrypt password hashes, request validation, and rate-limited login/signup routes. Tokens are held in React memory rather than browser storage. The server defines MongoDB models for users, admins, products, categories, orders, payments, coupons, and reviews. Admin CRUD and management APIs are not implemented yet.

The payment screen records either cash on delivery or a manual/offline method as pending. There is no payment gateway integration or real payment processing. Orders start as pending; admin-driven status updates are planned for a later phase.

MongoDB Atlas connectivity and database-backed flows require your own `server/.env` and were not tested without an Atlas URI.

Run backend tests from `server/`:

```powershell
npm test
```

## Deployment status

Vercel/Render configuration and production deployment are deferred until the remaining customer and admin features are implemented and tested. No deployment has been performed.
