# ShiftBox — Packers & Movers Management System (Frontend)

A React + Tailwind CSS frontend for a Packers & Movers Management System, built from the
system's use-case diagram covering three roles: **Customer**, **Service Provider / Transporter**,
and **Admin**.

This is a frontend-only demo: all data (users, bookings, services, vehicles, payments,
disputes) lives in React state (`src/context/AppContext.jsx`) and resets on page reload.
There is no backend — "Razorpay" payments, OTP login, and notifications are all simulated
so you can click through every use case end to end.

## Tech stack

- React 18 + React Router 6
- Tailwind CSS (custom design tokens — see `tailwind.config.js`)
- lucide-react icons
- Vite

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Logging in (mock OTP)

From the landing page, choose a role and enter any name/email, then click **Send OTP**.
The demo OTP code is shown in the toast notification — enter it to log in. New emails
create a fresh account automatically; existing seeded accounts (see below) load their
existing data.

Seeded accounts you can use to explore existing data:

| Role | Email |
|---|---|
| Customer | `aditi.sharma@example.com` |
| Customer | `rohan.mehta@example.com` |
| Provider | `suresh.transport@example.com` |
| Provider | `citymove.logistics@example.com` |
| Admin | `admin@shiftbox.app` |

## Use cases implemented, by role

**Customer** — Register/Login (OTP), Manage Profile, Search Service, View Services,
Book Service → Create Booking, Make Payment, Cancel Booking, Track Shipment,
Submit Feedback, Raise Dispute.

**Service Provider / Transporter** — Register/Login (OTP), Manage Profile, Manage Services,
Manage Vehicles, Manage Availability, Manage Bookings, Process Payment,
Update Shipment Status, View Earnings.

**Admin** — Manage Users, Manage Service Categories, Manage Bookings,
Manage Vehicles & Staff, Manage Payments & Refunds, Manage Disputes,
Generate Reports & Analytics.

## Project structure

```
src/
  components/       Shared UI: buttons, modals, badges, tracking timeline, toasts
  context/          AppContext.jsx — mock auth + all app state & actions
  data/             mockData.js — seed data
  layouts/          DashboardLayout.jsx — sidebar shell shared by all 3 roles
  pages/
    Landing.jsx      Marketing / role picker
    Login.jsx        Register/Login with mock OTP
    customer/        Customer dashboard pages
    provider/        Provider dashboard pages
    admin/           Admin dashboard pages
  App.jsx           Route definitions
  main.jsx          Entry point
```

## Design notes

The visual language draws on the subject itself — a dashed "route line" (echoing the
`<<includes>>` / `<<extends>>` connectors in the original use-case diagram) is reused as
the signature element in the shipment tracking timeline. Palette: deep navy (trust,
logistics), amber (packing-tape caution accent), teal (in-transit / success states) on a
warm paper background. Type: Space Grotesk for display, Inter for body, JetBrains Mono
for tracking IDs and data.

## Connecting to a real backend

Every write operation (create booking, make payment, update shipment status, etc.) is
centralized in `src/context/AppContext.jsx`. To connect a real API, swap the `useState`
seed data and action callbacks in that file for calls to your backend — the page
components don't need to change.
