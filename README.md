# STRIDE — React Shoe Store (Context API + Payment)

A responsive React shoe store assignment demonstrating shared cart state with the React Context API and navigation to a payment page.

## Features
- Browse six shoe products and add them to the cart.
- Increase, decrease, and remove cart items.
- Shared cart state managed by `CartContext` and `useCart()`.
- Proceed to Payment navigation using React Router.
- Payment page reads the same cart items and total from Context API.
- Return to shopping / edit cart before payment.
- Credit/debit card form with basic browser validation.
- Responsive store, cart, and payment layouts.

## Run locally
1. Extract `React_Shoe_Store.zip`.
2. Open the `React_Shoe_Store` folder in VS Code.
3. Open Terminal in that folder.
4. Run:
   ```bash
   npm install
   npm run dev
   ```
5. Open the local URL shown by Vite (usually `http://localhost:5173`).

## Important note
This is a college demonstration only. The payment form does not connect to a bank or payment gateway. Card details are not sent to a server or stored, and submitting the form only displays a demo success message. Never enter real card details.

## Main files
- `src/CartContext.jsx` — Context API provider and cart operations.
- `src/App.jsx` — Store page, cart, payment page, and routes.
- `src/styles.css` — Responsive styling.
