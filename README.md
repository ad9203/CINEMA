# 🎬 CINEMA — Full-Stack Movie Ticket Booking Platform     

Link - https://cinema-frontend-6x0b.onrender.com/

**A full-stack movie ticket booking application built with React, Spring Boot, and PostgreSQL.**

CINEMA is a web-based movie ticket booking platform that allows users to discover movies, explore theatres and showtimes, select seats, and manage their bookings through an intuitive interface.

The application combines a responsive React frontend with a RESTful Spring Boot backend, PostgreSQL persistence, JWT-based authentication, and email verification.

**Live Demo:** https://cinema-frontend-6x0b.onrender.com/  
**GitHub Repository:** https://github.com/ad9203/CINEMA

---

## 🚀 Key Features

### 🎥 Movie Discovery
- Browse available movies through a responsive interface.
- Filter movie listings based on the selected city.
- View movie information, descriptions, posters, and ratings using TMDB integration.
- Explore available theatres and showtimes.

### 🎟️ Interactive Seat Selection
- Interactive theatre seat-selection interface.
- Visual distinction between available, selected, and booked seats.
- Dynamic ticket price calculation based on selected seats.
- Maximum seat-selection limit of 10 seats per booking.
- Booking availability validation before confirming a reservation.

### 🔐 Authentication & Authorization
- User registration and login.
- Secure password hashing using BCrypt.
- JWT-based authentication.
- Spring Security integration.
- Email verification during registration.
- Resend email verification functionality.
- Forgot-password and password-reset workflows.
- Protected routes for authenticated users.

### 📋 Booking Management
- Select movies, theatres, showtimes, and seats.
- Create and manage movie bookings.
- View personal booking history.
- Validate seat availability before booking.
- Maintain booking and seat relationships in PostgreSQL.

### 📧 Email Notifications
- Email verification through Brevo HTTP API.
- Secure, randomly generated verification tokens.
- SHA-256 hashing of verification tokens before database storage.
- Verification token expiration.
- Resend verification email support.

### 🌆 City-Based Experience
- Select a city dynamically.
- Display movies and relevant show information based on the selected city.
- Maintain city selection through the application context.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| UI Icons | Lucide React |
| Backend | Java 21, Spring Boot |
| API Architecture | RESTful APIs |
| Security | Spring Security, JWT |
| Password Security | BCrypt |
| Database | PostgreSQL |
| Database Access | Spring JDBC / JdbcTemplate |
| External Movie API | TMDB API |
| Email Service | Brevo API |
| Frontend Deployment | Render Static Site |
| Backend Deployment | Render Web Service |
| Version Control | Git and GitHub |

---

## 🏗️ System Architecture

CINEMA follows a client-server architecture. The React frontend communicates with the Spring Boot backend through REST APIs. The backend handles authentication, business logic, database operations, and external service integrations.

```text
                 USER
                  |
                  v
        +---------------------+
        |    React Frontend   |
        |    React + Vite     |
        +---------------------+
                  |
                  | HTTP / REST API
                  v
        +---------------------+
        |   Spring Boot API   |
        |                     |
        |  Controllers        |
        |  Services           |
        |  Repositories       |
        |  Security / JWT     |
        +---------------------+
             |          |
             |          |
             v          v
       +-----------+  +----------------+
       | PostgreSQL|  | External APIs  |
       | Database  |  |                |
       |           |  | TMDB           |
       | Users     |  | Brevo          |
       | Movies    |  +----------------+
       | Shows     |
       | Seats     |
       | Bookings  |
       +-----------+
```

### Application Request Flow

1. The user interacts with the React frontend.
2. The frontend sends an HTTP request to the Spring Boot backend.
3. Spring Security validates authentication where required.
4. Controllers receive requests and delegate business operations to service classes.
5. Services execute application logic and communicate with repositories.
6. JdbcTemplate executes SQL queries against PostgreSQL.
7. The backend returns structured JSON responses to the frontend.

---

## 🗄️ Database Design

CINEMA uses PostgreSQL for persistent storage and relational data management.

Core entities include:

| Table | Responsibility |
|---|---|
| users | Stores user accounts, credentials, roles, and verification status |
| movies | Stores movie information |
| theatres | Stores theatre information |
| shows | Stores movie showtimes |
| seats | Stores theatre seat information |
| bookings | Stores user booking information |
| booking_seats | Maps bookings to selected seats |
| email_verification_tokens | Manages email verification tokens |
| password_reset_tokens | Manages password-reset tokens |

### Important Relationships

- A user can have multiple bookings.
- A movie can have multiple shows.
- A theatre can host multiple shows.
- A show has multiple seats.
- A booking can contain multiple seats.
- Booking-seat relationships are maintained through the `booking_seats` table.

Foreign keys maintain referential integrity across related records.

---

## 🔄 Booking Workflow

The booking process follows this sequence:

```text
Login / Authentication
        |
        v
Select City
        |
        v
Browse Movies
        |
        v
Select Movie
        |
        v
Choose Theatre & Show
        |
        v
View Available Seats
        |
        v
Select Seats
        |
        v
Validate Availability
        |
        v
Create Booking
        |
        v
Booking Confirmation
        |
        v
View Booking History
```

