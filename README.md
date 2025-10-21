# EduTracker - Student Management System

A comprehensive student management system with a **React frontend** and **Spring Boot backend**, featuring real-time analytics, marks management, and attendance tracking.

## 🏗️ Project Architecture

```
edutracker/
├── backend/          # Spring Boot API (Java 17 + MySQL)
├── project/          # React Frontend (Material-UI)
└── README.md         # This file
```

## 🚀 Features

### Student Dashboard
- **Analytics Overview**: Visual cards showing overall average, attendance rate, total exams, and days present
- **Academic Performance**: Detailed table with grades, progress bars, and color-coded performance indicators
- **Recent Attendance**: Timeline view of recent attendance records with status indicators

### Teacher Dashboard
- **Class Statistics**: Overview cards showing total students, assessments, attendance records, and class average
- **Marks Management**: Complete CRUD operations for student marks with grade calculations
- **Attendance Management**: Full attendance tracking with easy status updates
- **Student Overview**: Comprehensive view of all students with performance metrics

### Authentication
- **Secure Login**: Professional login interface with role-based access control
- **Role-based Routing**: Automatic redirection based on user role (student/teacher)

## 🛠️ Technology Stack

### Backend (Spring Boot)
- **Java 17** with Spring Boot 3.2.0
- **MySQL Database** with JPA/Hibernate
- **RESTful APIs** with CORS configuration
- **Maven** for dependency management
- **Automatic data initialization** with sample data

### Frontend (React)
- **React 18** with functional components and hooks
- **Material-UI (MUI)** for professional UI components
- **React Router** for navigation
- **Axios** for API communication
- **Responsive design** for all devices

## 🚀 Quick Start

### Prerequisites
- **Java 17** or higher
- **Maven 3.6+**
- **Node.js 14+** and npm
- **MySQL Server** running on localhost:3306

### 1. Database Setup
```sql
-- Create MySQL user
CREATE USER 'admin'@'localhost' IDENTIFIED BY 'admin';
GRANT ALL PRIVILEGES ON *.* TO 'admin'@'localhost';
FLUSH PRIVILEGES;
```

### 2. Start Backend (Port 8080)
```bash
cd backend
mvn spring-boot:run
# Or use: start.bat
```

### 3. Start Frontend (Port 3000)
```bash
cd project
npm install
npm start
# Or use: start.bat
```

### 4. Access Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080/api

### Demo Credentials
- **Student**: username: `student1`, password: `pass123`
- **Teacher**: username: `teacher1`, password: `pass123`

## 📊 API Endpoints

### Authentication
- `POST /api/auth/login` - User login

### Users & Students
- `GET /api/users` - Get all users
- `GET /api/students/teacher/{teacherId}` - Get students by teacher

### Subjects
- `GET /api/subjects` - Get all subjects

### Marks Management
- `GET /api/marks` - Get all marks
- `GET /api/marks/student/{studentId}` - Get marks by student
- `POST /api/marks` - Create new mark
- `PUT /api/marks/{id}` - Update mark
- `DELETE /api/marks/{id}` - Delete mark

### Attendance Management
- `GET /api/attendance` - Get all attendance
- `GET /api/attendance/student/{studentId}` - Get attendance by student
- `POST /api/attendance` - Create attendance record
- `PUT /api/attendance/{id}` - Update attendance
- `DELETE /api/attendance/{id}` - Delete attendance

### Analytics
- `GET /api/analytics/student/{studentId}` - Get student analytics

## 🗄️ Database Schema

### Users Table
```sql
id, username, password, role, name, email, teacherId, className, department
```

### Subjects Table
```sql
id, name, teacherId, code, credits
```

### Marks Table
```sql
id, studentId, subjectId, marks, maxMarks, examType, date
```

### Attendance Table
```sql
id, studentId, date, status
```

## 📁 Project Structure

### Backend Structure
```
backend/src/main/java/com/edutracker/
├── config/           # CORS and security configuration
├── controller/       # REST API controllers
├── dto/             # Data transfer objects
├── entity/          # JPA entities
├── repository/      # Data access layer
├── service/         # Business logic layer
└── DataInitializer.java  # Sample data setup
```

### Frontend Structure
```
project/src/
├── components/      # Reusable UI components
├── pages/          # Main dashboard pages
├── services/       # API service layer
├── data/           # Mock data (fallback)
└── App.js          # Main application component
```

## 🎨 Design System

- **Primary Color**: Blue gradient (#1976d2)
- **Secondary Color**: Pink (#dc004e)
- **Typography**: Inter font family
- **Components**: Glass-morphism cards with subtle shadows
- **Responsive**: Mobile-first design approach

## 🔐 Security Features

- **CORS Configuration**: Properly configured for frontend-backend communication
- **Input Validation**: Server-side validation for all API endpoints
- **Role-based Access**: Different interfaces for students and teachers
- **Secure Authentication**: Password-based login with session management

## 📱 Responsive Design

The application works seamlessly on:
- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (320px - 767px)

## 🧪 Sample Data

The system initializes with:
- **2 Students** and **1 Teacher**
- **5 Subjects**: Mathematics, Physics, Chemistry, English Literature, Computer Science
- **Sample marks** for performance tracking
- **20 days** of attendance records per student

## 🚀 Deployment

### Backend Deployment
```bash
cd backend
mvn clean package
java -jar target/edutracker-0.0.1-SNAPSHOT.jar
```

### Frontend Deployment
```bash
cd project
npm run build
# Deploy the build/ folder to your web server
```

## 🔧 Configuration

### Backend Configuration (application.properties)
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/edutracker
spring.datasource.username=admin
spring.datasource.password=admin
spring.jpa.hibernate.ddl-auto=create-drop
```

### Frontend Configuration
The frontend automatically connects to `http://localhost:8080/api` for backend communication.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Troubleshooting

### Common Issues

1. **Backend won't start**: Ensure MySQL is running and credentials are correct
2. **Frontend can't connect**: Verify backend is running on port 8080
3. **Database errors**: Check MySQL service and user permissions
4. **CORS errors**: Ensure backend CORS configuration includes frontend URL

### Support

For issues and questions, please check the individual README files in the `backend/` and `project/` directories for more detailed setup instructions.

---

**EduTracker** - Empowering education through technology 🎓