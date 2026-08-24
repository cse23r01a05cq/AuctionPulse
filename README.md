# ActionPulse – Smart Multi-Category Online Auction Platform

ActionPulse is a full-stack, production-grade online auction marketplace built with React (Vite), Express.js, MongoDB (Mongoose), JWT Authentication, and Socket.IO real-time bidding updates.

---

## ⚡ Key Features

- **Multi-Category Asset Marketplace**: Browse and filter auctions across Real Estate, Vehicles, Electronics, Home Appliances, Furniture, Collectibles, Fashion, and Other categories.
- **Glassmorphism & 3D Visual Styling**: Dark modern theme with responsive layouts, smooth animations, and glowing UI cards.
- **JWT Authentication & Authorization**: Secure sign up and login with bcrypt password hashing and token protection.
- **Real-Time Bidding**: Socket.IO dynamic bid updates across live cards and auction detail pages without full page reloads.
- **Live Countdown Timers**: Precision time-remaining calculation with automatic expiry and bidding disablement.
- **User Control Dashboard**: Comprehensive analytics (Auctions Created, Active Listings, Total Bids, Auctions Won, Win Success Ratio) and tabbed views.
- **Favorited Watchlist**: Persisted MongoDB watchlist with instant heart toggling on cards.
- **User Profile Management**: View participation stats, member since dates, and edit bio/profile details.
- **In-App Notifications**: Alerts for bid placement, outbid warnings, auction creation, and wins.

---

## 📁 Project Structure

```
ActionPulse/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   ├── server.js
│   ├── seed.js
│   ├── .env
│   └── package.json
│
└── README.md
```

---

## ⚙️ Environment Setup

### 1. Server Configuration (`server/.env`)

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/actionpulse
JWT_SECRET=actionpulse_super_secret_jwt_key_2026
CLIENT_URL=http://localhost:5173
```

### 2. Client Configuration (`client/.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🚀 Installation & Launch Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (Running locally on `mongodb://localhost:27017`)

### Step 1: Install & Seed Server
```bash
cd server
npm install
npm run seed
```

### Step 2: Start Backend Server
```bash
npm run dev
# Server will start on http://localhost:5000
```

### Step 3: Install & Start Frontend Client
In a new terminal window:
```bash
cd client
npm install
npm run dev
# Frontend will start on http://localhost:5173
```

---

## 🔑 Demo Test Credentials

| Email | Password | Role |
| :--- | :--- | :--- |
| `alex@example.com` | `password123` | Collector & Seller |
| `sophia@example.com` | `password123` | Active Bidder |
| `marcus@example.com` | `password123` | Art Trader |

---

## 📡 REST API Summary

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User authentication
- `GET /api/auth/me` - Fetch authenticated user info
- `GET /api/auctions` - List auctions with search, filter, and sort
- `GET /api/auctions/:id` - Fetch single auction details
- `POST /api/auctions` - Create new auction (Auth required)
- `PUT /api/auctions/:id` - Update owned auction (Auth required)
- `DELETE /api/auctions/:id` - Delete owned auction (Auth required)
- `POST /api/bids` - Place a bid (Auth required)
- `GET /api/bids/:auctionId` - Fetch bid history for an auction
- `GET /api/bids/my-bids` - Fetch user's placed bids
- `GET /api/dashboard` - Fetch user analytical statistics
- `GET /api/watchlist` - Fetch saved watchlist auctions
- `POST /api/watchlist/:auctionId` - Add auction to watchlist
- `DELETE /api/watchlist/:auctionId` - Remove auction from watchlist
- `GET /api/notifications` - Fetch user notifications
