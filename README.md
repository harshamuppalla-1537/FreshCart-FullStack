# FreshCart — Instacart-style Full-Stack Grocery Delivery Project

A college project starter with a separate **frontend**, **Node.js/Express backend**, and **Supabase PostgreSQL database**.

## Features
- Responsive grocery storefront with category filters and product search
- Product catalog loaded from the database through the backend API
- Shopping cart with quantity controls and subtotal
- Demo checkout that creates an order and order items in Supabase
- REST APIs for health, products, and orders

## Project structure
```text
Instacart_FullStack_Project/
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   └── config.js.example
├── backend/
│   ├── src/
│   │   ├── server.js
│   │   ├── supabase.js
│   │   └── routes/
│   │       ├── products.js
│   │       └── orders.js
│   ├── package.json
│   └── .env.example
├── supabase/
│   └── schema.sql
└── README.md
```

## 1. Set up the database
1. Create a project at https://supabase.com/.
2. Open **SQL Editor** in the Supabase dashboard.
3. Open `supabase/schema.sql`, copy all its SQL, paste it into SQL Editor, and click **Run**.
4. In **Project Settings → API**, copy the Project URL and the `service_role` key. Keep the service role key private.

## 2. Configure and run the backend (Windows PowerShell)
Open PowerShell in the project folder and run:

```powershell
cd backend
Copy-Item .env.example .env
notepad .env
```

Replace the values in `.env`:
- `SUPABASE_URL` = `https://YOUR_PROJECT_ID.supabase.co`
- `SUPABASE_SERVICE_ROLE_KEY` = your Supabase `service_role` key
- Keep `PORT=5000`

**Important:** `SUPABASE_URL` is your Supabase project URL. It is NOT `http://localhost:5000/api`. The local API address is only the frontend's `API_BASE_URL`.

Then install and start:

```powershell
npm.cmd install
npm.cmd run dev
```

Expected message: `FreshCart API running at http://localhost:5000`

Test in a browser: `http://localhost:5000/api/health`

If you see `EADDRINUSE`, another backend is already using port 5000. Stop the other terminal with `Ctrl+C`, or change `PORT` in `.env` and `API_BASE_URL` in `frontend/config.js` to the same new port.

## 3. Configure and run the frontend
Open a **second** PowerShell window in the project folder:

```powershell
cd frontend
Copy-Item config.js.example config.js
notepad config.js
```

For this starter, the frontend calls the backend API at `http://localhost:5000/api`. The Supabase URL and anon key fields are included for future client-side auth work; this demo storefront does not need to expose any secret key.

Start the static frontend server:

```powershell
py -m http.server 5500
```

Open `http://localhost:5500`.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check backend status |
| GET | `/api/products` | List active products |
| GET | `/api/products?category=Fruits` | Filter by category |
| GET | `/api/products?search=apple` | Search product names |
| GET | `/api/products/:id` | Get one product |
| POST | `/api/orders` | Create an order with items |
| GET | `/api/orders/:id` | Get an order and its items |

### Example order request
```json
{
  "customer_name": "Demo User",
  "delivery_address": "Chennai, Tamil Nadu",
  "items": [
    { "product_id": "UUID_FROM_PRODUCTS_API", "quantity": 2 }
  ]
}
```

## Database tables
- `products`: grocery catalog, category, price, stock, availability
- `orders`: customer and delivery details, total, order status
- `order_items`: products and quantities belonging to each order

## Important security notes
- Never put the Supabase `service_role` key in frontend files or GitHub.
- `.env` is ignored by Git. Do not upload it.
- This is an educational demo. Production checkout should add authentication, server-side stock locking/transactions, payment integration, delivery tracking, and stricter order access policies.
