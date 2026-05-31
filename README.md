# 🐛 Internal Bug Tracking System

A full-stack bug tracking application for reporting, assigning, tracking, and resolving software bugs. Built as a college/interview-ready project with clean architecture and simple code.

## 🛠️ Tech Stack

| Layer    | Technology                      |
| -------- | ------------------------------- |
| Frontend | React.js + Tailwind CSS v3      |
| Backend  | Java 17 + Spring Boot 3.2       |
| Database | MySQL                           |
| Auth     | JWT (JSON Web Tokens)           |
| Build    | Maven (backend) + Vite (frontend) |

---

## 📁 Project Structure

```
Bug Tracker/
├── backend/                     # Spring Boot REST API
│   ├── pom.xml
│   └── src/main/java/com/bugtracker/
│       ├── config/              # Security, CORS, Data Seeder
│       ├── controller/          # REST Controllers
│       ├── dto/                 # Data Transfer Objects
│       ├── entity/              # JPA Entities
│       ├── enums/               # Enums (Role, Status, etc.)
│       ├── exception/           # Global Exception Handling
│       ├── repository/          # JPA Repositories
│       ├── security/            # JWT Utils & Filters
│       └── service/             # Business Logic
│
├── frontend/                    # React + Vite Application
│   └── src/
│       ├── api/                 # Axios instance
│       ├── components/          # Reusable UI components
│       ├── context/             # Auth Context
│       └── pages/               # Page components
│           ├── user/            # User pages
│           └── admin/           # Admin pages
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Java 17** JDK
- **Maven** (or use `./mvnw`)
- **MySQL 8.0+**
- **Node.js 18+** and npm

### Step 1: Setup MySQL Database

```sql
CREATE DATABASE bugtracker;
```

> The application will auto-create tables on first run using JPA `ddl-auto=update`.

### Step 2: Configure Database Connection

Edit `backend/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/bugtracker
spring.datasource.username=root
spring.datasource.password=password    # Change to your MySQL password
```

### Step 3: Run Backend

```bash
cd backend
mvn spring-boot:run
```

The backend will start on **http://localhost:8080**.

### Step 4: Run Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on **http://localhost:5173**.

---

## 🔐 Demo Credentials

| Role  | Email                   | Password |
| ----- | ----------------------- | -------- |
| Admin | admin@bugtracker.com    | admin123 |
| Dev   | john@bugtracker.com     | dev123   |
| User  | alice@bugtracker.com    | user123  |
| User  | bob@bugtracker.com      | user123  |

> These are auto-created when the database is empty (via `DataSeeder.java`).

---

## 👥 User Roles

### User (Reporter)
- Register and login
- Create, edit, and delete bug reports (before assignment)
- Track bug status and view history
- Dashboard with personal bug statistics

### Admin (Developer)
- View all reported bugs
- Assign bugs to developers
- Update bug status through workflow
- Add resolution notes
- Manage users (change roles, delete)
- Dashboard with system-wide statistics

---

## 🔄 Bug Workflow

```
NEW → ASSIGNED → IN_PROGRESS → TESTING → RESOLVED → CLOSED
```

Each status change is recorded in the **Bug History** for audit tracking.

---

## 📡 REST API Endpoints

### Authentication
| Method | Endpoint            | Access | Description          |
| ------ | ------------------- | ------ | -------------------- |
| POST   | /api/auth/register  | Public | Register new user    |
| POST   | /api/auth/login     | Public | Login, returns JWT   |

### Bug Management
| Method | Endpoint                        | Access | Description              |
| ------ | ------------------------------- | ------ | ------------------------ |
| POST   | /api/bugs                       | User   | Create bug report        |
| GET    | /api/bugs                       | Admin  | Get all bugs             |
| GET    | /api/bugs/my                    | User   | Get user's bugs          |
| GET    | /api/bugs/{id}                  | All    | Get bug details          |
| PUT    | /api/bugs/{id}                  | User   | Edit bug (pre-assign)    |
| DELETE | /api/bugs/{id}                  | User   | Delete bug (pre-assign)  |
| PUT    | /api/bugs/{id}/assign/{devId}   | Admin  | Assign bug to developer  |
| PUT    | /api/bugs/{id}/status           | Admin  | Update bug status        |
| GET    | /api/bugs/{id}/history          | All    | Get bug history          |

### User Management
| Method | Endpoint               | Access | Description         |
| ------ | ---------------------- | ------ | ------------------- |
| GET    | /api/users             | Admin  | List all users      |
| GET    | /api/users/developers  | Admin  | List developers     |
| PUT    | /api/users/{id}/role   | Admin  | Update user role    |
| DELETE | /api/users/{id}        | Admin  | Delete user         |

### Dashboard
| Method | Endpoint               | Access | Description         |
| ------ | ---------------------- | ------ | ------------------- |
| GET    | /api/dashboard/user    | User   | User statistics     |
| GET    | /api/dashboard/admin   | Admin  | Admin statistics    |

---

## 🗄️ Database Schema

### Users
| Column   | Type         | Description        |
| -------- | ------------ | ------------------ |
| id       | BIGINT (PK)  | Auto-increment ID  |
| name     | VARCHAR(100) | User's full name   |
| email    | VARCHAR(100) | Unique email       |
| password | VARCHAR(255) | BCrypt hashed      |
| role     | ENUM         | USER or ADMIN      |

### Bugs
| Column               | Type         | Description          |
| -------------------- | ------------ | -------------------- |
| id                   | BIGINT (PK)  | Auto-increment ID    |
| title                | VARCHAR(200) | Bug title            |
| description          | TEXT         | Detailed description |
| category             | ENUM         | Bug category         |
| severity             | ENUM         | LOW/MEDIUM/HIGH/CRITICAL |
| priority             | ENUM         | LOW/MEDIUM/HIGH/URGENT   |
| status               | ENUM         | Workflow status      |
| created_date         | DATETIME     | Auto-generated       |
| updated_date         | DATETIME     | Auto-updated         |
| reporter_id          | BIGINT (FK)  | Who reported it      |
| assigned_developer_id| BIGINT (FK)  | Who's fixing it      |
| resolution_notes     | TEXT         | Resolution details   |

### Bug History
| Column     | Type         | Description          |
| ---------- | ------------ | -------------------- |
| id         | BIGINT (PK)  | Auto-increment ID    |
| bug_id     | BIGINT (FK)  | Related bug          |
| old_status | VARCHAR(50)  | Previous status      |
| new_status | VARCHAR(50)  | New status           |
| changed_by | BIGINT (FK)  | Who made the change  |
| changed_at | DATETIME     | When it changed      |
| notes      | TEXT         | Change notes         |

---

## 📱 Frontend Pages

1. **Login Page** — Email/password authentication
2. **Register Page** — New user registration
3. **User Dashboard** — Personal bug statistics + recent bugs
4. **Report Bug** — Bug creation form
5. **My Bugs** — Table of user's reported bugs with edit/delete
6. **Bug Details** — Full bug view + edit + history timeline
7. **Admin Dashboard** — System-wide statistics
8. **Manage Bugs** — Full bug table with assign, status update, filters
9. **Manage Users** — User table with role management

---

## 🎨 UI Design

- **White background** with minimal blue, green, and gray palette
- **Clean cards and tables** with subtle borders
- **Responsive layout** with sidebar navigation
- **Color-coded badges** for status and severity
- **Smooth hover effects** and transitions
- **Inter font** for professional typography

---

## 📝 License

This project is for educational purposes. Free to use for college projects and interviews.
