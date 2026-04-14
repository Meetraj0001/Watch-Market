# Michael Kros — MERN luxury timepieces

Full-stack demo: React (Vite) + Express + MongoDB with JWT authentication (HS256, 7-day expiry) and bcrypt password hashing (12 rounds).

## Prerequisites

- **Node.js** 18+ (includes `npm`)
- **MongoDB** running locally (`mongodb://127.0.0.1:27017`) **or** a [MongoDB Atlas](https://www.mongodb.com/atlas) connection string

## Quick start

1. **Install dependencies** (from project root `michael-kros-mern`):

   ```bash
   npm run install:all
   ```

2. **Configure the API** — copy the example env file and edit if needed:

   ```bash
   cd server
   copy .env.example .env
   ```

   On macOS/Linux use `cp .env.example .env`.

   Set `MONGODB_URI` to your database URL and `JWT_SECRET` to a long random string (at least 16 characters).

3. **Download product & page images** (into `client/public/images/`):

   ```bash
   npm run images
   ```

4. **Seed the database** (creates 15 products with prices in **INR**, admin user, and demo customer):

   ```bash
   npm run seed
   ```

   Default accounts after seed:

   - **Admin:** `admin@michaelkros.com` / `Admin123!@#`
   - **Demo user:** `demo@example.com` / `User123456!`

5. **Run app in development** — from the **project root**:

   ```bash
   npm run dev
   ```

   - Storefront: [http://localhost:5173](http://localhost:5173)
   - API: [http://localhost:5000](http://localhost:5000)
   - Health: [http://localhost:5000/api/health](http://localhost:5000/api/health)

## Production build

```bash
cd client && npm run build
```

Serve `client/dist` with any static host and point `CLIENT_ORIGIN` at that URL. Run the API with `cd server && npm start` and set `NODE_ENV=production` plus secure `JWT_SECRET` and MongoDB URI.

## Images

All JPEGs for the hero, About page, and each seeded product live in `client/public/images/`. Regenerate them anytime with **`npm run images`** (requires network). The script retries alternate Unsplash URLs and skips tiny error responses. If a file is still missing, the UI shows `placeholder.svg` via `SafeImage`.

## API summary

| Area | Method | Path | Auth |
|------|--------|------|------|
| Register | POST | `/api/auth/register` | No |
| Login | POST | `/api/auth/login` | No |
| Current user | GET | `/api/auth/me` | JWT |
| Products | GET | `/api/products` | No |
| Contact | POST | `/api/contact` | No |
| Create order | POST | `/api/orders` | JWT |
| My orders | GET | `/api/orders/my` | JWT |
| Admin stats, meta, orders, products | Various | `/api/admin/*` | JWT + admin role |
