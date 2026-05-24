#  Voyanta — Full-Stack Vehicle Rental Platform

Voyanta is a complete full-stack vehicle rental web application designed for customers to browse vehicles, view vehicle details, make reservations, and manage rental-related payments. The system also includes a separate admin panel where administrators can manage vehicles, update vehicle features, manage reservations, monitor payments, and maintain vehicle records.

This project was developed as an academic and portfolio-level full-stack web application to demonstrate frontend development, backend API development, database integration, authentication, admin dashboard management, CRUD operations, and deployment readiness.

---

## 🌐 Live Demo

> Add your deployed links here after hosting.

- Frontend Live Demo: https://your-frontend-link.vercel.app
- Backend API: https://your-backend-link.onrender.com
- GitHub Repository: https://github.com/your-username/voyanta-vehicle-rental-platform

---

## 🔐 Demo Login Credentials

| Role | Email | Password |
|---|---|---|
| Admin | admin@voyanta.com | password123 |
| Customer | john@example.com | password123 |

---

## 📌 Project Overview

The main purpose of Voyanta is to provide a modern online vehicle rental platform where customers can easily explore available vehicles, make reservations, and track rental-related payment records.

The admin side allows authorized administrators to manage vehicles, update vehicle availability, add or edit vehicle features, review reservations, manage payments, and handle vehicle maintenance records.

This project is suitable for demonstrating practical full-stack development knowledge for internships, academic submissions, and portfolio presentation.

---

## ✨ Main Features

### 👤 Customer Features

- Customer registration and login
- Browse available rental vehicles
- View detailed vehicle information
- Search and filter vehicles
- Make vehicle reservations
- View reservation details
- Cancel reservations
- Submit feedback/reviews
- Customer profile management
- Responsive user interface

---

### 🛠️ Admin Features

- Admin login with JWT authentication
- Admin dashboard
- Add new vehicles
- Edit vehicle details
- Delete vehicles
- Change vehicle availability/status
- Add and update vehicle features
- Manage customer records
- View and manage reservations
- Start and complete rentals
- View payment records
- Update payment status
- Schedule vehicle maintenance
- Complete maintenance records
- View basic revenue/report analytics

---

### 🚘 Vehicle Management

Admin can manage vehicle information such as:

- Vehicle name
- Brand
- Model
- Category
- Price per day
- Vehicle image
- Availability status
- Fuel type
- Transmission type
- Seat capacity
- Vehicle features

Example vehicle features:

```txt
Air Conditioning, GPS Navigation, Bluetooth, Full Insurance, Reverse Camera
```

---

## 💳 Payment Functionality

The project includes a basic payment management workflow.

When a customer creates a reservation, a payment record is created with a pending status. The admin can view all payment records and update the payment status after verification.

This is a demo payment system created for project demonstration purposes. It does not include a real payment gateway integration.

---

## 🧰 Tech Stack

### Frontend

- React.js
- TypeScript
- Vite
- Tailwind CSS
- Axios
- React Router

### Backend

- Node.js
- Express.js
- MongoDB
- JWT Authentication
- dotenv
- CORS
- Multer/File Upload Support


---

## 🗂️ Project Structure

```txt
voyanta-vehicle-rental-platform/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── index.tsx
│   │   └── index.css
│   ├── public/
│   ├── package.json
│   ├── vite.config.ts
│   └── .env.example
│
├── backend/
│   ├── src/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── uploads/
│   ├── package.json
│   └── .env.example
│
├── screenshots/
├── README.md
└── .gitignore
```

---

## 📡 API Endpoints Summary

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | /api/auth/login | Public | Login and return JWT |
| POST | /api/auth/register | Public | Register new customer |
| GET | /api/auth/me | Bearer Token | Get current user |
| GET | /api/vehicles | Public | List vehicles |
| POST | /api/vehicles | Admin | Create vehicle |
| PUT | /api/vehicles/:id | Admin | Update vehicle |
| PATCH | /api/vehicles/:id/status | Admin | Change vehicle status |
| DELETE | /api/vehicles/:id | Admin | Delete vehicle |
| GET | /api/customers | Admin | List all customers |
| GET | /api/customers/me | Customer | Get customer profile |
| PUT | /api/customers/me | Customer | Update customer profile |
| GET | /api/reservations | Bearer Token | View reservations |
| POST | /api/reservations | Bearer Token | Create reservation |
| PATCH | /api/reservations/:id/cancel | Bearer Token | Cancel reservation |
| GET | /api/rentals | Admin | List all rentals |
| POST | /api/rentals | Admin | Start a rental |
| PATCH | /api/rentals/:id/complete | Admin | Complete rental |
| GET | /api/payments | Admin | List payments |
| PUT | /api/payments/:id | Admin | Update payment |
| GET | /api/maintenance | Admin | View maintenance records |
| POST | /api/maintenance | Admin | Schedule maintenance |
| PATCH | /api/maintenance/:id/complete | Admin | Mark maintenance as complete |
| POST | /api/feedback | Customer | Submit feedback |
| GET | /api/reports | Admin | View revenue/report analytics |

---


## 🖥️ Screenshots

> Add your screenshots inside a folder named `screenshots`.

Recommended screenshots:
Home Page
![img_2.png](img_2.png)
Vehicle Listing Page
![img_3.png](img_3.png)
Vehicle Details Page
![img_4.png](img_4.png)
Login Page
![img_6.png](img_6.png)
Sign up Page
![img_5.png](img_5.png)
Customer Dashboard
![img_7.png](img_7.png)
Admin Dashboard
![img_8.png](img_8.png)
Vehicle Management Page
![img_9.png](img_9.png)
Payment Management Page
![img_10.png](img_10.png)
Maintenance Page
![img_11.png](img_11.png)



##  Learning Outcomes

Through this project, I improved my knowledge of:

- Full-stack application development
- React component-based frontend development
- TypeScript-based frontend structure
- Tailwind CSS UI styling
- REST API development
- PostgreSQL database integration
- JWT authentication
- Admin and customer role management
- CRUD operations
- Image upload handling
- Payment status management
- Reservation and rental workflow
- Git and GitHub version control
- Deployment preparation for portfolio projects

---

##  Future Improvements

- Add real payment gateway integration
- Add advanced vehicle search and filtering
- Add vehicle availability calendar
- Add booking approval/rejection workflow
- Add email notifications
- Add SMS notifications
- Add user profile image upload
- Add admin dashboard charts
- Add PDF invoice generation
- Add online payment receipt generation
- Add cloud image storage using Cloudinary or Firebase
- Improve reporting and analytics
- Add automated testing

---

##  Author

**Pabodha Thennakoon**

- GitHub: https://github.com/your-username
- LinkedIn: https://www.linkedin.com/in/your-linkedin-profile
- Email: [pthennakoon25@gmail.com]()

---

## 📌 Project Status

This project is currently developed as a portfolio and academic full-stack project. It is suitable for demonstrating full-stack development, admin dashboard functionality, vehicle management, reservation workflow, authentication, database integration, and basic payment management.

---

## ⭐ Portfolio Note

This project is part of my software development portfolio and is prepared to showcase practical web development skills for internship and entry-level software engineering opportunities.