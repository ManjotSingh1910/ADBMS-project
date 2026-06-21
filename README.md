# DriveEase — Vehicle Rental Management System
## ADBMS College Project | Spring Boot + React + PostgreSQL + Docker

---

## 🚀 Quick Start (Docker — One Command)

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running

### Run the entire stack
```bash
cd "ADBMS project"
docker-compose up --build
```

That's it! Docker will:
1. Start PostgreSQL, create the database, and load sample data
2. Build and start the Spring Boot backend
3. Build and start the React frontend via Nginx

### Access the application
| Service   | URL                        |
|-----------|----------------------------|
| Frontend  | http://localhost:3000       |
| Backend API | http://localhost:8080/api |
| Database  | localhost:5432              |

### Default login credentials
| Role  | Email                   | Password  |
|-------|-------------------------|-----------|
| Admin | admin@driveease.com     | Admin@123 |
| User  | rahul@example.com       | User@123  |
| User  | priya@example.com       | User@123  |

---

## 🛑 Stop the application
```bash
docker-compose down
```

To also delete the database volume:
```bash
docker-compose down -v
```

---

## 📁 Project Structure

```
ADBMS project/
├── docker-compose.yml          # Orchestrates all services
├── db/
│   └── init.sql                # PostgreSQL schema + sample data
├── backend/                    # Spring Boot (Java 17, Maven)
│   ├── Dockerfile
│   ├── pom.xml
│   └── src/main/java/com/vehiclerental/
│       ├── config/             # Security, CORS config
│       ├── controller/         # REST API controllers
│       ├── dto/                # Request/Response DTOs
│       ├── entity/             # JPA entities
│       ├── exception/          # Global exception handling
│       ├── repository/         # Spring Data JPA repos
│       ├── security/           # JWT auth
│       └── service/            # Business logic
└── frontend/                   # React + Vite
    ├── Dockerfile
    ├── nginx.conf
    └── src/
        ├── api/                # Axios API calls
        ├── components/         # Reusable UI components
        ├── context/            # Auth context
        ├── pages/              # Route pages
        └── routes/             # Protected route wrappers
```

---

## 🗄️ Database Schema

### Tables
| Table      | Description                              |
|------------|------------------------------------------|
| roles      | User roles (ROLE_USER, ROLE_ADMIN)       |
| users      | Registered users with role FK            |
| categories | Vehicle categories (Sedan, SUV, etc.)    |
| vehicles   | Vehicle inventory with specs             |
| bookings   | Rental bookings with date constraints    |
| payments   | Payment records linked to bookings       |

### Key Constraints
- `users.email` — UNIQUE
- `vehicles.license_plate` — UNIQUE
- `bookings.return_date > bookings.pickup_date` — CHECK
- `bookings.status` — ENUM CHECK (PENDING/CONFIRMED/CANCELLED/COMPLETED)
- `payments.status` — ENUM CHECK (PENDING/PAID/FAILED)
- Double-booking prevented at service layer via overlap query

---

## 🔌 REST API Summary

### Auth
| Method | Endpoint              | Description       |
|--------|-----------------------|-------------------|
| POST   | /api/auth/register    | Register new user |
| POST   | /api/auth/login       | Login, get JWT    |

### Vehicles (Public)
| Method | Endpoint              | Description               |
|--------|-----------------------|---------------------------|
| GET    | /api/vehicles         | Search/filter vehicles    |
| GET    | /api/vehicles/{id}    | Get vehicle details       |
| GET    | /api/categories       | List all categories       |

### Bookings (Auth required)
| Method | Endpoint                    | Description        |
|--------|-----------------------------|--------------------|
| POST   | /api/bookings               | Create booking     |
| GET    | /api/bookings/my            | My bookings        |
| GET    | /api/bookings/{id}          | Booking details    |
| PUT    | /api/bookings/{id}/cancel   | Cancel booking     |

### Payments (Auth required)
| Method | Endpoint                        | Description           |
|--------|---------------------------------|-----------------------|
| POST   | /api/payments/{bookingId}       | Process payment       |
| GET    | /api/payments/booking/{id}      | Payment for booking   |

### Admin (ROLE_ADMIN required)
| Method | Endpoint                          | Description              |
|--------|-----------------------------------|--------------------------|
| GET    | /api/admin/stats                  | Dashboard statistics     |
| GET    | /api/admin/users                  | All users                |
| DELETE | /api/admin/users/{id}             | Delete user              |
| PUT    | /api/admin/users/{id}/role        | Change user role         |
| POST   | /api/admin/vehicles               | Add vehicle              |
| PUT    | /api/admin/vehicles/{id}          | Update vehicle           |
| DELETE | /api/admin/vehicles/{id}          | Delete vehicle           |
| GET    | /api/admin/bookings               | All bookings             |
| PUT    | /api/admin/bookings/{id}/status   | Update booking status    |

---

## 🏗️ Architecture

```
[Browser]
    │
    ▼
[Nginx :80]  ──── /api/* ────▶  [Spring Boot :8080]
    │                                   │
    │ (React SPA)                       ▼
    │                           [PostgreSQL :5432]
    ▼
[React App]
```

**Technologies:**
- Backend: Spring Boot 3.2, Spring Security 6, Spring Data JPA, JJWT 0.11.5, Lombok
- Frontend: React 18, React Router v6, Axios, React Icons, React Datepicker
- Database: PostgreSQL 16
- Infra: Docker, Docker Compose, Nginx (Alpine), Eclipse Temurin JRE 17

---

## 📊 ER Diagram Description

```
roles ──< users >── bookings >── payments
              │         │
              │      vehicles >── categories
              │         │
              └─────────┘
```

**Relationships:**
- `roles` 1──N `users` (each user has one role)
- `users` 1──N `bookings` (user can have many bookings)
- `vehicles` 1──N `bookings` (vehicle can have many bookings over time)
- `categories` 1──N `vehicles` (category groups multiple vehicles)
- `bookings` 1──1 `payments` (each booking has one payment record)

---

## 🎓 Academic Notes (ADBMS Concepts Demonstrated)

| Concept | Where |
|---------|-------|
| Normalization (3NF) | All tables — no transitive dependencies |
| Primary/Foreign Keys | All relationships use FK constraints |
| CHECK Constraints | Status enums, date ordering, price > 0 |
| UNIQUE Constraints | email, license_plate |
| Indexes | bookings(vehicle_id, dates) for overlap queries |
| Transactions | BookingService.createBooking() — @Transactional |
| CRUD | All entities fully support Create, Read, Update, Delete |
| Joins | BookingResponse aggregates data from users, vehicles, payments |
| Aggregate Queries | Admin stats: SUM(revenue), COUNT(bookings) |
| Concurrency Safety | @Transactional prevents double-booking race conditions |
