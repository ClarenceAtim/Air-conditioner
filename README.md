# CoolEurope Store 🧊

A modern, production-ready e-commerce storefront for a European cooling-systems
retailer — portable air conditioners, split systems, window ACs, evaporative
coolers, tower fans and smart thermostats.

Built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4** and
**Framer Motion**. Checkout is a proper on-site form (`/checkout`) that saves
the order and sends confirmation emails via [Resend](https://resend.com) — no
`mailto:` and no third-party payment gateway required. See `.env.example` for
the email, order-inbox and Smartsupp live-chat environment variables.

---

## ✨ Features

- **7 pages** — Home, Shop, Product detail (dynamic `[id]` routes), About,
  Contact, Cart and a friendly 404.
- **Cart** with React Context API — add, remove, update quantity, clear, plus
  a live item-count badge in the navbar. Persists to `localStorage`.
- **Email checkout** — "Complete Order by Email" (cart) and "Buy Now via Email"
  (product) open the customer's mail app with the order, VAT (20%) and total
  pre-filled.
- **Shop filtering & sorting** — filter by category, sort by price (low→high,
  high→low) or newest.
- **Validated forms** — newsletter signup and contact form.
- **SEO** — unique metadata per page, Open Graph tags, JSON-LD product
  structured data, semantic HTML, `next/image` everywhere, sitemap + robots.
- **Responsive, mobile-first** design with a hamburger menu and subtle
  Framer Motion animations.

---

## 🧰 Tech stack

| Concern        | Choice                          |
| -------------- | ------------------------------- |
| Framework      | Next.js 16 (App Router)         |
| UI library     | React 19                        |
| Styling        | Tailwind CSS v4                 |
| Animation      | Framer Motion                   |
| State          | React Context API               |
| SEO metadata   | Next.js Metadata API            |
| Sitemap/robots | next-sitemap                    |

---

## 🚀 Getting started

### Prerequisites

- **Node.js 18.18+** (Node 20 or 24 LTS recommended) and npm.

### Install & run

```bash
# 1. Install dependencies
npm install

# 2. Copy environment variables and edit as needed
cp .env.example .env.local   # Windows: copy .env.example .env.local

# 3. Start the dev server
npm run dev
```

Open <http://localhost:3000> in your browser.

### Production build

```bash
npm run build   # also runs next-sitemap (postbuild) to emit sitemap.xml + robots.txt
npm start
```

---

## 🔧 Configuration

All store details live in [`lib/site.ts`](lib/site.ts) — name, contact email,
domain, VAT rate and target markets. Update these placeholders with your real
values:

| Placeholder                   | Where         | Replace with       |
| ----------------------------- | ------------- | ------------------ |
| `CoolEurope Store`            | `lib/site.ts` | Your store name    |
| `contact@cooleuropestore.com` | `lib/site.ts` | Your contact email |
| `cooleuropestore.com`         | `lib/site.ts` | Your domain        |
| `NEXT_PUBLIC_SITE_URL`        | `.env.local`  | Your live URL      |

Products live in [`data/products.ts`](data/products.ts) and marketing content
(testimonials, FAQs, team) in [`data/content.ts`](data/content.ts). Product
images are stored locally in [`public/products/`](public/products) as
`<product-id>.jpg`, so they always load and always match the product. To use
your own photography, drop a file with the same name into that folder.

---

## 🗂️ Project structure

```
app/
  layout.tsx              Root layout (CartProvider, Navbar, Footer, base SEO)
  page.tsx                Home
  shop/page.tsx           Shop (filter + sort)
  products/[id]/page.tsx  Product detail (dynamic route + JSON-LD)
  about/page.tsx          About Us
  contact/page.tsx        Contact (form + FAQ)
  cart/page.tsx           Cart + email checkout
  not-found.tsx           404
  icon.tsx                Branded favicon (generated via next/og)
  opengraph-image.tsx     Social share image (generated via next/og)
  globals.css             Tailwind v4 theme
components/               Reusable UI (Navbar, Footer, ProductCard, Hero, …)
  SmartImage.tsx          next/image wrapper with a branded fallback on error
  SmartsuppChat.tsx       Smartsupp live-chat loader (global, async)
  CheckoutForm.tsx        On-site checkout form + order summary
context/CartContext.tsx   Cart state (React Context)
data/products.ts          Product catalogue + helpers
data/content.ts           Testimonials, FAQs, team
data/blog.ts              SEO blog posts (Europe-wide cooling guides)
app/api/checkout/route.ts Order API — validate, spam-check, save, email
app/api/contact/route.ts  Contact API — validate + email
lib/site.ts               Central site config
lib/checkout.ts           Shared checkout types + validation
lib/orders.ts             Order totals, order number, persistence
lib/email.ts              Resend transactional email (via fetch)
next-sitemap.config.js    Sitemap / robots config
```

---

## ☁️ Deployment

The site deploys cleanly to any Node host. The easiest path is **Vercel**:

1. Push this repo to GitHub/GitLab.
2. Import the project at <https://vercel.com/new>.
3. Set the `NEXT_PUBLIC_SITE_URL` environment variable to your production URL.
4. Deploy — Vercel runs `npm run build` (and the `postbuild` sitemap step)
   automatically.

For other hosts: run `npm run build` then `npm start` behind your process
manager / reverse proxy of choice.

---

## 📝 Notes

- **No payment gateway** is integrated by design — orders are confirmed by
  email and payment instructions are sent in reply.
- Product images live in `public/products/`; replace any file (keeping the same
  name) with your own product photography before launch.
- All prices are illustrative and shown in EUR (€); VAT (20%) is itemised on the
  email order summary.
