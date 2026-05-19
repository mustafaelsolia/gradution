# Das Auto - Part B Implementation

## Project Overview
Das Auto is a general-purpose e-commerce web application designed for buying and selling automotive spare parts. This Part B package provides a working front-end implementation that matches the Part A analysis and requirements.

## Main Features
- Professional home page with marketplace value proposition
- Product catalogue with category and vehicle filtering
- Product details page with compatibility and stock information
- Shopping cart with quantity update and total calculation
- Checkout page with order summary and simulated payment flow
- Login/register interface for customer access
- Admin dashboard for product, order, user, and inventory monitoring

## Technology Stack
- React JS
- Vite
- CSS3 responsive layout
- JavaScript data layer for prototype product catalogue
- Local front-end state management for cart and navigation

## Folder Structure
```text
das-auto-part-b/
├── package.json
├── index.html
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    ├── components/
    ├── context/
    ├── data/
    ├── pages/
    └── utils/
```

## How to Run
1. Install Node.js.
2. Open a terminal in this folder.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite, normally:

```text
http://localhost:5173
```

## Build for Submission
To create a production build:

```bash
npm run build
```

The optimized files will be generated inside the `dist` folder.

## Notes
This implementation is a front-end prototype suitable for academic submission. It demonstrates the core user journey and system functionality proposed in the Part A report. Payment and authentication are simulated for educational purposes and can be extended later using Firebase, Stripe, or a backend CMS such as Strapi.
