# EduTracker Backend - Spring Boot API

## Prerequisites

1. **Java 17** or higher
2. **Maven 3.6+**
3. **MySQL Server** running on localhost:3306
   - Username: `admin`
   - Password: `admin`
   - Database `edutracker` will be created automatically

## Setup Instructions

### 1. MySQL Setup
Make sure MySQL is running with the following configuration:
```sql
-- Create user if not exists
CREATE USER 'admin'@'localhost' IDENTIFIED BY 'admin';
GRANT ALL PRIVILEGES ON *.* TO 'admin'@'localhost';
FLUSH PRIVILEGES;
```

### 2. Start the Backend
```bash
# Navigate to backend directory
cd backend

# Run the application
mvn spring-boot:run

# Or use the provided script
start.bat
```

The application will:
- Start on port 8080
- Create the `edutracker` database automatically
- Initialize with sample data (users, subjects, marks, attendance)

### 3. API Endpoints

#### Authentication
- `POST /api/auth/login` - User login

#### Users
- `GET /api/users` - Get all users
- `GET /api/students/teacher/{teacherId}` - Get students by teacher

#### Subjects
- `GET /api/subjects` - Get all subjects

#### Marks
- `GET /api/marks` - Get all marks
- `GET /api/marks/student/{studentId}` - Get marks by student
- `POST /api/marks` - Create new mark
- `PUT /api/marks/{id}` - Update mark
- `DELETE /api/marks/{id}` - Delete mark

#### Attendance
- `GET /api/attendance` - Get all attendance
- `GET /api/attendance/student/{studentId}` - Get attendance by student
- `POST /api/attendance` - Create attendance record
- `PUT /api/attendance/{id}` - Update attendance
- `DELETE /api/attendance/{id}` - Delete attendance

#### Analytics
- `GET /api/analytics/student/{studentId}` - Get student analytics

### 4. Sample Data

The application initializes with:
- **Users**: 2 students, 1 teacher
- **Subjects**: Mathematics, Physics, Chemistry, English Literature, Computer Science
- **Marks**: Sample marks for both students
- **Attendance**: 20 days of attendance records for each student

### 5. Frontend Integration

The frontend React application is already configured to use these APIs. Make sure both backend (port 8080) and frontend (port 3000) are running.

## Database Schema

### Users Table
- id, username, password, role, name, email, teacherId, className, department

### Subjects Table
- id, name, teacherId, code, credits

### Marks Table
- id, studentId, subjectId, marks, maxMarks, examType, date

### Attendance Table
- id, studentId, date, status

## CORS Configuration

The backend is configured to accept requests from `http://localhost:3000` (React frontend).