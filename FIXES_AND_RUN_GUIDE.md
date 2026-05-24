# Voyanta Vehicle Rental Platform — Fixed Version

## What I fixed

- Fixed backend TypeScript build error in JWT token generation.
- Fixed frontend reservation confirmation error: `await` was used inside a non-async `setTimeout` callback.
- Fixed customer reservation creation flow so logged-in customers can create bookings correctly.
- Fixed login/register context handling so the customer profile is stored after authentication.
- Fixed vehicle update payload so `dailyRate` is also sent to the backend.
- Added PostgreSQL `pgcrypto` extension creation in migration because the database uses `gen_random_uuid()`.
- Verified backend build with `npm run build`.
- Verified frontend production build with `npm run build`.
- Cleaned the project package so it does not include heavy `node_modules`, `.idea`, or generated `dist` folders.

## Main features included

### Customer side
- Modern landing page
- Vehicle catalogue
- Vehicle detail page
- Login and registration
- Reservation flow
- Insurance option
- Payment method selection
- Customer dashboard
- Feedback support

### Admin side
- Admin dashboard
- Vehicle management
- Customer management
- Reservation management
- Rental management
- Payment management
- Maintenance management
- Reports / analytics page

## How to run

### 1. Create PostgreSQL database

```sql
CREATE DATABASE voyanta_db;
```

### 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
npm run db:migrate
npm run db:seed
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

### 3. Frontend setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## Demo login

| Role | Email | Password |
|---|---|---|
| Admin | admin@voyanta.com | password123 |
| Customer | john@example.com | password123 |

## Important note

This version requires PostgreSQL. Before running the backend, make sure your `.env` file has the correct database password:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/voyanta_db
```
