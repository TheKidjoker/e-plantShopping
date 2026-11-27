# Paradise Nursery

**Paradise Nursery** is an online plant shop built as a React shopping cart application (project name: `e-plantShopping`).

Shoppers land on the Paradise Nursery home page, click **Get Started**, browse houseplants grouped by category, and manage their selections in a shopping cart.

## Features

- **Landing page** with the company name, a short description, a background image, and a "Get Started" button
- **About Us** section describing the company
- **Product listing page** with 18 unique houseplants in three categories (Air Purifying, Aromatic Fragrant, Low Maintenance), each shown with a thumbnail, name, description, and price
- **Add to Cart** buttons that add the plant, disable themselves once the plant is in the cart, and update the cart icon count
- **Navbar** on the product listing and cart pages with links to Home, Plants, and Cart, plus a cart icon showing the total number of items
- **Shopping cart page** that shows each plant's thumbnail, name, unit price, and subtotal, with increase/decrease quantity buttons, a delete button, the total cart amount, a checkout button ("Coming Soon"), and a Continue Shopping button
- **Redux Toolkit** slice (`CartSlice.jsx`) that manages cart state: `addItem`, `removeItem`, and `updateQuantity`

## Tech stack

- React 18 + Vite
- Redux Toolkit and React Redux
- Plain CSS

## Run locally

```bash
git clone https://github.com/TheKidjoker/e-plantShopping.git
cd e-plantShopping
npm install
npm run dev
```

## Deploy to GitHub Pages

```bash
npm run deploy
```

## Project structure

```
src/
├── AboutUs.jsx       # Company details
├── App.jsx           # Landing page with company name and "Get Started" button
├── App.css           # Landing page styles, including the background image
├── CartItem.jsx      # Shopping cart page
├── CartItem.css
├── CartSlice.jsx     # Redux slice for the shopping cart
├── ProductList.jsx   # Product listing page with navbar and cart icon
├── ProductList.css
├── main.jsx
└── store.js
```
