<div align="center">

# ⚙️ NextGear

### Equipment Rental Marketplace

Rent the gear you need. Earn from the gear you already own.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-149eca?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss)](https://tailwindcss.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-7-47a248?logo=mongodb)](https://www.mongodb.com)
[![Stripe](https://img.shields.io/badge/Stripe-Checkout-635bff?logo=stripe)](https://stripe.com)
[![Better Auth](https://img.shields.io/badge/Better_Auth-1.7-000000)](https://better-auth.com)

[Repository](https://github.com/FarhanTips/NextGear-Equipment-Rental-Platform) · [Report an issue](https://github.com/FarhanTips/NextGear-Equipment-Rental-Platform/issues)

</div>

---

## 📖 Table of Contents

- [What is NextGear?](#-what-is-nextgear)
- [The Problem It Solves](#-the-problem-it-solves)
- [Core Features](#-core-features)
- [How the Website Works (User Guide)](#-how-the-website-works-user-guide)
- [Roles & Permissions](#-roles--permissions)
- [Tech Stack](#-tech-stack)
- [System Architecture](#-system-architecture)
- [Project Structure](#-project-structure)
- [Database Design](#-database-design)
- [REST API Reference](#-rest-api-reference)
- [Authentication & Authorization](#-authentication--authorization)
- [Payment Flow (Stripe)](#-payment-flow-stripe)
- [Getting Started (Run It Locally)](#-getting-started-run-it-locally)
- [Environment Variables](#-environment-variables)
- [First Admin Account](#-first-admin-account)
- [Available Scripts](#-available-scripts)
- [Deployment](#-deployment)
- [Troubleshooting](#-troubleshooting)
- [Known Limitations & Roadmap](#-known-limitations--roadmap)
- [License](#-license)

---

## 🚀 What is NextGear?

**NextGear** is a full-stack, role-based **equipment rental marketplace**. It connects people who need equipment with people who own it.

Think of it as an "Airbnb for gear":

- A **customer** can discover cameras, drones, tools, audio gear, lighting, computers, and event equipment, then book and pay for it online.
- An **owner** can list equipment, set daily / weekly / monthly prices, and track every rental booked on their gear.
- An **admin** can approve or reject listings, manage user roles, and monitor every rental and payment on the platform.

The project is split into two independent applications:

| App | Folder | Responsibility |
| --- | --- | --- |
| Frontend | `nextgear-frontend/` | UI, routing, authentication, server-side data fetching, Stripe Checkout creation |
| Backend | `nextgear-backend/` | Express REST API, MongoDB access, JWT verification, role guards, Stripe payment verification |

---

## 🎯 The Problem It Solves

Buying professional equipment is expensive, and most gear sits unused between projects. NextGear lets owners monetize idle equipment while giving renters affordable, flexible access — with verified listings, transparent terms, and secure online payments.

The platform is built around three guarantees:

1. **Only approved listings are public.** Every new listing starts as `Pending` and must be approved by an admin.
2. **Payments are handled by Stripe.** Card data never touches the NextGear servers.
3. **Every API request is role-checked.** The backend verifies a short-lived JWT on every protected route.

---

## ✨ Core Features

### Public / Guest
- Animated landing page with hero, featured equipment, popular categories, "how it works", testimonials, and trusted owners sections.
- Browse the marketplace with search by **name or location**.
- Filter by **category, rental type, price range, and stock level**; sort by newest or price.
- Responsive equipment cards showing image, category, location, availability, and price.
- Sign in / sign up with email + password or Google.

### Customer
- Book equipment with start/end dates, quantity, contact number, address, and optional notes.
- Live price estimate based on rental period (daily / weekly / monthly) and quantity.
- Secure **Stripe Checkout** payment.
- Personal dashboard with stats: available equipment, saved favorites, total rentals, total spent.
- **My Rentals** page with rental dates, quantity, amount, and payment status.
- **Favorites / wishlist** — save equipment and remove it later.
- Profile page to update display name and profile photo.

### Owner
- Owner dashboard with stats: total listings, approved listings, pending listings, rental revenue, and booking count.
- **Add Equipment** form with image upload, category, location, pricing, rental type, stock, condition, brand, model, and rental terms.
- **My Equipment** page to edit, delete, and view each listing, with status badges (`Pending`, `Approved`, `Rejected`).
- **My Equipment Rentals** page showing every booking made on the owner's gear, including customer contact details, rental dates, quantity, and payment.
- Profile management.

### Admin
- Admin dashboard with platform-wide stats: users, owners, customers, equipment, pending approvals, rentals, and revenue.
- **All Users** — view every account and change roles between `customer`, `owner`, and `admin`.
- **All Equipment** — approve, reject, edit, or delete any listing.
- **All Rentals** — audit every booking with equipment, owner, customer, dates, and payment status.
- Read, edit, and delete any listing (creating listings stays owner-only).

### Platform-wide
- Server-side rendering and server actions (no exposed API tokens in the browser).
- JWT-based API authorization using Better Auth's JWKS endpoint.
- Role-protected dashboard routes.
- Responsive, mobile-first UI with a consistent orange/amber brand system.
- Toast notifications for success and error feedback.
- Custom 404 and "Access Denied" pages.

---

## 🧑‍💻 How the Website Works (User Guide)

### 1. Create an account

1. Open the app (locally: `http://localhost:3000`).
2. Click **Register** in the navbar, or go to `/sign-up`.
3. Sign up with:
   - **Full name**, **email**, **password** (minimum 6 characters, at least one uppercase and one lowercase letter), and an optional profile photo; or
   - **Continue with Google**.
4. New accounts always start with the **customer** role.

### 2. Browse the marketplace

1. Click **Browse equipment** or **All Equipment**.
2. Use the sidebar to:
   - Search by equipment name or location.
   - Filter by category, rental type, price range, or available units.
   - Sort by newest, price low → high, or price high → low.
3. Click **View Details** on a card.

> **Note:** Equipment detail pages require sign-in. Guests are redirected to `/sign-in`.

### 3. Book and pay

1. On the equipment detail page, choose **Rental from** and **Rental end** dates.
2. Choose the **quantity** (limited by available stock).
3. Enter a **contact number**, **address**, and optional **notes**.
4. Review the estimated total.
5. Click **Confirm Booking** → you are redirected to **Stripe Checkout**.
6. Pay with a test card (Stripe test mode):

   | Field | Value |
   | --- | --- |
   | Card number | `4242 4242 4242 4242` |
   | Expiry | Any future date |
   | CVC | Any 3 digits |
   | ZIP | Any value |

7. After payment you land on `/success`, where NextGear verifies the Stripe session and stores the booking.
8. View the booking later in **Dashboard → My Rentals**.

### 4. Save favorites

1. On any equipment detail page, click **Add to Wishlist**.
2. Open **Dashboard → Favorites** to see saved gear.
3. Remove an item with the delete action.

> Favorites are available to **customers only**.

### 5. List your own equipment (become an owner)

New accounts are customers. To become an owner, an admin must change your role:

1. Ask an admin to set your role to `owner` in **Admin → All Users** (or update it directly in MongoDB — see [First Admin Account](#-first-admin-account)).
2. Sign out and sign in again (or refresh) so the new role is picked up.
3. Open **Dashboard → Add Equipment**.
4. Fill in name, description, category, location, price, rental type, quantity, condition, brand, model, rental terms, and upload an image.
5. Submit. The listing is saved with status **Pending**.
6. An admin approves it in **Admin → All Equipment**.
7. Once approved, it appears publicly in the marketplace.
8. Track bookings in **Dashboard → My Equipment Rental**.

### 6. Manage the platform (admin)

1. Promote your account to `admin` (see [First Admin Account](#-first-admin-account)).
2. Open **Dashboard**:
   - **All Users** → change roles.
   - **All Equipment** → approve/reject/edit/delete listings.
   - **All Rentals** → audit bookings and payments.

### 7. Update your profile

Open **Dashboard → Profile** (or `/profile`) to change your display name and profile photo. Photos are uploaded to ImgBB.

---

## 🔐 Roles & Permissions

| Capability | Customer | Owner | Admin |
| --- | :---: | :---: | :---: |
| Browse approved equipment | ✅ | ✅ | ✅ |
| View equipment details | ✅ | ✅ | ✅ |
| Add / remove favorites | ✅ | ❌ | ❌ |
| Book & pay for equipment | ✅ | ❌ | ❌ |
| View own rentals | ✅ | ✅ | — |
| Add equipment | ❌ | ✅ | ❌ |
| Edit / delete own equipment | ❌ | ✅ | ✅ (any) |
| View rentals on own equipment | ❌ | ✅ | ✅ (all) |
| Approve / reject listings | ❌ | ❌ | ✅ |
| View all users | ❌ | ❌ | ✅ |
| Change user roles | ❌ | ❌ | ✅ |
| View all rentals & revenue | ❌ | ❌ | ✅ |

Role enforcement happens in **two layers**:

1. **Frontend** — server layouts call `requireRole()` before rendering `/admin`, `/owner`, or `/customer` pages.
2. **Backend** — every protected endpoint runs `verifyToken` plus a role guard (`verifyAdmin`, `verifyOwner`, `verifyCustomer`, etc.).

---

## 🛠 Tech Stack

### Frontend
| Technology | Purpose |
| --- | --- |
| **Next.js 16** (App Router, Turbopack) | Routing, SSR, server actions, API routes |
| **React 19** | UI |
| **TypeScript 5** | Type safety |
| **Tailwind CSS 4** | Styling |
| **shadcn-style UI + @base-ui/react** | Accessible component primitives |
| **Lucide React** | Icons |
| **Better Auth 1.7** | Email/password + Google OAuth, JWT plugin, MongoDB adapter |
| **Stripe** | Hosted Checkout sessions |
| **ImgBB API** | Image hosting for equipment and profile photos |
| **next/font (Geist)** | Optimized fonts |
| **React Compiler** | Enabled via `next.config.ts` |

### Backend
| Technology | Purpose |
| --- | --- |
| **Node.js + Express 5** | REST API |
| **MongoDB 7 (native driver)** | Data storage |
| **jose** | JWT verification against the frontend's JWKS |
| **Stripe SDK** | Server-side checkout session retrieval and verification |
| **CORS + dotenv** | Cross-origin access and environment config |

---

## 🏗 System Architecture

```text
┌─────────────────────────────────────────────────────────────────┐
│                        Browser (React 19)                       │
│  Public pages · Dashboards · Booking form · Stripe redirect     │
└───────────────┬─────────────────────────────────────────────────┘
                │ HTTPS
┌───────────────▼─────────────────────────────────────────────────┐
│                  Next.js 16 (Vercel / Node)                     │
│                                                                 │
│  • App Router pages (SSR)                                       │
│  • Server actions / server fetchers (authFetch, authMutate)     │
│  • Better Auth API  →  /api/auth/*                              │
│  • JWKS endpoint    →  /api/auth/jwks                           │
│  • Checkout route   →  /api/checkout_sessions                   │
│  • proxy.ts (middleware) → protects detail & cancel routes      │
└───────┬───────────────────────────────┬─────────────────────────┘
        │ Bearer JWT                    │ Stripe SDK
┌───────▼───────────────────┐   ┌───────▼─────────────────────────┐
│   Express REST API        │   │           Stripe                │
│   (Render / Railway)      │   │  Hosted Checkout + Sessions     │
│                           │   └─────────────────────────────────┘
│  verifyToken (jose)       │
│  Role guards              │
│  Business logic           │
└───────┬───────────────────┘
        │ MongoDB driver
┌───────▼───────────────────┐
│      MongoDB Atlas        │
│      Database: NextGear   │
│  user · session · account │
│  equipments · favorites   │
│  bookings · verification  │
└───────────────────────────┘
```

### Request flow (example: loading a dashboard)

1. The user signs in through Better Auth.
2. A server component calls `getSession()` to read the session.
3. `requireRole("admin")` redirects to `/unauthorized` if the role does not match.
4. Data functions call `authFetch()`, which:
   - requests a short-lived JWT with `auth.api.getToken()`,
   - sends it as `Authorization: Bearer <token>` to the Express API.
5. Express verifies the JWT using the frontend's JWKS endpoint, checks the role, queries MongoDB, and returns JSON.
6. The page renders on the server.

---

## 📂 Project Structure

```text
NextGear-Equipment-Rental-Platform/
├── README.md
├── nextgear-frontend/
│   ├── next.config.ts
│   ├── package.json
│   └── src/
│       ├── proxy.ts                     # Next 16 middleware (auth gate)
│       ├── app/
│       │   ├── layout.tsx               # Navbar + Footer + Toaster
│       │   ├── page.tsx                 # Landing page
│       │   ├── (auth)/
│       │   │   ├── sign-in/page.tsx
│       │   │   └── sign-up/page.tsx
│       │   ├── (dashboard)/
│       │   │   ├── layout.tsx           # Sidebar shell
│       │   │   ├── customer/            # Dashboard, rentals, favorites
│       │   │   ├── owner/               # Dashboard, add/manage equipment, rentals
│       │   │   └── admin/               # Dashboard, users, equipment, rentals
│       │   ├── browse-equipments/
│       │   │   ├── page.tsx             # Search + filters + grid
│       │   │   └── [id]/                # Details, booking, favorite
│       │   ├── api/
│       │   │   ├── auth/[...all]/       # Better Auth handler
│       │   │   └── checkout_sessions/   # Stripe Checkout creation
│       │   ├── profile/page.tsx
│       │   ├── success/page.tsx         # Payment success + verification
│       │   ├── cancel/page.tsx
│       │   ├── unauthorized/page.tsx
│       │   ├── loading.tsx
│       │   └── not-found.tsx
│       ├── components/
│       │   ├── Home/                    # Landing sections
│       │   ├── shared/                  # Navbar, footer, auth shell, user menu
│       │   ├── ui/                      # shadcn/base-ui primitives
│       │   └── equipmentCard.tsx
│       ├── lib/
│       │   ├── auth.ts                  # Better Auth server config
│       │   ├── auth-client.ts           # Better Auth React client
│       │   ├── stripe.ts
│       │   ├── core/server.ts           # getSession, requireRole, authFetch, authMutate
│       │   ├── actions/                 # Server mutations
│       │   ├── api/                     # Server queries
│       │   └── types/                   # Shared TypeScript interfaces
│       ├── assests/                     # Local images (banner + categories)
│       └── hooks/
│
└── nextgear-backend/
    ├── index.js                         # Express API (all routes)
    ├── package.json
    └── .env                             # Not committed
```

---

## 🗄 Database Design

**Database name:** `NextGear`

### `user` (managed by Better Auth, plus a custom role)
| Field | Type | Notes |
| --- | --- | --- |
| `_id` | ObjectId | Primary key |
| `name` | string | Display name |
| `email` | string | Unique |
| `emailVerified` | boolean | Better Auth |
| `image` | string | ImgBB / Google URL |
| `userRole` | `"customer" \| "owner" \| "admin"` | Defaults to `customer`, cannot be set from sign-up |
| `createdAt` | Date | Better Auth |
| `updatedAt` | Date | Better Auth |

Better Auth also manages `session`, `account`, and `verification` collections in the same database.

### `equipments`
| Field | Type | Notes |
| --- | --- | --- |
| `_id` | ObjectId | Primary key |
| `name` | string | Listing title |
| `description` | string | Details shown on the detail page |
| `category` | string | Cameras, Audio, Lighting, Drones, etc. |
| `location` | string | Pickup area |
| `rentalPrice` | number | Price per rental period (USD) |
| `rentalType` | `"Daily" \| "Weekly" \| "Monthly"` | Pricing period |
| `availableQuantity` | number | Units available |
| `condition` | `"Brand New" \| "Excellent" \| "Good" \| "Fair"` | Item condition |
| `brand` | string | Manufacturer |
| `model` | string | Model name |
| `rentalTerms` | string | Terms shown before booking |
| `status` | `"Pending" \| "Approved" \| "Rejected"` | Admin moderation state |
| `image` | string | ImgBB URL |
| `ownerId` | string | Better Auth user ID |
| `createdAt` | Date | Used for "newest" sorting |

### `favorites`
| Field | Type | Notes |
| --- | --- | --- |
| `_id` | ObjectId | Primary key |
| `equipmentId` | string | References `equipments._id` |
| `customerId` | string | References `user._id` |
| `createdAt` | Date | Saved timestamp |

A customer cannot favorite the same equipment twice (the API returns `409`).

### `bookings`
| Field | Type | Notes |
| --- | --- | --- |
| `_id` | ObjectId | Primary key |
| `sessionId` | string | Stripe Checkout session ID (unique guard) |
| `status` | string | Stripe session status (`complete`) |
| `payment_status` | string | `paid`, etc. |
| `payment_intent` | string | Stripe payment intent ID |
| `metadata` | object | `customerId`, `ownerId`, `equipmentId`, `startDate`, `endDate`, `requiredQuantity`, `address`, `contactNumber`, `additionalNotes` |
| `customer_email` | string | From Stripe |
| `paid_amount` | number | Amount in major units (USD) |
| `currency` | string | Stripe currency code |
| `payment_date` | Date | When the booking was stored |

---

## 🔌 REST API Reference

**Base URL (local):** `http://localhost:5000`

All protected routes require:

```http
Authorization: Bearer <jwt>
```

The JWT is issued by Better Auth (`/api/auth/token`) and verified by the backend against `${FRONTEND_URL}/api/auth/jwks`.

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/` | Public | Health check |
| `GET` | `/users` | Admin | List all users |
| `GET` | `/users/:id` | Authenticated | Get a user's public profile |
| `PATCH` | `/update-userRole/:id` | Admin | Change a user's role |
| `POST` | `/add-equipment` | Owner | Create a listing (status set by client to `Pending`) |
| `GET` | `/equipments` | Public | List **approved** equipment with filters |
| `GET` | `/equipments/:id` | Authenticated | Get one approved equipment |
| `GET` | `/owner-equipments` | Owner | List the owner's own equipment (all statuses) |
| `DELETE` | `/delete-equipment/:id` | Owner / Admin | Delete (owners are scoped to their own items) |
| `PATCH` | `/update-equipment/:id` | Owner / Admin | Update (owners are scoped to their own items) |
| `GET` | `/all-equipments` | Admin | List every equipment regardless of status |
| `PATCH` | `/update-equipment-status/:id` | Admin | Approve / reject a listing |
| `POST` | `/add-favorite` | Customer | Save a favorite (duplicate-safe) |
| `GET` | `/my-favorites` | Customer | List the current customer's favorites |
| `DELETE` | `/delete-favEquip/:id` | Customer | Remove a favorite (scoped to the current customer) |
| `POST` | `/verified-bookings` | Customer | Verify a Stripe session and persist the booking |
| `GET` | `/rentals` | Customer / Owner | Bookings where the user is the customer or the owner |
| `GET` | `/all-rentals` | Admin | Every booking on the platform |
| `GET` | `/customer-dashboard-info` | Customer | Customer stats |
| `GET` | `/owner-dashboard-info` | Owner | Owner stats |
| `GET` | `/admin-dashboard-info` | Admin | Platform stats |

### Supported `GET /equipments` query parameters

| Parameter | Values | Effect |
| --- | --- | --- |
| `ownerId` | user ID | Only that owner's approved listings |
| `category` | category name | Exact category match |
| `rentalType` | `Daily` / `Weekly` / `Monthly` | Rental period |
| `minPrice` / `maxPrice` | number | Price range |
| `availableQuantity` | `low-stock` / `full-stock` | `1–5` units / `> 5` units |
| `search` | text | Case-insensitive match on name **or** location |
| `sort` | `newest` / `oldest` / `price-asc` / `price-desc` | Sorting |
| `limit` | number | Max results (used by the homepage) |

Example:

```http
GET /equipments?category=Drones%20%26%20Aerial&minPrice=50&maxPrice=150&sort=price-asc
```

---

## 🔑 Authentication & Authorization

### Sign-up / sign-in
- **Email + password** via Better Auth (`autoSignIn: false`, password length 6–18).
- **Google OAuth** via Better Auth social provider.
- New users receive `userRole: "customer"` by default.
- `userRole` is marked `input: false`, so it cannot be spoofed from the client during sign-up.

### Sessions & tokens
| Setting | Value |
| --- | --- |
| Session expiry | 30 minutes |
| Session refresh | Disabled |
| Cookie cache | JWT strategy, 5 minutes |
| API JWT expiry | 2 minutes (fetched on demand by server helpers) |

### Frontend guards
- `src/app/(dashboard)/customer/layout.tsx` → `requireRole("customer")`
- `src/app/(dashboard)/owner/layout.tsx` → `requireRole("owner")`
- `src/app/(dashboard)/admin/layout.tsx` → `requireRole("admin")`
- `src/proxy.ts` protects `/browse-equipments/:id` and `/cancel`, redirecting guests to `/sign-in`.

### Backend guards
```text
verifyToken
 ├── verifyAdmin
 ├── verifyOwner
 ├── verifyCustomer
 ├── verifyCustomerOrOwner
 └── verifyOwnerOrAdmin
```

If a token is missing or invalid → `401`. If the role is wrong → `403`. The frontend redirects both cases to `/unauthorized`.

---

## 💳 Payment Flow (Stripe)

```text
Customer fills booking form
        │
        ▼
POST /api/checkout_sessions  (Next.js route)
  • reads booking data from formData
  • creates a Stripe Checkout Session
  • stores booking metadata (customer, owner, equipment, dates, qty)
  • success_url = /success?session_id={CHECKOUT_SESSION_ID}
  • cancel_url  = /cancel
        │
        ▼
Stripe hosted checkout (test/live)
        │
        ├── cancelled ──► /cancel
        │
        ▼ paid
/success?session_id=cs_...
  • retrieves the session from Stripe
  • rejects if the session is still open or belongs to another user
  • calls backend POST /verified-bookings
        │
        ▼
Backend re-verifies the session with Stripe
  • status === "complete" && payment_status === "paid"
  • duplicate sessionId guard
  • inserts the booking into MongoDB
```

Key properties:
- **No card data is stored** — Stripe Checkout is hosted.
- **Amount handling** — the booking form calculates the estimated total and sends it with the booking data; the checkout route converts it to cents for Stripe. For production, the total should be recomputed server-side from the equipment price and dates.
- **Verification happens twice** — once in the success page, once in the backend.
- **Duplicate protection** — a Stripe session can only create one booking.

> The current implementation verifies payments on the success redirect. A production hardening step would be to also listen to Stripe webhooks for out-of-band reconciliation.

---

## 🏁 Getting Started (Run It Locally)

### Prerequisites

| Requirement | Notes |
| --- | --- |
| **Node.js 20+** | Next.js 16 and the Express backend both require a modern Node runtime |
| **npm** | Ships with Node |
| **MongoDB Atlas** (or local MongoDB) | A database named `NextGear` is created automatically |
| **Google Cloud project** | OAuth 2.0 credentials for Google sign-in |
| **Stripe account** | Test mode is enough for local development |
| **ImgBB API key** | Free key from [api.imgbb.com](https://api.imgbb.com) |

### 1. Clone the repository

```bash
git clone https://github.com/FarhanTips/NextGear-Equipment-Rental-Platform.git
cd NextGear-Equipment-Rental-Platform
```

### 2. Set up the backend

```bash
cd nextgear-backend
npm install
```

Create `nextgear-backend/.env`:

```env
MONGODB_URL=mongodb+srv://<user>:<password>@<cluster>/NextGear?retryWrites=true&w=majority
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxxxxxx
FRONTEND_URL=http://localhost:3000
port=5000
```

Start it:

```bash
node index.js
```

You should see:

```text
You successfully connected to MongoDB!
Example app listening on port 5000
```

Verify with `http://localhost:5000/` → `NextGear Backend is working!`

### 3. Set up the frontend

Open a **second terminal**:

```bash
cd nextgear-frontend
npm install
```

Create `nextgear-frontend/.env` (or `.env.local`):

```env
BETTER_AUTH_SECRET=<random-32+-character-string>
BETTER_AUTH_URL=http://localhost:3000
MONGODB_URL=mongodb+srv://<user>:<password>@<cluster>/NextGear?retryWrites=true&w=majority
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_IMGBB_API_KEY=<your-imgbb-api-key>
GOOGLE_CLIENT_ID=<your-google-client-id>
GOOGLE_CLIENT_SECRET=<your-google-client-secret>
# Optional — not needed for hosted Checkout, reserved for future Stripe.js usage
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxxxxxxxxxx
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxxxxxx
```

Start it:

```bash
npm run dev
```

Open **http://localhost:3000**.

### 4. Configure Google OAuth

In [Google Cloud Console](https://console.cloud.google.com/apis/credentials):

- **Authorized JavaScript origins:** `http://localhost:3000`
- **Authorized redirect URIs:** `http://localhost:3000/api/auth/callback/google`

For production, add the deployed frontend URL and its callback URL.

### 5. Configure MongoDB Atlas

1. Create a free cluster.
2. Create a database user with read/write access.
3. Allow your IP (or `0.0.0.0/0` for development).
4. Copy the connection string into both `.env` files.
5. The `NextGear` database and its collections are created on first use.

---

## 🔐 Environment Variables

> ⚠️ **Never commit `.env` files.** Both apps already ignore them via `.gitignore`. Use `.env.example` files when sharing the project.

### Frontend (`nextgear-frontend/.env`)

| Variable | Required | Description |
| --- | --- | --- |
| `BETTER_AUTH_SECRET` | ✅ | Random secret used to sign sessions/tokens |
| `BETTER_AUTH_URL` | ✅ | Public URL of the frontend (e.g. `http://localhost:3000`) |
| `MONGODB_URL` | ✅ | MongoDB connection string (database `NextGear`) |
| `NEXT_PUBLIC_API_URL` | ✅ | Base URL of the Express API (e.g. `http://localhost:5000`) |
| `NEXT_PUBLIC_IMGBB_API_KEY` | ✅ | ImgBB key used for equipment and profile image uploads |
| `GOOGLE_CLIENT_ID` | ✅ | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | ✅ | Google OAuth client secret |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | ➖ | Not used by the current hosted Checkout flow; reserved for future Stripe.js usage |
| `STRIPE_SECRET_KEY` | ✅ | Stripe secret key (server-side only) |

### Backend (`nextgear-backend/.env`)

| Variable | Required | Description |
| --- | --- | --- |
| `MONGODB_URL` | ✅ | MongoDB connection string (same database) |
| `STRIPE_SECRET_KEY` | ✅ | Stripe secret key (must match the frontend account) |
| `FRONTEND_URL` | ✅ | Frontend base URL — used to fetch the JWKS for JWT verification and to build Stripe redirect URLs |
| `port` | ❌ | Server port. Defaults to `5000`. The code reads lowercase `port`. |

---

## 👑 First Admin Account

Because `userRole` cannot be set during sign-up, the first admin must be promoted manually:

1. Register a normal account at `/sign-up`.
2. Open **MongoDB Atlas → Browse Collections → `NextGear` → `user`**.
3. Find your user document and set:

```json
{ "userRole": "admin" }
```

4. Sign out and sign back in.
5. You can now promote other users from **Admin → All Users**.

To create an owner, register another account and change its role to `owner` the same way (or from the admin panel).

---

## 📜 Available Scripts

### Frontend

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js dev server with Turbopack |
| `npm run build` | Production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

### Backend

| Command | Description |
| --- | --- |
| `node index.js` | Start the Express API |
| `node --watch index.js` | Start with auto-restart on file changes |

---

## 🚢 Deployment

### Frontend → Vercel

1. Import the repository and set the **root directory** to `nextgear-frontend`.
2. Add every frontend environment variable.
3. Set `BETTER_AUTH_URL` to the deployed URL (e.g. `https://nextgear.vercel.app`).
4. Set `NEXT_PUBLIC_API_URL` to the deployed backend URL.
5. Deploy.

### Backend → Render / Railway / Fly.io

1. Create a new Web Service with the **root directory** `nextgear-backend`.
2. Build command: `npm install`
3. Start command: `node index.js`
4. Add `MONGODB_URL`, `STRIPE_SECRET_KEY`, and `FRONTEND_URL` (the deployed frontend URL).
5. Deploy and confirm `GET /` returns the health message.

### Post-deploy checklist

- [ ] MongoDB Atlas allows the backend host (use `0.0.0.0/0` only if necessary).
- [ ] `FRONTEND_URL` is reachable from the backend — it is used for JWKS verification.
- [ ] Google OAuth origins/redirect URIs include the production URLs.
- [ ] Stripe keys are switched to live mode (and the frontend `BETTER_AUTH_URL`/`NEXT_PUBLIC_API_URL` are correct, since Stripe redirects use the request origin).
- [ ] `NEXT_PUBLIC_IMGBB_API_KEY` is valid for production.
- [ ] Promote the first production admin in MongoDB.
- [ ] Restrict CORS on the backend before going fully public (see below).

### Production hardening

The backend currently uses `cors()` with no origin restriction. For production, replace it with an allowlist:

```js
app.use(cors({ origin: process.env.FRONTEND_URL }));
```

---

## 🧰 Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| `401 No token` / `Falsy token` | Not signed in, or the JWT was not attached | Sign in again; confirm `authFetch`/`authMutate` is used for protected calls |
| `401` on every API call | Backend cannot reach `FRONTEND_URL/api/auth/jwks` | Make sure `FRONTEND_URL` is correct and publicly reachable |
| `403 Forbidden` | Wrong role for the endpoint | Promote the account or use the correct dashboard |
| Redirected to `/unauthorized` | `requireRole()` rejected the session | Check `userRole` in MongoDB |
| MongoDB connection timeout | Atlas IP allowlist / bad connection string | Allow your IP and verify the URI |
| Google sign-in redirect mismatch | Missing callback URL | Add `.../api/auth/callback/google` to Google Console |
| Stripe checkout shows wrong amount | Dates/quantity produce 0 duration | Select valid dates; the button is disabled until duration ≥ 1 |
| Image upload fails | Invalid/missing ImgBB key | Check `NEXT_PUBLIC_IMGBB_API_KEY` |
| Remote images blocked | Host not in `next.config.ts` | Add the hostname to `images.remotePatterns` |
| Admin dashboard inaccessible after promotion | Stale session | Sign out and sign in again |
| Pending listing "View Details" shows 404 | Public detail endpoint only serves approved items | Approve the listing first |

---

## 🗺 Known Limitations & Roadmap

The project is feature-complete for its scope, but these are honest next steps:

- **Booking lifecycle** — bookings are stored after payment; there is no owner-side accept/reject or pickup/return workflow yet.
- **Server-side price validation** — the booking total is calculated in the client and trusted by the checkout route; recomputing it server-side would prevent tampering.
- **Inventory updates** — `availableQuantity` is not automatically decremented after a booking.
- **Email notifications** — the success page mentions a confirmation email, but no email provider is integrated yet.
- **Stripe webhooks** — payment verification relies on the success redirect; webhooks would make reconciliation more robust.
- **Reviews & ratings** — the homepage testimonials are static marketing content, not user-generated reviews.
- **Search** — name/location matching is regex-based; a dedicated text index or search service would scale better.
- **CORS** — currently open; should be restricted to the deployed frontend origin.
- **Tests** — no automated test suite yet.
- **Currency** — USD only.
- **Accessibility** — strong semantic markup and labels are in place, but a formal audit is still worthwhile.

---

## 📄 License

This project was built for educational purposes as part of the **Programming Hero Milestone 09** assignment. You are free to learn from it, fork it, and adapt it. Attribution is appreciated.

---

<div align="center">

**NextGear** — Great projects start with the right gear. ⚙️

Made with Next.js, MongoDB, Better Auth, and Stripe.

</div>
