# EduTracker Pro - Student Management System

A premium, professional student management system built with React and Material-UI, featuring a clean architecture with easily replaceable mock APIs.

## 🚀 Features

### Student Dashboard
- **Analytics Overview**: Visual cards showing overall average, attendance rate, total exams, and days present
- **Academic Performance**: Detailed table with grades, progress bars, and color-coded performance indicators
- **Recent Attendance**: Timeline view of recent attendance records with status indicators
- **Responsive Design**: Fully responsive layout that works on all devices

### Teacher Dashboard
- **Class Statistics**: Overview cards showing total students, assessments, attendance records, and class average
- **Marks Management**: Complete CRUD operations for student marks with grade calculations
- **Attendance Management**: Full attendance tracking with easy status updates
- **Student Overview**: Comprehensive view of all students with performance metrics and progress bars

### Authentication
- **Secure Login**: Professional login interface with loading states and error handling
- **Role-based Access**: Automatic redirection based on user role (student/teacher)

## 🏗️ Architecture

### Project Structure
```
src/
├── components/
│   └── Login.js              # Authentication component
├── pages/
│   ├── StudentDashboard.js   # Student interface
│   └── TeacherDashboard.js   # Teacher interface
├── services/
│   └── api.js               # API service layer (easily replaceable)
├── data/
│   └── mockData.js          # Mock data (easily replaceable)
├── App.js                   # Main application component
└── index.js                 # Application entry point
```

## 🔄 API Integration

### Current Mock API Structure

The application uses a service layer pattern that makes it extremely easy to replace mock APIs with real backend APIs.

#### API Service (`src/services/api.js`)
```javascript
class ApiService {
  // Authentication
  async login(credentials)
  
  // Users
  async getUsers()
  async getStudentsByTeacher(teacherId)
  
  // Subjects
  async getSubjects()
  
  // Marks
  async getMarks()
  async getMarksByStudent(studentId)
  async createMark(markData)
  async updateMark(id, markData)
  async deleteMark(id)
  
  // Attendance
  async getAttendance()
  async getAttendanceByStudent(studentId)
  async createAttendance(attendanceData)
  async updateAttendance(id, attendanceData)
  async deleteAttendance(id)
  
  // Analytics
  async getStudentAnalytics(studentId)
}
```

### 🔧 Backend API Implementation

The application now uses a **Spring Boot backend** with **MySQL database** instead of mock APIs.

#### Backend Features:
- **Spring Boot 3.2.0** with Java 17
- **MySQL Database** with JPA/Hibernate
- **RESTful APIs** with proper CORS configuration
- **Automatic database initialization** with sample data
- **Complete CRUD operations** for marks and attendance

#### API Endpoints:
- `POST /api/auth/login` - Authentication
- `GET /api/users` - Get all users
- `GET /api/subjects` - Get all subjects
- `GET /api/marks` - Get all marks
- `GET /api/attendance` - Get all attendance
- `GET /api/analytics/student/{id}` - Get student analytics
- Full CRUD for marks and attendance management

#### Database Schema:
- **Users**: Student and teacher information
- **Subjects**: Course information
- **Marks**: Student grades and exam results
- **Attendance**: Daily attendance records

### 📊 Mock Data Structure

#### Users
```javascript
{
  id: number,
  username: string,
  password: string,
  role: 'student' | 'teacher',
  name: string,
  email: string,
  teacherId?: number,
  class?: string
}
```

#### Subjects
```javascript
{
  id: number,
  name: string,
  teacherId: number,
  code: string,
  credits: number
}
```

#### Marks
```javascript
{
  id: number,
  studentId: number,
  subjectId: number,
  marks: number,
  maxMarks: number,
  examType: string,
  date: string
}
```

#### Attendance
```javascript
{
  id: number,
  studentId: number,
  date: string,
  status: 'present' | 'absent'
}
```

## 🎨 Design System

### Theme Configuration
- **Primary Color**: Blue gradient (#1976d2)
- **Secondary Color**: Pink (#dc004e)
- **Background**: Light gray (#f5f7fa)
- **Typography**: Inter font family
- **Border Radius**: 12px for cards, 8px for buttons
- **Shadows**: Subtle elevation with rgba shadows

### Component Styling
- **Cards**: Glass-morphism effect with subtle borders
- **Buttons**: Rounded corners with hover effects
- **Tables**: Alternating row colors with hover states
- **Progress Bars**: Color-coded based on performance levels
- **Chips**: Status indicators with appropriate colors

## 🚀 Getting Started

### Prerequisites
- **Frontend**: Node.js (v14 or higher), npm or yarn
- **Backend**: Java 17+, Maven 3.6+, MySQL Server

### Backend Setup (Spring Boot)
```bash
# Navigate to backend directory
cd backend

# Make sure MySQL is running with:
# Username: admin
# Password: admin
# Database 'edutracker' will be created automatically

# Start the backend server
mvn spring-boot:run
# Or use: start.bat
```

### Frontend Setup (React)
```bash
# Navigate to project directory
cd project

# Install dependencies
npm install

# Start development server
npm start
```

### Demo Credentials
- **Student**: username: `student1`, password: `pass123`
- **Teacher**: username: `teacher1`, password: `pass123`

### API Integration
The frontend is now connected to a real Spring Boot backend with MySQL database. The mock API service has been replaced with actual HTTP calls to `http://localhost:8080/api`.

## 🔐 Security Considerations

When replacing with real APIs:

1. **Authentication**: Implement proper JWT token handling
2. **Authorization**: Add role-based access control
3. **Data Validation**: Validate all inputs on both client and server
4. **HTTPS**: Always use HTTPS in production
5. **Environment Variables**: Store API URLs and secrets in environment variables

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🧪 Testing

To add tests for API integration:

```javascript
// Example test for API service
import apiService from '../services/api';

test('should login with valid credentials', async () => {
  const credentials = { username: 'student1', password: 'pass123' };
  const response = await apiService.login(credentials);
  expect(response.success).toBe(true);
  expect(response.data.role).toBe('student');
});
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Environment Variables
Create a `.env` file for different environments:
```
REACT_APP_API_BASE_URL=https://your-production-api.com/api
REACT_APP_ENVIRONMENT=production
```

## 📈 Performance Optimizations

- **Code Splitting**: Lazy load components for better performance
- **Memoization**: Use React.memo for expensive components
- **API Caching**: Implement caching for frequently accessed data
- **Image Optimization**: Optimize images and use appropriate formats

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

---

**Note**: This is a demonstration project with mock APIs. The mock data and API responses are designed to be easily replaceable with real backend services by following the patterns established in the `src/services/api.js` file.