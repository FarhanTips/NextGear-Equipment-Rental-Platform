# ⚙️ NextGear
### Equipment Rental Marketplace

**Rent the gear you need. Earn from the gear you own.**

A full-stack equipment rental marketplace that connects equipment owners with customers. Discover, list, rent, and manage equipment through a secure, role-based platform with integrated Stripe payments.

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" />
  <img src="https://img.shields.io/badge/React-19-149eca?logo=react" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss" />
  <img src="https://img.shields.io/badge/MongoDB-7-47a248?logo=mongodb" />
  <img src="https://img.shields.io/badge/Stripe-Checkout-635bff?logo=stripe" />
  <img src="https://img.shields.io/badge/Better_Auth-1.7-000000" />
</p>

<p align="center">
  <a href="https://github.com/FarhanTips/NextGear-Equipment-Rental-Platform">Repository</a> ·
  <a href="https://github.com/FarhanTips/NextGear-Equipment-Rental-Platform/issues">Report an Issue</a>
</p>

---

## Overview

NextGear is a full-stack, role-based equipment rental marketplace designed to make professional equipment more accessible while helping owners monetize their unused assets.

The platform supports three distinct roles:

- **Customers** can explore equipment, manage favorites, book rentals, and pay securely through Stripe.
- **Owners** can list equipment, manage inventory listings, and monitor rental activity and revenue.
- **Administrators** can manage users, moderate equipment listings, and oversee platform-wide rentals and payments.

The application follows a two-part architecture, separating the Next.js frontend from the Express backend.

## Key Features

### Marketplace
- Browse approved equipment across multiple categories.
- Search by equipment name or location.
- Filter by category, rental type, price range, and stock availability.
- Sort listings by price or creation date.
- View detailed equipment information and rental terms.

### Customer Experience
- Email/password and Google authentication.
- Equipment booking with rental dates and quantity selection.
- Dynamic rental price estimation.
- Stripe-hosted checkout.
- Personal rental dashboard and payment history.
- Favorites and wishlist management.
- Profile and profile image management.

### Equipment Owner
- Dedicated owner dashboard with rental statistics.
- Create equipment listings with image uploads.
- Configure pricing, rental periods, stock, and equipment details.
- Edit and delete personal listings.
- Track listing approval status.
- Monitor bookings and rental revenue.

### Administration
- Platform-wide analytics dashboard.
- User management and role assignment.
- Equipment listing approval and rejection.
- Manage and moderate equipment across the platform.
- View and audit all platform rentals and payments.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | Next.js 16, React 19, TypeScript 5 |
| Styling | Tailwind CSS 4, Base UI |
| Authentication | Better Auth 1.7 |
| Backend | Node.js, Express 5 |
| Database | MongoDB 7 (Native Driver) |
| Authorization | JWT, JWKS, jose |
| Payments | Stripe Checkout |
| Image Hosting | ImgBB |
| Deployment | Vercel, Render / Railway |

## System Architecture

NextGear separates presentation, authentication, business logic, and data access into independent layers.

```text
                   ┌──────────────────────┐
                   │       Browser        │
                   │     React 19 UI      │
                   └──────────┬───────────┘
                              │ HTTPS
                              ▼
                   ┌──────────────────────┐
                   │     Next.js 16       │
                   │                      │
                   │  App Router / SSR    │
                   │  Server Actions      │
                   │  Better Auth         │
                   │  JWT Generation      │
                   │  Stripe Checkout     │
                   └───────┬───────┬──────┘
                           │       │
                     Bearer JWT   Stripe SDK
                           │       │
              ┌────────────▼──┐  ┌─▼────────────┐
              │ Express 5 API │  │   Stripe     │
              │               │  │   Checkout   │
              │ JWT Verify    │  └──────────────┘
              │ Role Guards   │
              │ Business Logic│
              └───────┬───────┘
                      │
                      ▼
              ┌───────────────┐
              │ MongoDB Atlas │
              │               │
              │ Users         │
              │ Equipment     │
              │ Favorites     │
              │ Bookings      │
              └───────────────┘
```

### Request Lifecycle

1. Users authenticate through Better Auth.
2. Next.js server-side helpers retrieve the authenticated session.
3. Protected operations obtain a short-lived JWT.
4. The frontend sends the JWT to the Express API through the Authorization header.
5. Express verifies the token against Better Auth's JWKS endpoint.
6. Backend middleware enforces role-based permissions.
7. Authorized requests interact with MongoDB and return the required data.

