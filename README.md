# RecruitR — Job Portal & Recruitment System

A full-stack Job Portal built with **Java 21 + Spring Boot**, **React**, and **MySQL**. Supports three user roles: Candidate, Recruiter, and Admin with JWT-based authentication and role-based access control.

---

## Features

### Candidate
- Register / Login
- Edit profile (phone, address, skills, education, experience)
- Upload PDF resume
- Browse & search jobs (by title, location)
- View job details & apply
- View applied jobs with status tracking
- Withdraw applications

### Recruiter
- Register / Login (with company name)
- Create, edit, delete job postings
- View all applicants per job
- Update application status (Applied → Under Review → Shortlisted → Rejected → Hired)
- Download candidate resumes

### Admin
- Login
- View and delete all users
- View and delete all job postings

---

## Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Backend    | Java 21, Spring Boot 3.3, Maven   |
| Security   | Spring Security, JWT (jjwt 0.12)  |
| Database   | MySQL, Spring Data JPA, Hibernate |
| Validation | Bean Validation, Lombok           |
| Frontend   | React 19, React Router v7         |
| Styling    | Tailwind CSS v4                   |
| HTTP       | Axios                             |

---

## Folder Structure

```
RecruitR/
├── backend/
│   ├── pom.xml
│   └── src/main/java/com/recruitr/
│       ├── RecruitRApplication.java
│       ├── controller/
│       │   ├── AuthController.java
│       │   ├── JobController.java
│       │   ├── ApplicationController.java
│       │   ├── CandidateController.java
│       │   ├── RecruiterController.java
│       │   ├── AdminController.java
│       │   └── FileController.java
│       ├── service/
│       │   ├── AuthService.java
│       │   ├── JobService.java
│       │   ├── ApplicationService.java
│       │   ├── UserService.java
│       │   └── FileStorageService.java
│       ├── repository/
│       │   ├── UserRepository.java
│       │   ├── JobRepository.java
│       │   ├── ApplicationRepository.java
│       │   ├── CandidateProfileRepository.java
│       │   └── RecruiterProfileRepository.java
│       ├── entity/
│       │   ├── User.java
│       │   ├── CandidateProfile.java
│       │   ├── RecruiterProfile.java
│       │   ├── Job.java
│       │   ├── Application.java
│       │   └── enums/
│       │       ├── Role.java
│       │       ├── JobType.java
│       │       └── ApplicationStatus.java
│       ├── dto/
│       │   ├── RegisterRequest.java
│       │   ├── LoginRequest.java
│       │   ├── AuthResponse.java
│       │   ├── JobRequest.java
│       │   ├── JobResponse.java
│       │   ├── ApplicationResponse.java
│       │   ├── CandidateProfileRequest.java
│       │   ├── CandidateProfileResponse.java
│       │   ├── StatusUpdateRequest.java
│       │   └── UserResponse.java
│       ├── security/
│       │   ├── SecurityConfig.java
│       │   ├── JwtTokenProvider.java
│       │   ├── JwtAuthenticationFilter.java
│       │   └── CustomUserDetailsService.java
│       └── exception/
│           ├── GlobalExceptionHandler.java
│           ├── ResourceNotFoundException.java
│           ├── UnauthorizedException.java
│           └── ValidationException.java
│
└── frontend/
    ├── index.html
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── api/
        │   └── axiosConfig.js
        ├── context/
        │   └── AuthContext.jsx
        ├── components/
        │   ├── Navbar.jsx
        │   └── ProtectedRoute.jsx
        └── pages/
            ├── public/    (Home, Login, Register, JobListings, JobDetails)
            ├── candidate/ (CandidateDashboard, MyProfile, AppliedJobs)
            ├── recruiter/ (RecruiterDashboard, MyJobs, CreateEditJob, Applicants)
            └── admin/     (AdminDashboard, ManageUsers, ManageJobs)
```

---

## ER Diagram

```
users (id, fullName, email, password, role)
  │
  ├──[1:1]── candidate_profiles (id, phone, address, skills, education, experience, resumePath, user_id)
  │
  ├──[1:1]── recruiter_profiles (id, companyName, user_id)
  │
  └──[1:N]── jobs (id, title, description, location, salary, experience, jobType, recruiter_id)
                 │
                 └──[1:N]── applications (id, candidate_id, job_id, status, appliedDate)
                                 │
                                 └──[N:1]── users (candidate)
```

---

## API Endpoints

### Authentication
| Method | Endpoint              | Access  |
|--------|-----------------------|---------|
| POST   | `/api/auth/register`  | Public  |
| POST   | `/api/auth/login`     | Public  |

