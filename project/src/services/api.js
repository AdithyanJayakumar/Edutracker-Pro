// API Service - Connected to Spring Boot backend
const API_BASE_URL = 'http://localhost:8080/api';

class ApiService {
  async makeRequest(endpoint, options = {}) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    });
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }
    
    return response.json();
  }

  // Authentication
  async login(credentials) {
    return this.makeRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    });
  }

  // Users
  async getUsers() {
    return this.makeRequest('/users');
  }

  async getStudentsByTeacher(teacherId) {
    return this.makeRequest(`/students/teacher/${teacherId}`);
  }

  // Subjects
  async getSubjects() {
    return this.makeRequest('/subjects');
  }

  // Marks
  async getMarks() {
    return this.makeRequest('/marks');
  }

  async getMarksByStudent(studentId) {
    return this.makeRequest(`/marks/student/${studentId}`);
  }

  async createMark(markData) {
    return this.makeRequest('/marks', {
      method: 'POST',
      body: JSON.stringify(markData)
    });
  }

  async updateMark(id, markData) {
    return this.makeRequest(`/marks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(markData)
    });
  }

  async deleteMark(id) {
    return this.makeRequest(`/marks/${id}`, {
      method: 'DELETE'
    });
  }

  // Attendance
  async getAttendance() {
    return this.makeRequest('/attendance');
  }

  async getAttendanceByStudent(studentId) {
    return this.makeRequest(`/attendance/student/${studentId}`);
  }

  async createAttendance(attendanceData) {
    return this.makeRequest('/attendance', {
      method: 'POST',
      body: JSON.stringify(attendanceData)
    });
  }

  async updateAttendance(id, attendanceData) {
    return this.makeRequest(`/attendance/${id}`, {
      method: 'PUT',
      body: JSON.stringify(attendanceData)
    });
  }

  async deleteAttendance(id) {
    return this.makeRequest(`/attendance/${id}`, {
      method: 'DELETE'
    });
  }

  // Analytics
  async getStudentAnalytics(studentId) {
    return this.makeRequest(`/analytics/student/${studentId}`);
  }
  
  async createStudent(studentData) {
    return this.makeRequest('/students', {
      method: 'POST',
      body: JSON.stringify(studentData)
    });
  }
  
  async updateStudent(id, studentData) {
    return this.makeRequest(`/students/${id}`, {
      method: 'PUT',
      body: JSON.stringify(studentData)
    });
  }
  
  async deleteStudent(id) {
    return this.makeRequest(`/students/${id}`, {
      method: 'DELETE'
    });
  }
  
  async getStudentSemesterInfo(studentId, year, semester) {
    return this.makeRequest(`/students/${studentId}/semester/${year}/${semester}`);
  }
}

export default new ApiService();