## Authentication & Authorization

NextGear uses **Better Auth** for authentication and JWT-based authorization for communication between the frontend and backend.

### Authentication
- Email/password authentication.
- Google OAuth.
- MongoDB-backed session management.
- New accounts receive the `customer` role by default.
- Role assignment is restricted from public sign-up.

### Role-Based Access Control

| Permission | Customer | Owner | Admin |
|---|:---:|:---:|:---:|
| Browse equipment | ✓ | ✓ | ✓ |
| Manage favorites | ✓ | — | — |
| Book equipment | ✓ | — | — |
| Manage own equipment | — | ✓ | ✓ |
| View own rental activity | ✓ | ✓ | ✓ |
| Approve listings | — | — | ✓ |
| Manage users and roles | — | — | ✓ |
| View all rentals | — | — | ✓ |

### Security Layers

**Frontend**
- Server-side session validation.
- Role-protected dashboard layouts.
- Route protection through Next.js proxy.
- Server-side API communication.

**Backend**
- JWT verification using `jose`.
- Public-key validation through Better Auth JWKS.
- Role-specific authorization middleware.
- Ownership checks for protected resources.
- HTTP `401 Unauthorized` and `403 Forbidden` responses.

Backend authorization remains the primary security boundary; frontend route protection provides an additional access-control layer.

## Payment Integration

NextGear uses Stripe Checkout to handle equipment rental payments.

### Payment Workflow

```text
Customer submits booking
          │
          ▼
Next.js Checkout API
          │
          ▼
Create Stripe Checkout Session
          │
          ▼
Stripe Hosted Checkout
          │
          ├── Cancelled → Cancel Page
          │
          ▼
       Successful Payment
          │
          ▼
    Payment Success Page
          │
          ▼
 Retrieve Stripe Session
          │
          ▼
 Validate Payment & Customer
          │
          ▼
 Express Backend Verification
          │
          ▼
     MongoDB Booking
```

### Payment Security
- Stripe-hosted checkout keeps card details outside NextGear's application servers.
- Stripe sessions are retrieved and verified server-side.
- Customer ownership of the checkout session is checked.
- The backend independently verifies payment status.
- Duplicate booking creation is prevented using the Stripe session ID.

**Note:** Stripe webhook integration and server-side price recalculation are planned improvements for production hardening.

## Project Structure

```text
NextGear-Equipment-Rental-Platform/
│
├── nextgear-frontend/
│   └── src/
│       ├── app/
│       │   ├── (auth)/
│       │   ├── (dashboard)/
│       │   │   ├── customer/
│       │   │   ├── owner/
│       │   │   └── admin/
│       │   ├── browse-equipments/
│       │   ├── api/
│       │   ├── success/
│       │   └── cancel/
│       │
│       ├── components/
│       ├── hooks/
│       ├── lib/
│       │   ├── actions/
│       │   ├── api/
│       │   ├── core/
│       │   ├── auth.ts
│       │   └── stripe.ts
│       │
│       └── proxy.ts
│
├── nextgear-backend/
│   ├── index.js
│   ├── package.json
│   └── .env
│
└── README.md
```

## API Overview

