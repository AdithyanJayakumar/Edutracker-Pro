export const users = [
  { id: 1, username: 'student1', password: 'pass123', role: 'student', name: 'Alex Johnson', teacherId: 3, email: 'alex.johnson@school.edu', class: '10-A' },
  { id: 2, username: 'student2', password: 'pass123', role: 'student', name: 'Emma Davis', teacherId: 3, email: 'emma.davis@school.edu', class: '10-A' },
  { id: 3, username: 'teacher1', password: 'pass123', role: 'teacher', name: 'Dr. Sarah Wilson', email: 'sarah.wilson@school.edu', department: 'Mathematics' }
];

export const subjects = [
  { id: 1, name: 'Mathematics', teacherId: 3, code: 'MATH101', credits: 4 },
  { id: 2, name: 'Physics', teacherId: 3, code: 'PHYS101', credits: 4 },
  { id: 3, name: 'Chemistry', teacherId: 3, code: 'CHEM101', credits: 3 },
  { id: 4, name: 'English Literature', teacherId: 3, code: 'ENG101', credits: 3 },
  { id: 5, name: 'Computer Science', teacherId: 3, code: 'CS101', credits: 4 }
];

export let marks = [
  // Student 1 (Alex Johnson) - High performer
  { id: 1, studentId: 1, subjectId: 1, marks: 95, maxMarks: 100, examType: 'Midterm', date: '2024-01-15' },
  { id: 2, studentId: 1, subjectId: 2, marks: 88, maxMarks: 100, examType: 'Midterm', date: '2024-01-16' },
  { id: 3, studentId: 1, subjectId: 3, marks: 92, maxMarks: 100, examType: 'Quiz', date: '2024-01-10' },
  { id: 4, studentId: 1, subjectId: 4, marks: 87, maxMarks: 100, examType: 'Assignment', date: '2024-01-12' },
  { id: 5, studentId: 1, subjectId: 5, marks: 96, maxMarks: 100, examType: 'Project', date: '2024-01-18' },
  { id: 6, studentId: 1, subjectId: 1, marks: 42, maxMarks: 50, examType: 'Quiz', date: '2024-01-08' },
  { id: 7, studentId: 1, subjectId: 2, marks: 38, maxMarks: 40, examType: 'Lab Test', date: '2024-01-14' },
  
  // Student 2 (Emma Davis) - Average performer
  { id: 8, studentId: 2, subjectId: 1, marks: 78, maxMarks: 100, examType: 'Midterm', date: '2024-01-15' },
  { id: 9, studentId: 2, subjectId: 2, marks: 82, maxMarks: 100, examType: 'Midterm', date: '2024-01-16' },
  { id: 10, studentId: 2, subjectId: 3, marks: 75, maxMarks: 100, examType: 'Quiz', date: '2024-01-10' },
  { id: 11, studentId: 2, subjectId: 4, marks: 80, maxMarks: 100, examType: 'Assignment', date: '2024-01-12' },
  { id: 12, studentId: 2, subjectId: 5, marks: 85, maxMarks: 100, examType: 'Project', date: '2024-01-18' },
  { id: 13, studentId: 2, subjectId: 1, marks: 35, maxMarks: 50, examType: 'Quiz', date: '2024-01-08' },
  { id: 14, studentId: 2, subjectId: 2, marks: 32, maxMarks: 40, examType: 'Lab Test', date: '2024-01-14' }
];

export let attendance = [
  // Student 1 (Alex Johnson) - Good attendance
  { id: 1, studentId: 1, date: '2024-01-01', status: 'present' },
  { id: 2, studentId: 1, date: '2024-01-02', status: 'present' },
  { id: 3, studentId: 1, date: '2024-01-03', status: 'present' },
  { id: 4, studentId: 1, date: '2024-01-04', status: 'absent' },
  { id: 5, studentId: 1, date: '2024-01-05', status: 'present' },
  { id: 6, studentId: 1, date: '2024-01-08', status: 'present' },
  { id: 7, studentId: 1, date: '2024-01-09', status: 'present' },
  { id: 8, studentId: 1, date: '2024-01-10', status: 'present' },
  { id: 9, studentId: 1, date: '2024-01-11', status: 'present' },
  { id: 10, studentId: 1, date: '2024-01-12', status: 'present' },
  { id: 11, studentId: 1, date: '2024-01-15', status: 'present' },
  { id: 12, studentId: 1, date: '2024-01-16', status: 'present' },
  { id: 13, studentId: 1, date: '2024-01-17', status: 'absent' },
  { id: 14, studentId: 1, date: '2024-01-18', status: 'present' },
  { id: 15, studentId: 1, date: '2024-01-19', status: 'present' },
  { id: 16, studentId: 1, date: '2024-01-22', status: 'present' },
  { id: 17, studentId: 1, date: '2024-01-23', status: 'present' },
  { id: 18, studentId: 1, date: '2024-01-24', status: 'present' },
  { id: 19, studentId: 1, date: '2024-01-25', status: 'present' },
  { id: 20, studentId: 1, date: '2024-01-26', status: 'present' },
  
  // Student 2 (Emma Davis) - Average attendance
  { id: 21, studentId: 2, date: '2024-01-01', status: 'present' },
  { id: 22, studentId: 2, date: '2024-01-02', status: 'absent' },
  { id: 23, studentId: 2, date: '2024-01-03', status: 'present' },
  { id: 24, studentId: 2, date: '2024-01-04', status: 'present' },
  { id: 25, studentId: 2, date: '2024-01-05', status: 'absent' },
  { id: 26, studentId: 2, date: '2024-01-08', status: 'present' },
  { id: 27, studentId: 2, date: '2024-01-09', status: 'present' },
  { id: 28, studentId: 2, date: '2024-01-10', status: 'absent' },
  { id: 29, studentId: 2, date: '2024-01-11', status: 'present' },
  { id: 30, studentId: 2, date: '2024-01-12', status: 'present' },
  { id: 31, studentId: 2, date: '2024-01-15', status: 'present' },
  { id: 32, studentId: 2, date: '2024-01-16', status: 'absent' },
  { id: 33, studentId: 2, date: '2024-01-17', status: 'present' },
  { id: 34, studentId: 2, date: '2024-01-18', status: 'present' },
  { id: 35, studentId: 2, date: '2024-01-19', status: 'absent' },
  { id: 36, studentId: 2, date: '2024-01-22', status: 'present' },
  { id: 37, studentId: 2, date: '2024-01-23', status: 'present' },
  { id: 38, studentId: 2, date: '2024-01-24', status: 'absent' },
  { id: 39, studentId: 2, date: '2024-01-25', status: 'present' },
  { id: 40, studentId: 2, date: '2024-01-26', status: 'present' }
];