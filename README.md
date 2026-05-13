# 🛍️ ShopNest — Premium E-Commerce Platform

A full-stack e-commerce application built with the **MERN stack** (MongoDB, Express.js, React/Next.js, Node.js) featuring a cinematic dark-themed UI with glassmorphism design, JWT authentication, Razorpay payment integration, and a complete shopping experience.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![Express.js](https://img.shields.io/badge/Express.js-5-000?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-9-47A248?logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue)

---

## ✨ Features

### 🛒 Shopping Experience
- **Product Catalog** — Browse 12+ products across 6 categories with images from Unsplash
- **Advanced Filtering** — Filter by category, brand, price range, and ratings
- **Search** — Full-text search across product names, descriptions, and tags
- **Sorting** — Sort by price, rating, newest, or name
- **Pagination** — Efficient server-side pagination
- **Flash Sales** — Time-limited deals with special pricing
- **Wishlist** — Save products for later (requires auth)

### 🔐 Authentication
- **JWT Authentication** — Secure token-based auth with 7-day expiry
- **Registration & Login** — Full auth flow with password hashing (bcrypt)
- **Protected Routes** — Middleware-guarded API endpoints
- **Profile Management** — Update name, phone, and password

### 🛒 Cart & Checkout
- **Client-Side Cart** — Persistent cart using localStorage
- **GST Calculation** — 18% GST auto-calculated
- **Free Shipping** — On orders above ₹500
- **Multi-Step Checkout** — Shipping → Payment → Review
- **Razorpay Integration** — UPI, Cards, Net Banking (configurable)
- **Cash on Delivery** — Alternative payment option

### 📊 User Dashboard
- **Profile Editing** — Update personal information
- **Order History** — View past orders with status tracking
- **Settings** — Notification and display preferences

### 🎨 Design
- **Dark Theme** — Premium dark UI with glassmorphism effects
- **Responsive** — Fully responsive across all devices
- **Animations** — Smooth transitions, staggered loading, hover effects
- **Loading Skeletons** — Shimmer loading states for better UX
- **Inter Font** — Clean, modern typography

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| **Backend** | Express.js 5, Node.js |
| **Database** | MongoDB with Mongoose 9 |
| **Auth** | JWT (jsonwebtoken), bcryptjs |
| **Payments** | Razorpay SDK |
| **HTTP Client** | Axios |
| **Styling** | Tailwind CSS 4 + Custom CSS (glassmorphism) |

---

## 📁 Project Structure

```
shopnest/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js   # Auth logic
│   │   ├── orderController.js  # Order + Razorpay logic
│   │   └── productController.js # Product CRUD + search
│   ├── middleware/
│   │   ├── auth.js             # JWT verification
│   │   └── errorHandler.js     # Global error handler
│   ├── models/
│   │   ├── User.js             # User schema
│   │   ├── Product.js          # Product + reviews schema
│   │   └── Order.js            # Order schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── orderRoutes.js
│   │   └── productRoutes.js
│   ├── utils/
│   │   └── tokenHelper.js      # JWT token generation
│   ├── seed.js                 # Database seeder
│   ├── server.js               # Express server entry
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx         # Home page
│   │   │   ├── globals.css      # Design system + animations
│   │   │   ├── layout.tsx       # Root layout
│   │   │   ├── products/        # Products listing + detail
│   │   │   ├── cart/            # Shopping cart
│   │   │   ├── checkout/        # Multi-step checkout
│   │   │   ├── login/           # Sign in
│   │   │   ├── register/        # Sign up
│   │   │   ├── dashboard/       # User dashboard
│   │   │   └── wishlist/        # Wishlist
│   │   ├── components/
│   │   │   ├── Navbar.tsx       # Navigation bar
│   │   │   ├── Footer.tsx       # Footer
│   │   │   ├── ProductCard.tsx  # Product card component
│   │   │   └── ClientLayout.tsx # Client-side layout wrapper
│   │   ├── context/
│   │   │   ├── AuthContext.tsx   # Authentication state
│   │   │   └── CartContext.tsx   # Cart state
│   │   └── lib/
│   │       └── api.ts           # Axios API client
│   └── package.json
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ 
- **MongoDB** running locally or a MongoDB Atlas URI
- **Git**

### 1. Clone the Repository

```bash
git clone https://github.com/Ravindrapremchandbawankule/shopnest.git
cd shopnest
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/shopnest
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

Seed the database:

```bash
npm run seed
```

Start the backend:

```bash
npm start
```

### 3. Setup Frontend

```bash
cd frontend
npm install
```

Create a `.env.local` file in `frontend/`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

### 4. Open the App

Visit **http://localhost:3000** in your browser.

**Demo Credentials:**
- User: `john@example.com` / `password123`
- Admin: `admin@shopnest.com` / `admin123`

---

## 📡 API Endpoints

### Auth (`/api/auth`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/register` | Public | Create account |
| POST | `/login` | Public | Sign in |
| GET | `/me` | Private | Get profile |
| PUT | `/profile` | Private | Update profile |
| PUT | `/password` | Private | Change password |
| POST | `/logout` | Private | Sign out |
| PUT | `/wishlist/:id` | Private | Toggle wishlist |

### Products (`/api/products`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/` | Public | List all (filter/sort/paginate) |
| GET | `/:id` | Public | Get single product |
| GET | `/categories` | Public | Get categories |
| GET | `/:id/related` | Public | Related products |
| POST | `/:id/reviews` | Private | Add review |

### Orders (`/api/orders`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/` | Private | Create order |
| POST | `/razorpay` | Private | Create Razorpay order |
| POST | `/verify-payment` | Private | Verify payment |
| GET | `/my-orders` | Private | User's orders |
| GET | `/:id` | Private | Order details |

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

**Built with ❤️ by [Ravindra Bawankule](https://github.com/Ravindrapremchandbawankule)**
