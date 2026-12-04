# Borgs Motorcycle Parts

Website for Borgs Motorcycle Parts & Accessories, Matina Aplaya, Davao City.

**Stack:** Spring Boot 3 (Java 17) + MySQL backend in `backend/`, React (Vite) frontend in `frontend/`. The earlier plain HTML version is kept in `legacy-static/` for reference.

## Workload

| Member | Modules | Where |
|---|---|---|
| Canoy | Home, About Us, Branch Information | `frontend/src/pages/` (replace the placeholders) |
| Go | Product Catalog, Product Details, Shopping Cart | `frontend/src/pages/`, `frontend/src/data/cart.js` |
| Repolidon | Checkout, Order Submission, Order Review | `frontend/src/pages/Checkout.jsx`, `Orders.jsx`, `frontend/src/api/orders.js`, `backend/` (order API) |

## Run it

1. Start MySQL. The database `borgs_motors` is created automatically.
2. Backend (port 8080):
   ```
   cd backend
   $env:DB_USERNAME="root"; $env:DB_PASSWORD="your-password"   # PowerShell
   mvn spring-boot:run
   ```
3. Frontend (port 5173):
   ```
   cd frontend
   npm install
   npm run dev
   ```
4. Open http://localhost:5173. The frontend proxies `/api` to the backend.

Never commit your database password.

## Order API (Repolidon)

| Method | URL | Purpose |
|---|---|---|
| POST | `/api/orders` | Submit an order request |
| GET | `/api/orders` | List all requests, newest first |
| PATCH | `/api/orders/{id}/status` | Set status: NEW, CONTACTED, COMPLETED, CANCELLED |

Create body: `{ customerName, contactNumber, fulfillment: "PICKUP"|"DELIVERY", address, notes, items: [{ productId, name, brand, unitPrice, quantity }] }`

## Shared structures

- Cart item (Go, in `frontend/src/data/cart.js`): `{ id, name, brand, price, qty }`. Go's Add to Cart should call `addToCart(product, qty)`; checkout reads the same cart.
- Brand: red `#E30613`, dark red `#8B0000`, black, charcoal `#2A2A2A`, white. Fonts: Exo 2, Montserrat, Orbitron.

## Git workflow

1. `git checkout main` then `git pull origin main`
2. `git checkout -b feature/<your-module>`
3. Commit small, push often: `git add <files>`, `git commit -m "..."`, `git push -u origin feature/<your-module>`
4. Open a Pull Request into `main` and have a groupmate review it before merging.