**Base URL:** [NextGear-Backend](https://nextgear-backend.vercel.app)

Protected endpoints require a Bearer JWT:

```http
Authorization: Bearer <jwt>
```

### Main Endpoints

| Method | Endpoint | Access |
|---|---|---|
| GET | `/` | Public |
| GET | `/equipments` | Public |
| GET | `/equipments/:id` | Authenticated |
| GET | `/users` | Admin |
| PATCH | `/update-userRole/:id` | Admin |
| POST | `/add-equipment` | Owner |
| GET | `/owner-equipments` | Owner |
| PATCH | `/update-equipment/:id` | Owner / Admin |
| DELETE | `/delete-equipment/:id` | Owner / Admin |
| GET | `/all-equipments` | Admin |
| PATCH | `/update-equipment-status/:id` | Admin |
| POST | `/add-favorite` | Customer |
| GET | `/my-favorites` | Customer |
| POST | `/verified-bookings` | Customer |
| GET | `/rentals` | Customer / Owner |
| GET | `/all-rentals` | Admin |
| GET | `/customer-dashboard-info` | Customer |
| GET | `/owner-dashboard-info` | Owner |
| GET | `/admin-dashboard-info` | Admin |

## Getting Started

### Prerequisites

- Node.js 20+
- npm
- MongoDB Atlas or local MongoDB
- Stripe account
- Google OAuth credentials
- ImgBB API key

### 1. Clone the Repository

```bash
git clone https://github.com/FarhanTips/NextGear-Equipment-Rental-Platform.git

cd NextGear-Equipment-Rental-Platform
```

### 2. Configure the Backend

```bash
cd nextgear-backend
npm install
```

Create a `.env` file:

```env
MONGODB_URL=your_mongodb_connection_string
STRIPE_SECRET_KEY=your_stripe_secret_key
FRONTEND_URL=http://localhost:5000
port=5000
```

Start the backend:

```bash
node index.js
```

### 3. Configure the Frontend

Open another terminal:

```bash
cd nextgear-frontend
npm install
```

Create a `.env.local` file:

```env
BETTER_AUTH_SECRET=your_random_secret
BETTER_AUTH_URL=http://localhost:3000

MONGODB_URL=your_mongodb_connection_string

NEXT_PUBLIC_API_URL=http://localhost:5000

NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

STRIPE_SECRET_KEY=your_stripe_secret_key
```

### 4. Start the Frontend

```bash
npm run dev
```

Open:

`http://localhost:3000`

### 5. Configure External Services

**MongoDB Atlas**
- Create a cluster and database user.
- Configure network access.
- Add the connection string to both applications.

**Google OAuth**
- Configure the OAuth consent screen and credentials.
- Add the authorized origin:
  `http://localhost:3000`
- Add the redirect URI:
  `http://localhost:3000/api/auth/callback/google`

**Stripe**
- Use test mode for development.
- Configure the Stripe secret key in both applications.

**ImgBB**
- Generate an API key and configure it in the frontend environment.

## First Admin Account

New registrations automatically receive the `customer` role.

To create the first administrator:

1. Register an account.
2. Open MongoDB Atlas.
3. Navigate to `NextGear` → `user`.
4. Find your account and update:

```json
{
  "userRole": "admin"
}
```

5. Sign out and sign in again.

The administrator can subsequently manage user roles through the admin dashboard.

## Available Scripts

### Frontend

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

### Backend

| Command | Description |
|---|---|
| `node index.js` | Start Express server |
| `node --watch index.js` | Start with automatic restart |

## Deployment

NextGear uses separate deployment targets for the frontend and backend.

| Application | Deployment |
|---|---|
| Frontend Demo | [NextGear-Frontend](https://nextgear-frontend.vercel.app) |
| Backend API | [NextGear-Backend](https://nextgear-backend.vercel.app) |
| Database | MongoDB Atlas |

### Deployment Checklist

- Configure all frontend and backend environment variables.
- Set the production `BETTER_AUTH_URL`.
- Set the frontend `NEXT_PUBLIC_API_URL` to the deployed backend.
- Set the backend `FRONTEND_URL` to the deployed frontend.
- Configure MongoDB Atlas network access.
- Update Google OAuth production URLs.
- Verify backend connectivity to the Better Auth JWKS endpoint.
- Configure production Stripe credentials.
- Restrict backend CORS to trusted frontend origins.
- Create the initial administrator account.

## Current Limitations & Future Improvements

- **Booking lifecycle:** Owner-side booking approval and equipment return workflows.
- **Inventory management:** Automatic stock updates after successful bookings.
- **Payment security:** Server-side rental price recalculation and Stripe webhook integration.
- **Notifications:** Automated booking confirmation and email notifications.
- **Reviews:** User-generated equipment reviews and ratings.
- **Search:** Dedicated database text indexing for improved search performance.
- **Testing:** Automated unit and integration tests.
- **Currency:** Multi-currency support.

## License

Built as a full-stack equipment rental marketplace project, demonstrating modern web development, authentication, role-based authorization and payment integration.

You are welcome to explore, fork, and learn from this project. Attribution is appreciated.

---

<p align="center">
  <strong>NextGear ⚙️</strong>
  <br />
  Great projects start with the right gear.
  <br /><br />
  Built with Next.js, Express, MongoDB, Better Auth & Stripe.
</p>