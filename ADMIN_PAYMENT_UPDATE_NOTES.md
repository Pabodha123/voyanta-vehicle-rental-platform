# Admin, Vehicle Feature, and Payment Fix Notes

## Demo logins

| Role | Email | Password |
|---|---|---|
| Admin | admin@voyanta.com | password123 |
| Customer | john@example.com | password123 |

## What was fixed

1. Admin login now redirects admins to `/admin/dashboard` and customers to `/customer/dashboard`.
2. A demo admin button was added on the login page.
3. Backend now creates a default admin automatically on startup if the admin account is missing.
4. Admin vehicle management supports:
   - Add vehicle
   - Edit vehicle
   - Delete vehicle
   - Change vehicle status
   - Change vehicle features / included items
5. Vehicle detail page now shows custom admin-added features when available.
6. Payment flow was checked and fixed:
   - Customer booking creates a pending payment record.
   - Admin can view payments.
   - Admin can mark pending payments as completed.
   - Backend payment status now accepts `completed` correctly.

## Important run order

### Backend

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

### Frontend

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

## Environment variables

Backend `.env` must contain:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_min_32_chars
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:5173
ADMIN_NAME=Admin User
ADMIN_EMAIL=admin@voyanta.com
ADMIN_PASSWORD=password123
```

Frontend `.env` must contain:

```env
VITE_API_URL=http://localhost:5000/api
```
