# DAS Auto Backend Integration Package

This workspace now contains a ready-to-run Node/Express backend inside `backend/`.

## Important note about the provided GitHub repository

The repository at `https://github.com/mustafaelsolia/das_auto_part_b` is currently public but empty. The GitHub API reports `default_branch: main` and `"This repository is empty."` for the contents endpoint, so there was no existing frontend source to clone, inspect, or patch.

Because of that:

- no frontend pages/forms/API calls could be analyzed from source
- no existing login page or "Create new account" link file existed to fix
- the backend below was designed as a clean graduation-project-ready API package that a frontend can integrate with immediately

## Backend stack

- Express
- lowdb JSON persistence
- bcryptjs password hashing
- JWT authentication
- morgan HTTP logging
- small custom app logger
- CORS
- dotenv
- zod validation
- Stripe test-mode integration with mock fallback for secret-free local demos

## Project structure

- `backend/src/routes` API endpoints
- `backend/src/lib/db.js` lowdb persistence
- `backend/src/data/seedProducts.js` seeded products
- `backend/.env.example` environment template

## Setup

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

If PowerShell blocks `npm`, use:

```powershell
cmd /c npm install
cmd /c npm run dev
```

## Environment variables

Use `backend/.env.example` as the template.

Key values:

- `PORT=4000`
- `JWT_SECRET=replace_with_a_long_random_secret`
- `CORS_ORIGIN=http://localhost:3000`
- `PAYMENT_MODE=mock`
- `STRIPE_SECRET_KEY=sk_test_your_test_key_here`
- `SERVE_FRONTEND=false`

## Seeding

The app auto-creates and seeds the JSON database on first run.

To reset and reseed:

```bash
cd backend
npm run seed
```

## Implemented endpoints

### Auth

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`

### Products

- `GET /api/products`
- `GET /api/products/:id`

### Cart

- `GET /api/cart`
- `POST /api/cart`
- `PUT /api/cart`
- `DELETE /api/cart`

### Orders

- `POST /api/orders`
- `GET /api/orders`

### Payment

- `POST /api/payment/checkout`

### Utility

- `GET /api/health`

## Expected request and response shapes

### `POST /api/auth/signup`

Request:

```json
{
  "name": "Mustafa Solia",
  "email": "mustafa@example.com",
  "password": "secret123"
}
```

Response:

```json
{
  "message": "Account created successfully.",
  "token": "jwt",
  "user": {
    "id": "uuid",
    "name": "Mustafa Solia",
    "email": "mustafa@example.com"
  }
}
```

### `POST /api/auth/login`

Request:

```json
{
  "email": "mustafa@example.com",
  "password": "secret123"
}
```

### `POST /api/cart`

Request:

```json
{
  "productId": "brake-pad-set",
  "quantity": 2
}
```

Response:

```json
{
  "items": [
    {
      "productId": "brake-pad-set",
      "name": "Premium Brake Pad Set",
      "price": 79.99,
      "quantity": 2,
      "image": "/images/products/brake-pad-set.jpg",
      "subtotal": 159.98
    }
  ],
  "summary": {
    "totalItems": 2,
    "totalAmount": 159.98
  }
}
```

### `POST /api/orders`

Request:

```json
{
  "shippingAddress": {
    "fullName": "Mustafa Solia",
    "phone": "0100000000",
    "city": "Cairo",
    "addressLine1": "Nasr City"
  },
  "paymentMethod": "stripe"
}
```

## Payment gateway

Recommended graduation-project setup:

- Use Stripe test mode
- Put your Stripe **test** secret key in `.env`
- Test card: `4242 4242 4242 4242`

For secret-free local demos, the backend defaults to `PAYMENT_MODE=mock` and returns a mock checkout payload while preserving the same endpoint contract. To create real Stripe test PaymentIntents, set:

```env
PAYMENT_MODE=stripe
STRIPE_SECRET_KEY=sk_test_...
```

## How to combine with the frontend

### Option A — Serve frontend statically from Express

Recommended for the graduation project.

Why this is the best option:

- simplest deployment story
- one server and one port
- no separate CORS debugging
- easiest for graders and demos
- backend can serve `index.html` plus API together

How:

1. Build your frontend into a static folder.
2. Point `FRONTEND_DIST` to that built folder.
3. Set `SERVE_FRONTEND=true`.
4. Start the Express backend.

Example:

```env
SERVE_FRONTEND=true
FRONTEND_DIST=../frontend/dist
```

### Option B — Run frontend and backend separately with CORS

Use this during active frontend development when you want hot reload.

How:

1. Run backend on `http://localhost:4000`
2. Run frontend dev server on `http://localhost:3000` or `http://localhost:5173`
3. Set `CORS_ORIGIN` to your frontend origin
4. Point frontend API requests to `http://localhost:4000/api`

## Local run commands

```powershell
cd backend
cmd /c npm install
copy .env.example .env
cmd /c npm run dev
```

## Verification flow

After startup:

1. `POST /api/auth/signup`
2. `POST /api/auth/login`
3. `GET /api/products`
4. `POST /api/cart`
5. `GET /api/cart`
6. `POST /api/payment/checkout`
7. `POST /api/orders`

## Frontend signup link fix status

Not possible in this workspace because the provided repository contains no frontend files at all. Once the actual frontend source is available, the missing login-to-signup link can be wired without changing the visual style.