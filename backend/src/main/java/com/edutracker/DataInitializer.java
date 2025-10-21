package com.edutracker;

import com.edutracker.entity.*;
import com.edutracker.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private SubjectRepository subjectRepository;
    
    @Autowired
    private MarkRepository markRepository;
    
    @Autowired
    private AttendanceRepository attendanceRepository;
    
    @Autowired
    private TeacherRepository teacherRepository;
    
    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            initializeStudentData();
        }
        if (teacherRepository.count() == 0) {
            initializeTeacherData();
        }
    }
    
    private void initializeStudentData() {
        // Users
        User student1 = new User();
        student1.setUsername("student1");
        student1.setPassword("pass123");
        student1.setRole("student");
        student1.setName("Alex Johnson");
        student1.setTeacherId(3L);
        student1.setEmail("alex.johnson@school.edu");
        student1.setClassName("Computer Science");
        student1.setYear(2);
        student1.setSemester(3);
        student1.setEnrollmentNumber("ENR2024001");
        userRepository.save(student1);
        
        User student2 = new User();
        student2.setUsername("student2");
        student2.setPassword("pass123");
        student2.setRole("student");
        student2.setName("Emma Davis");
        student2.setTeacherId(3L);
        student2.setEmail("emma.davis@school.edu");
        student2.setClassName("Computer Science");
        student2.setYear(2);
        student2.setSemester(3);
        student2.setEnrollmentNumber("ENR2024002");
        userRepository.save(student2);
        

        
        // Subjects
        Subject[] subjects = {
            createSubject("Mathematics", 3L, "MATH101", 4),
            createSubject("Physics", 3L, "PHYS101", 4),
            createSubject("Chemistry", 3L, "CHEM101", 3),
            createSubject("English Literature", 3L, "ENG101", 3),
            createSubject("Computer Science", 3L, "CS101", 4)
        };
        
        for (Subject subject : subjects) {
            subjectRepository.save(subject);
        }
        
        // Marks for Student 1
        Mark[] student1Marks = {
            createMark(1L, 1L, 95, 100, "Midterm", "2024-01-15"),
            createMark(1L, 2L, 88, 100, "Midterm", "2024-01-16"),
            createMark(1L, 3L, 92, 100, "Quiz", "2024-01-10"),
            createMark(1L, 4L, 87, 100, "Assignment", "2024-01-12"),
            createMark(1L, 5L, 96, 100, "Project", "2024-01-18"),
            createMark(1L, 1L, 42, 50, "Quiz", "2024-01-08"),
            createMark(1L, 2L, 38, 40, "Lab Test", "2024-01-14")
        };
        
        // Marks for Student 2
        Mark[] student2Marks = {
            createMark(2L, 1L, 78, 100, "Midterm", "2024-01-15"),
            createMark(2L, 2L, 82, 100, "Midterm", "2024-01-16"),
            createMark(2L, 3L, 75, 100, "Quiz", "2024-01-10"),
            createMark(2L, 4L, 80, 100, "Assignment", "2024-01-12"),
            createMark(2L, 5L, 85, 100, "Project", "2024-01-18"),
            createMark(2L, 1L, 35, 50, "Quiz", "2024-01-08"),
            createMark(2L, 2L, 32, 40, "Lab Test", "2024-01-14")
        };
        
        for (Mark mark : student1Marks) {
            markRepository.save(mark);
        }
        for (Mark mark : student2Marks) {
            markRepository.save(mark);
        }
        
        // Attendance for Student 1
        String[] dates = {"2024-01-01", "2024-01-02", "2024-01-03", "2024-01-04", "2024-01-05",
                         "2024-01-08", "2024-01-09", "2024-01-10", "2024-01-11", "2024-01-12",
                         "2024-01-15", "2024-01-16", "2024-01-17", "2024-01-18", "2024-01-19",
                         "2024-01-22", "2024-01-23", "2024-01-24", "2024-01-25", "2024-01-26"};
        
        String[] student1Attendance = {"present", "present", "present", "absent", "present",
                                      "present", "present", "present", "present", "present",
                                      "present", "present", "absent", "present", "present",
                                      "present", "present", "present", "present", "present"};
        
        String[] student2Attendance = {"present", "absent", "present", "present", "absent",
                                      "present", "present", "absent", "present", "present",
                                      "present", "absent", "present", "present", "absent",
                                      "present", "present", "absent", "present", "present"};
        
        for (int i = 0; i < dates.length; i++) {
            Attendance att1 = new Attendance();
            att1.setStudentId(1L);
            att1.setDate(dates[i]);
            att1.setStatus(student1Attendance[i]);
            att1.setYear(2);
            att1.setSemester(3);
            attendanceRepository.save(att1);
            
            Attendance att2 = new Attendance();
            att2.setStudentId(2L);
            att2.setDate(dates[i]);
            att2.setStatus(student2Attendance[i]);
            att2.setYear(2);
            att2.setSemester(3);
            attendanceRepository.save(att2);
        }
    }
    
    private Subject createSubject(String name, Long teacherId, String code, Integer credits) {
        Subject subject = new Subject();
        subject.setName(name);
        subject.setTeacherId(teacherId);
        subject.setCode(code);
        subject.setCredits(credits);
        return subject;
    }
    
    private Mark createMark(Long studentId, Long subjectId, Integer marks, Integer maxMarks, String examType, String date) {
        Mark mark = new Mark();
        mark.setStudentId(studentId);
        mark.setSubjectId(subjectId);
        mark.setMarks(marks);
        mark.setMaxMarks(maxMarks);
        mark.setExamType(examType);
        mark.setDate(date);
        mark.setYear(2);
        mark.setSemester(3);
        return mark;
    }
    
    private Teacher createTeacher(String username, String password, String name, String email, String department, String employeeId) {
        Teacher teacher = new Teacher();
        teacher.setUsername(username);
        teacher.setPassword(password);
        teacher.setName(name);
        teacher.setEmail(email);
        teacher.setDepartment(department);
        teacher.setEmployeeId(employeeId);
        return teacher;
    }
    
    private void initializeTeacherData() {
        // Create 10 teachers
        Teacher[] teachers = {
            createTeacher("teacher1", "pass123", "Dr. Sarah Wilson", "sarah.wilson@college.edu", "Mathematics", "EMP001"),
            createTeacher("teacher2", "pass123", "Prof. John Smith", "john.smith@college.edu", "Computer Science", "EMP002"),
            createTeacher("teacher3", "pass123", "Dr. Emily Johnson", "emily.johnson@college.edu", "Physics", "EMP003"),
            createTeacher("teacher4", "pass123", "Prof. Michael Brown", "michael.brown@college.edu", "Chemistry", "EMP004"),
            createTeacher("teacher5", "pass123", "Dr. Lisa Davis", "lisa.davis@college.edu", "English Literature", "EMP005"),
            createTeacher("teacher6", "pass123", "Prof. Robert Miller", "robert.miller@college.edu", "Mechanical Engineering", "EMP006"),
            createTeacher("teacher7", "pass123", "Dr. Jennifer Garcia", "jennifer.garcia@college.edu", "Electronics Engineering", "EMP007"),
            createTeacher("teacher8", "pass123", "Prof. David Martinez", "david.martinez@college.edu", "Civil Engineering", "EMP008"),
            createTeacher("teacher9", "pass123", "Dr. Amanda Rodriguez", "amanda.rodriguez@college.edu", "Information Technology", "EMP009"),
            createTeacher("teacher10", "pass123", "Prof. James Anderson", "james.anderson@college.edu", "Business Administration", "EMP010")
        };
        
        for (Teacher t : teachers) {
            teacherRepository.save(t);
        }
    }
}