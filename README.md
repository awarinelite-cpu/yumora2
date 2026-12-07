# Yumora

**Good food. Good mood. Every day.**

Yumora is a food marketplace connecting customers with restaurants, home cooks, bakeries, cafes and independent vendors across Nigeria and beyond.

## Current milestone

This starter includes:
- SvelteKit + TypeScript + Svelte 5
- Tailwind CSS v4 via Vite
- Responsive, mobile-first customer discovery homepage
- Yumora brand system (orange, forest green, warm cream)
- Sample Nigerian and international meals, categories and vendors
- Search, category filtering, save/favourite interaction and demo basket counter
- Firebase client bootstrap using environment variables
- Initial Firestore rules with conservative default-deny behaviour
- Vercel-ready SvelteKit configuration

The homepage currently uses demonstration content. Search, favourites and basket are local UI interactions, not yet persisted or connected to checkout.

## Requirements

- Node.js 20.19+ (or a compatible current LTS)
- npm

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

Open the local URL printed by Vite.

## Firebase setup

1. Create a Firebase project.
2. Register a Web App in Firebase Console.
3. Enable Authentication providers you intend to support.
4. Create a Cloud Firestore database.
5. Copy the Firebase web configuration into `.env`.
6. Review and deploy `firestore.rules`.

Do not put payment secret keys in `PUBLIC_` variables. Payment initiation and verification must happen in trusted server-side functions or API routes. Verify provider webhooks server-side and make order creation idempotent before accepting real payments.

## Deploy to Vercel

1. Push this project to your GitHub repository.
2. Import the repository into Vercel.
3. Add the Firebase `PUBLIC_FIREBASE_*` environment variables in Vercel.
4. Deploy using the SvelteKit framework preset.

## Product architecture roadmap

1. Customer authentication, address book and profiles
2. Vendor application and admin verification workflow
3. Vendor storefront and menu management
4. Cart, checkout and Paystack/Flutterwave integration
5. Server-verified order lifecycle and vendor order management
6. Vendor-managed delivery and Yumora rider dispatch
7. Customer tracking, order history and reviews
8. Admin operations, reconciliation, payouts and reporting

## Important safety and business rules

- Vendors must be approved before publishing listings or receiving orders.
- Prices and totals must be recalculated on the server.
- Never trust a client-side payment-success screen.
- Use verified payment webhooks and idempotency keys to prevent duplicate orders.
- Vendors must not be able to edit their own earnings, commissions or payout records.
- Reviews should be accepted only for completed orders.
- Keep an immutable transaction ledger for financial reconciliation.
- Obtain appropriate business, privacy and payment-provider compliance advice before launch.

## Brand tokens

| Token | Value |
|---|---|
| Yumora orange | `#F47B38` |
| Forest green | `#205C45` |
| Warm cream | `#FFF9F2` |
| Charcoal | `#252525` |
| Soft peach | `#FFE8D8` |

## Repository

https://github.com/awarinelite-cpu/YUMORA

## Additional customer and vendor pages

The starter now includes these mobile-first routes:

- `/explore` — searchable meal discovery and category filters
- `/restaurant/mama-t` — restaurant storefront and menu
- `/food/jollof` — meal detail, quantity and special instructions
- `/cart` — basket quantity controls and order summary
- `/checkout` — delivery, fulfilment and payment selection (demo only)
- `/orders/demo` — order progress and rider details (demo only)
- `/saved` — saved-meal collection layout
- `/profile` — customer profile, settings and support links
- `/vendor/register` — vendor application form and approval notice
- `/vendor/dashboard` — vendor metrics, recent orders and sales chart
- `/vendor/orders` — vendor order queue with demo status actions

These pages use sample data and local demo interactions. Authentication, live cart persistence, real payment processing, Firebase writes, rider GPS tracking, vendor verification, and admin approval still need backend integration before production use.


## Additional demo routes added

- `/auth` — customer sign-in / account creation presentation
- `/notifications` and `/help` — customer support and updates
- `/vendor/menu` and `/vendor/profile` — vendor catalogue and profile management
- `/rider/dashboard`, `/rider/tasks`, `/rider/earnings` — rider experience
- `/admin/dashboard`, `/admin/vendors`, `/admin/orders`, `/admin/customers` — admin operations console

These screens use local demonstration data and client-side state. They are UI scaffolding, not production workflows. Connect Firebase Auth, Firestore, Cloud Functions, payment webhooks, Maps and role-based access before handling real users, orders, funds or identity documents.
