# ShopSphere Mini E-commerce

Vite + React + TypeScript + Tailwind demo implementing a small e-commerce flow with cart context and localStorage persistence.

Quick start:

```bash
cd "D:/mini project/react-shopsphere"
npm install
npm run dev
```

Pages:
- `/login` — login form
- `/` — product catalog
- `/product/:id` — product detail
- `/cart` — cart
- `/checkout` — checkout
- `/order-success/:id` — confirmation
- `/admin` — add/view products (in-memory)

Notes:
- Cart stored in `localStorage` under `shop_cart`.
- Minimal styling with Tailwind.