### Booking Integrity

Seat availability is an important part of a ticket-booking application.

CINEMA uses backend-side validation to prevent users from booking seats that are already unavailable.

Database transactions should be used to ensure that booking creation and seat assignment succeed or fail together. Concurrent booking requests also require appropriate database locking or conflict handling to prevent double booking.

---

## 🔐 Security Implementation

Security is implemented at both the application and API levels.

- Passwords are stored as BCrypt hashes instead of plain text.
- JWT tokens are used to authenticate protected API requests.
- Spring Security manages endpoint authorization.
- Public endpoints are explicitly configured.
- Protected endpoints require authentication.
- Email verification tokens are generated using `SecureRandom`.
- Only SHA-256 hashes of verification tokens are stored in the database.
- Verification tokens expire after 30 minutes.
- Password-reset workflows use dedicated reset tokens.

---

## 📂 Project Structure

The repository is organized into separate frontend and backend applications.

```text
CINEMA/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/cinema/backend/
│   │   │   │   ├── config/
│   │   │   │   ├── controller/
│   │   │   │   ├── dto/
│   │   │   │   ├── repository/
│   │   │   │   ├── security/
│   │   │   │   └── service/
│   │   │   │
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   │
│   │   └── test/
│   ├── Dockerfile
│   └── pom.xml
│
├── frontend/
│   └── frontend/
│       ├── public/
│       ├── src/
│       │   ├── components/
│       │   ├── context/
│       │   ├── pages/
│       │   ├── routes/
│       │   └── services/
│       ├── index.html
│       └── package.json
│
└── README.md
```

---

## ⚙️ Getting Started

Follow these instructions to run CINEMA locally.

### Prerequisites

Make sure you have installed:

- Java 21 or later
- Node.js and npm
- PostgreSQL
- Git
- Maven (or use the included Maven Wrapper)

### 1. Clone the Repository

```bash
git clone https://github.com/ad9203/CINEMA.git

cd CINEMA
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Configure the required environment variables.

| Variable | Description |
|---|---|
| DB_HOST | PostgreSQL host |
| DB_PORT | PostgreSQL port |
| DB_NAME | Database name |
| DB_USER | Database username |
| DB_PASSWORD | Database password |
| JWT_SECRET | Secret used for signing JWTs |
| TMDB_READ_ACCESS_TOKEN | TMDB API access token |
| BREVO_API_KEY | Brevo API key |
| BREVO_SENDER_EMAIL | Verified sender email |
| FRONTEND_URL | Frontend application URL |

Use your own credentials and never commit secrets to GitHub.

Build the backend:

```bash
.\mvnw.cmd clean package
```

Run the application:

```bash
.\mvnw.cmd spring-boot:run
```

The backend runs on:

```text
http://localhost:8080
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend/frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

Start the frontend:

```bash
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

---

## 🌐 Deployment

CINEMA is deployed using Render.

| Component | Deployment |
|---|---|
| Frontend | Render Static Site |
| Backend | Render Web Service |
| Database | Render PostgreSQL |

**Live Application:** https://cinema-frontend-6x0b.onrender.com/

The frontend communicates with the deployed backend through the `VITE_API_BASE_URL` environment variable.

Backend configuration and secrets are managed through deployment environment variables.

---

## 🧠 Engineering Challenges & Learnings

Developing CINEMA involved working through several practical full-stack engineering challenges:

**1. Authentication and Authorization**

Implemented JWT authentication with Spring Security, password hashing, protected routes, and email verification.

**2. Relational Database Design**

Designed relationships between users, movies, theatres, shows, seats, and bookings using PostgreSQL foreign keys.

**3. Booking and Seat Availability**

Worked on validating seat availability and maintaining consistency between booking records and selected seats.

**4. External API Integration**

Integrated TMDB for movie information and Brevo for transactional email delivery.

**5. Production Deployment**

Configured frontend and backend deployment, environment variables, CORS, database connectivity, and production API communication.

**6. Debugging Production Issues**

Worked through issues involving HTTP 403 responses, email verification links, frontend routing, CORS, and deployment configuration.

These experiences helped connect backend concepts with real application behavior and production deployment requirements.

---

## 🔮 Future Improvements

- Implement Redis-based seat reservation and temporary seat locking.
- Add robust concurrency control for simultaneous booking requests.
- Integrate a payment gateway.
- Introduce automated backend and frontend testing.
- Add theatre administration and show management.
- Improve application monitoring and centralized logging.
- Add booking cancellation and refund workflows.

---

## 👨‍💻 Author

**Aditya Prakash Nathan**

Computer Science Engineering Graduate | Full-Stack Developer

Interested in building scalable web applications, backend systems, and practical software engineering solutions.

- GitHub: https://github.com/ad9203

---

## ⭐ If You Like This Project

If you find CINEMA interesting, consider giving the repository a star!

**Built with React, Java, Spring Boot, and PostgreSQL.**
