# FreshFold CRM

A responsive laundry CRM UI built with Vite, JavaScript, Tailwind CSS 4, and Lucide icons.

## Run locally

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

Includes a dashboard, searchable and filterable orders, order creation and status updates, customer profiles, scheduling, billing, CSV export, marketing previews, loyalty plans, team, inventory, analytics, and settings. Seeded orders and changes are stored in browser localStorage. The interface uses sample business data; messaging, payment processing, routing, authentication, and server storage are not connected. Receipts download as text files.


## Customer website

The root URL (`#/`) opens the responsive FreshFold customer homepage. Staff login is at `#/login`; `#/dashboard` requires the demo session. The homepage includes service information, illustrative pricing, FAQs, and a pickup request dialog. Pickup requests are saved in localStorage only and are not sent to a delivery team. Supporting photos load from Unsplash; the folded laundry artwork is an inline SVG.