### Jobs
| Method | Endpoint                         | Access        |
|--------|----------------------------------|---------------|
| GET    | `/api/jobs`                      | Public        |
| GET    | `/api/jobs/search?title=&location=` | Public     |
| GET    | `/api/jobs/{id}`                 | Public        |
| GET    | `/api/jobs/my`                   | RECRUITER     |
| POST   | `/api/jobs`                      | RECRUITER     |
| PUT    | `/api/jobs/{id}`                 | RECRUITER     |
| DELETE | `/api/jobs/{id}`                 | RECRUITER     |
| GET    | `/api/jobs/{id}/applications`    | RECRUITER     |

### Applications
| Method | Endpoint                            | Access    |
|--------|-------------------------------------|-----------|
| POST   | `/api/applications?jobId={id}`      | CANDIDATE |
| GET    | `/api/applications/my`              | CANDIDATE |
| DELETE | `/api/applications/{id}`            | CANDIDATE |
| PUT    | `/api/applications/{id}/status`     | RECRUITER |

### Candidate
| Method | Endpoint                  | Access    |
|--------|---------------------------|-----------|
| GET    | `/api/candidate/profile`  | CANDIDATE |
| PUT    | `/api/candidate/profile`  | CANDIDATE |
| POST   | `/api/candidate/resume`   | CANDIDATE |

### Admin
| Method | Endpoint               | Access |
|--------|------------------------|--------|
| GET    | `/api/admin/users`     | ADMIN  |
| DELETE | `/api/admin/users/{id}`| ADMIN  |
| GET    | `/api/admin/jobs`      | ADMIN  |
| DELETE | `/api/admin/jobs/{id}` | ADMIN  |

### Files
| Method | Endpoint            | Access |
|--------|---------------------|--------|
| GET    | `/api/files/{name}` | Public |

---

## Database Schema

```sql
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('CANDIDATE','RECRUITER','ADMIN') NOT NULL
);

CREATE TABLE candidate_profiles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    phone VARCHAR(50),
    address TEXT,
    skills TEXT,
    education TEXT,
    experience TEXT,
    resume_path VARCHAR(500),
    user_id BIGINT NOT NULL UNIQUE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE recruiter_profiles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    company_name VARCHAR(255) NOT NULL,
    user_id BIGINT NOT NULL UNIQUE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE jobs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    location VARCHAR(255) NOT NULL,
    salary DOUBLE NOT NULL,
    experience VARCHAR(100) NOT NULL,
    job_type ENUM('FULL_TIME','PART_TIME','CONTRACT','INTERNSHIP','REMOTE') NOT NULL,
    recruiter_id BIGINT NOT NULL,
    FOREIGN KEY (recruiter_id) REFERENCES users(id)
);

CREATE TABLE applications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    candidate_id BIGINT NOT NULL,
    job_id BIGINT NOT NULL,
    status ENUM('APPLIED','UNDER_REVIEW','SHORTLISTED','REJECTED','HIRED') NOT NULL DEFAULT 'APPLIED',
    applied_date DATETIME NOT NULL,
    UNIQUE KEY unique_application (candidate_id, job_id),
    FOREIGN KEY (candidate_id) REFERENCES users(id),
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE
);
```

> Tables are auto-created by Hibernate (`ddl-auto=update`). No manual SQL needed.

---

## How to Run

### Prerequisites
- Java 21
- Maven
- MySQL 8+
- Node.js 18+

### 1. Database Setup
```sql
-- MySQL will auto-create the database on first boot (createDatabaseIfNotExist=true)
-- Ensure MySQL is running on localhost:3306
```

### 2. Configure Backend
Edit `backend/src/main/resources/application.properties` if needed:
```properties
spring.datasource.username=root
spring.datasource.password=****   # change to your password
```

### 3. Run Backend
```bash
cd backend
mvn spring-boot:run
# Starts on http://localhost:8080
```

### 4. Run Frontend
```bash
cd frontend
npm install
npm run dev
# Starts on http://localhost:5173
```

### 5. Create Admin User
Since admin registration is disabled via the API, insert an admin user directly in MySQL:
```sql
-- BCrypt hash for password "admin123"
INSERT INTO users (full_name, email, password, role)
VALUES ('Admin', 'admin@recruitr.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6PBDK', 'ADMIN');
```

---

## Future Improvements
- Email notifications for application status changes
- Job bookmarking / saved jobs for candidates
- Pagination for job listings
- Advanced filters (salary range, job type, experience level)
- Recruiter profile edit page
- Application analytics for recruiters
- JWT refresh tokens
- Unit & integration tests (JUnit, Mockito)
