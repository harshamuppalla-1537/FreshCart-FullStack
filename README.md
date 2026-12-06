# 🛒 FreshCart – Full Stack Grocery Delivery Application
<img width="1920" height="1080" alt="Screenshot 2026-12-06 131418" src="https://github.com/user-attachments/assets/f761e3ad-458c-46be-9539-948d3f14f96c" />
<img width="1920" height="1080" alt="Screenshot 2026-12-06 131516" src="https://github.com/user-attachments/assets/a67336a8-2ba4-4e45-abb7-a5b820e58dd0" />


FreshCart is a full-stack online grocery shopping web application inspired by Instacart. It provides users with a convenient platform to browse grocery products, add products to their shopping cart, and place orders online.

The application is developed using HTML, CSS, JavaScript, Node.js, Express.js and Supabase. It includes a REST API backend and a PostgreSQL database for managing products, customer orders and order items.

## 🌐 Live Deployment

| Component | Deployment URL |
|---|---|
| Frontend (Vercel) | https://freshcart-fullstack-frontend.vercel.app/ ||
| Backend Health Check | https://freshcart-fullstack.onrender.com/api/health |

**Live Application:** https://freshcart-fullstack-frontend.vercel.app/

## ✨ Features

- Clean and responsive user interface.
- Browse available grocery products.
- Product categories.
- Add products to shopping cart.
- Increase or decrease product quantities.
- Automatic cart total calculation.
- Customer name and delivery address collection.
- Place grocery orders.
- Product availability validation.
- Stock quantity validation.
- Automatic order total calculation.
- Store customer orders in Supabase.
- Store individual order items.
- Retrieve order details using order ID.
- Backend API integration.

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js
- REST API
- CORS
- dotenv

### Database
- Supabase
- PostgreSQL

### Deployment and Development Tools
- Git
- GitHub
- Vercel
- Render
- Visual Studio Code
- npm

## 📂 Project Structure

```text
Instacart_FullStack_Project/
│
├── frontend/
│   ├── index.html
│   ├── app.js
│   ├── config.js
│   └── style.css
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── products.js
│   │   │   └── orders.js
│   │   │
│   │   ├── supabase.js
│   │   └── server.js
│   │
│   ├── package.json
│   └── .env
│
└── README.md
```

## 🔗 Backend API Endpoints

**Base URL:**

https://freshcart-fullstack.onrender.com

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend status |
| GET | `/api/products` | Retrieve grocery products |
| POST | `/api/orders` | Create a new order |
| GET | `/api/orders/:id` | Retrieve order details |

## 🗄️ Database Structure

The application uses Supabase PostgreSQL for storing and managing application data.

### 1. Products Table

Stores grocery product information.

- Product ID
- Product Name
- Price
- Stock
- Active Status

### 2. Orders Table

Stores customer order information.

- Order ID
- Customer Name
- Delivery Address
- Total Amount
- Order Status

### 3. Order Items Table

Stores individual products associated with each order.

- Order Item ID
- Order ID
- Product ID
- Product Name
- Quantity
- Unit Price
- Line Total

## ⚙️ Installation and Setup

### Prerequisites

- Node.js installed
- npm installed
- Git installed
- Supabase account

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Navigate to the Project Folder

```bash
cd Instacart_FullStack_Project
```

### Step 3: Navigate to the Backend Folder

```bash
cd backend
```

### Step 4: Install Dependencies

```bash
npm install
```

### Step 5: Configure Environment Variables

Create a `.env` file inside the backend folder.

Add your own Supabase credentials:

```env
PORT=5000
SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
SUPABASE_SERVICE_ROLE_KEY=YOUR_SUPABASE_SECRET_KEY
```

**Important:** Never upload your `.env` file or Supabase service-role secret key to GitHub.

### Step 6: Start the Backend Server

```bash
npm run dev
```

The backend server runs locally at:

http://localhost:5000

### Step 7: Test Backend

Open the following endpoint:

http://localhost:5000/api/health

Expected response:

```json
{
  "status": "ok",
  "service": "FreshCart API"
}
```

## 🔄 Application Workflow

1. The user opens the FreshCart website.
2. The frontend requests grocery products from the backend.
3. The backend retrieves product information from Supabase.
4. The user browses products and adds items to the cart.
5. The user enters customer and delivery details.
6. The backend validates product availability and quantities.
7. The backend calculates the total order amount.
8. The order information is stored in the Supabase Orders table.
9. Individual product details are stored in the Order Items table.
10. The user receives an order confirmation.

## 🚀 Deployment Architecture

FreshCart uses three platforms for deployment and database management.

### Frontend – Vercel

The frontend application is hosted on Vercel.

Live URL: https://freshcart-fullstack-frontend.vercel.app/

### Backend – Render

The Node.js and Express.js backend is deployed on Render.

Backend URL: https://freshcart-fullstack.onrender.com

### Database – Supabase

Supabase PostgreSQL manages products, customer orders and order items.

## 🔮 Future Enhancements

- User registration and login.
- Secure user authentication.
- Online payment integration.
- Order tracking system.
- Admin dashboard.
- Product search and filtering.
- Customer order history.
- Delivery status management.
- Product reviews and ratings.

## 🎯 Project Objective

The main objective of FreshCart is to develop a real-world full-stack grocery shopping application that demonstrates frontend development, backend API development, database integration and cloud deployment.

## 👨‍💻 Project Details

| Category | Details |
|---|---|
| Project Name | FreshCart |
| Project Category | Full Stack Web Development |
| Application Type | Online Grocery Shopping and Ordering System |
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | Supabase PostgreSQL |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| Project Purpose | Academic / College Project |

---

## ⭐ Conclusion

FreshCart demonstrates the integration of frontend technologies, backend development, REST APIs and cloud database management to create a functional online grocery shopping application.

**FreshCart – Fresh Groceries, Delivered to Your Doorstep! 🛒**
