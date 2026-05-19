# 🍜 FoodRush v2.0 — Full-Stack Food Delivery Website

## ✨ What's Included

| Feature | Details |
|---------|---------|
| 🔐 Login / Register | Works out of the box (localStorage auth) |
| 🏠 Home Page | 12 dishes, real photos, search, filter, sort, grid/list toggle |
| 📢 Promo Banners | Auto-rotating 3-banner slider |
| ❤️ Wishlist | Add/remove, localStorage persisted |
| 🛒 Smart Cart | Qty controls, promo codes, bill summary |
| 💳 Razorpay | Online payment integration |
| 💵 COD | Cash on Delivery option |
| 📱 UPI | GPay/PhonePe option |
| 📖 Recipe Viewer | Step-by-step with progress bar |
| ⭐ Reviews | Customer reviews on detail page |
| 🎯 Order Tracker | Live animated tracking after order |
| 🦶 Footer | Newsletter, payment badges, contact info |

---

## 🚀 QUICK START (3 commands)

```powershell
cd C:\wamp64\www\foodrush\frontend
npm install --legacy-peer-deps
npm start
```

The website opens at **http://localhost:3000** ✅

> **Note:** The website works fully WITHOUT a PHP backend.
> Login, cart, wishlist, and orders all work using localStorage.
> Connect the PHP backend later for a real database.

---

## 💳 Razorpay Setup

1. Sign up at https://razorpay.com
2. Get your **Test API Key** from Dashboard → Settings → API Keys
3. Open `src/components/CartPanel.js`
4. Replace this line:
   ```js
   const RAZORPAY_KEY = 'rzp_test_YourKeyHere';
   ```
   with your actual key:
   ```js
   const RAZORPAY_KEY = 'rzp_test_xxxxxxxxxxxxxxxxxx';
   ```
5. Save and restart — Razorpay payments will work!

---

## 📁 Project Structure

```
foodrush/
├── frontend/
│   ├── public/
│   │   └── index.html          ← Razorpay script loaded here
│   ├── src/
│   │   ├── App.js              ← Routes
│   │   ├── index.js
│   │   ├── pages/
│   │   │   ├── LoginPage.js    ← Login + Register
│   │   │   ├── HomePage.js     ← Menu, search, filter (12 dishes)
│   │   │   ├── FoodDetailPage.js ← Detail, recipe, reviews
│   │   │   └── OrderSuccessPage.js ← Order tracker
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── CartPanel.js    ← Cart + Razorpay + COD + UPI
│   │   │   ├── WishlistPanel.js
│   │   │   ├── Footer.js       ← Newsletter + payment badges
│   │   │   └── Notification.js
│   │   ├── context/
│   │   │   ├── AuthContext.js
│   │   │   └── CartContext.js
│   │   └── services/
│   │       └── api.js          ← PHP API calls (optional)
│   └── package.json
│
└── backend/                    ← Optional PHP + MySQL backend
    ├── api/
    │   ├── auth.php
    │   ├── foods.php
    │   ├── wishlist.php
    │   └── orders.php
    └── config/
        ├── db.php
        ├── cors.php
        └── database.sql
```

---

## 🛠 Fix NODE_OPTIONS Error (if needed)

If you see `ERR_OSSL_EVP_UNSUPPORTED`, run:

```powershell
$env:NODE_OPTIONS="--openssl-legacy-provider"
npm start
```

Or it's already fixed in `package.json` scripts automatically.

---

## 🎨 Promo Codes (for testing)

| Code | Discount |
|------|----------|
| FOODRUSH50 | 50% off |
| WELCOME20 | 20% off |
| SAVE10 | 10% off |

---

Made with ❤️ in Chennai | FoodRush v2.0
