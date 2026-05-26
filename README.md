# E-Commerce Frontend Application

A responsive React storefront built with Vite, Tailwind CSS, React Router, and Fake Store API.

## Features

- Home page with hero section and featured products
- Product listing page with search, category filters, and sorting
- Mini cart dropdown with item preview and checkout action
- Full cart page with quantity controls, item removal, and order summary
- Cart persistence using `localStorage`
- Responsive layout for mobile and desktop

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview the production build locally:

```bash
npm run preview
```

## Commands

- `npm install` — install dependencies
- `npm run dev` — run dev server
- `npm run build` — bundle the app for production
- `npm run preview` — preview the production build
- `npm run lint` — run ESLint checks

## Approach

This app uses the Context API to manage cart state globally and persist cart data in `localStorage`. Products are fetched from the Fake Store API and filtered entirely on the client. Tailwind CSS is used for responsive styling, and React Router manages navigation between the home, products, and cart pages.

## Assumptions

- The cart persists across refreshes via `localStorage`.
- Shipping is calculated as a static fee.
- Checkout is a UI flow only, not connected to a payment service.

## Deployment

The app can be deployed to Vercel or Netlify directly from this repository. The build command is:

```bash
npm run build
```

If you deploy, be sure to use the default Vite `dist` output folder.
