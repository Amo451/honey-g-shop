# Honey G Home & Comfort — Website

## 🚀 Deploy to Vercel (Free)

1. Create a free account at [vercel.com](https://vercel.com)
2. Install Vercel CLI: `npm i -g vercel`
3. In this folder, run: `vercel`
4. Follow the prompts — your site goes live in under 60 seconds!

**Or drag-and-drop:** Go to vercel.com/new → drag this entire folder → deployed!

---

## 💳 Activate M-Pesa Payments

1. Sign up at [developer.safaricom.co.ke](https://developer.safaricom.co.ke)
2. Create an app and get your **Consumer Key & Secret**
3. Set up a small backend (Node.js/Python) to handle STK Push calls
4. OR use **IntaSend** (intasend.com) — Kenya-based, much simpler to set up
5. Replace the `payWithMpesa()` function in `app.js` with your API call

---

## 💳 Activate Paystack (Card Payments)

1. Sign up at [paystack.com](https://paystack.com)
2. Get your **Public Key** from the dashboard
3. In `index.html`, add before `</head>`:
   ```html
   <script src="https://js.paystack.co/v1/inline.js"></script>
   ```
4. In `app.js`, replace `pk_test_YOUR_PAYSTACK_PUBLIC_KEY_HERE` with your real key
5. That's it — card payments now work!

---

## 🛍️ Managing Your Catalogue

1. Go to the bottom of your website
2. Click **Seller Login** in the nav
3. Enter password: `honeygadmin` (change this in `app.js` → `ADMIN_PASS`)
4. Add/edit/delete products from the dashboard
5. Products save automatically in the browser (localStorage)

> **Note:** For a production store with many sellers/devices, upgrade to a backend database (Firebase, Supabase, or PlanetScale — all have generous free tiers).

---

## ⚡ Traffic & Vercel Free Tier

Yes! Vercel's free Hobby plan can handle:
- **100GB bandwidth/month** — enough for thousands of visitors
- **Global CDN** — fast loading worldwide
- **Unlimited static deployments**

For very high traffic (10,000+ daily visitors), upgrade to Vercel Pro ($20/mo) or add Cloudflare (free) in front for unlimited caching.

---

## 📁 File Structure

```
honey-g-shop/
├── index.html       — Main website
├── style.css        — All styling
├── products.js      — Default product catalogue
├── app.js           — Cart, admin, payments
├── vercel.json      — Deployment config
└── README.md        — This file
```
