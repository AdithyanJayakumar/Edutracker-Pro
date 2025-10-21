package com.edutracker.service;

import com.edutracker.entity.*;
import com.edutracker.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.stream.Collectors;

@Service
public class StudentService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private MarkRepository markRepository;
    
    @Autowired
    private AttendanceRepository attendanceRepository;
    
    @Autowired
    private SubjectRepository subjectRepository;
    
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
    
    public List<User> getStudentsByTeacher(Long teacherId) {
        // For now, return all students to any teacher since we separated teacher table
        return userRepository.findAll().stream()
                .filter(user -> "student".equals(user.getRole()))
                .collect(Collectors.toList());
    }
    
    public List<Subject> getAllSubjects() {
        return subjectRepository.findAll();
    }
    
    public List<Mark> getAllMarks() {
        return markRepository.findAll();
    }
    
    public List<Mark> getMarksByStudent(Long studentId) {
        return markRepository.findByStudentId(studentId);
    }
    
    public Mark createMark(Mark mark) {
        return markRepository.save(mark);
    }
    
    public Mark updateMark(Long id, Mark markData) {
        Mark mark = markRepository.findById(id).orElse(null);
        if (mark != null) {
            mark.setMarks(markData.getMarks());
            mark.setMaxMarks(markData.getMaxMarks());
            mark.setExamType(markData.getExamType());
            mark.setDate(markData.getDate());
            mark.setYear(markData.getYear());
            mark.setSemester(markData.getSemester());
            return markRepository.save(mark);
        }
        return null;
    }
    
    public boolean deleteMark(Long id) {
        if (markRepository.existsById(id)) {
            markRepository.deleteById(id);
            return true;
        }
        return false;
    }
    
    public List<Attendance> getAllAttendance() {
        return attendanceRepository.findAll();
    }
    
    public List<Attendance> getAttendanceByStudent(Long studentId) {
        return attendanceRepository.findByStudentId(studentId);
    }
    
    public Attendance createAttendance(Attendance attendance) {
        return attendanceRepository.save(attendance);
    }
    
    public Attendance updateAttendance(Long id, Attendance attendanceData) {
        Attendance attendance = attendanceRepository.findById(id).orElse(null);
        if (attendance != null) {
            attendance.setStatus(attendanceData.getStatus());
            attendance.setDate(attendanceData.getDate());
            attendance.setYear(attendanceData.getYear());
            attendance.setSemester(attendanceData.getSemester());
            return attendanceRepository.save(attendance);
        }
        return null;
    }
    
    public boolean deleteAttendance(Long id) {
        if (attendanceRepository.existsById(id)) {
            attendanceRepository.deleteById(id);
            return true;
        }
        return false;
    }
    
    public Map<String, Object> getStudentAnalytics(Long studentId) {
        List<Mark> marks = markRepository.findByStudentId(studentId);
        List<Attendance> attendance = attendanceRepository.findByStudentId(studentId);
        
        int totalMarks = marks.stream().mapToInt(Mark::getMarks).sum();
        int totalMaxMarks = marks.stream().mapToInt(Mark::getMaxMarks).sum();
        double averagePercentage = totalMaxMarks > 0 ? (double) totalMarks / totalMaxMarks * 100 : 0;
        
        long presentDays = attendance.stream().filter(a -> "present".equals(a.getStatus())).count();
        double attendanceRate = attendance.size() > 0 ? (double) presentDays / attendance.size() * 100 : 0;
        
        Map<String, Object> analytics = new HashMap<>();
        analytics.put("totalMarks", totalMarks);
        analytics.put("averagePercentage", Math.round(averagePercentage * 100.0) / 100.0);
        analytics.put("attendanceRate", Math.round(attendanceRate * 100.0) / 100.0);
        analytics.put("totalExams", marks.size());
        analytics.put("totalDays", attendance.size());
        analytics.put("presentDays", (int) presentDays);
        
        return analytics;
    }
    
    public User createStudent(User student) {
        student.setRole("student");
        if (student.getEnrollmentNumber() == null || student.getEnrollmentNumber().isEmpty()) {
            student.setEnrollmentNumber(generateEnrollmentNumber());
        }
        return userRepository.save(student);
    }
    
    public User updateStudent(Long id, User studentData) {
        User student = userRepository.findById(id).orElse(null);
        if (student != null) {
            student.setName(studentData.getName());
            student.setEmail(studentData.getEmail());
            student.setClassName(studentData.getClassName());
            student.setYear(studentData.getYear());
            student.setSemester(studentData.getSemester());
            if (studentData.getEnrollmentNumber() != null) {
                student.setEnrollmentNumber(studentData.getEnrollmentNumber());
            }
            return userRepository.save(student);
        }
        return null;
    }
    
    private String generateEnrollmentNumber() {
        return "ENR" + System.currentTimeMillis();
    }
    
    public boolean deleteStudent(Long id) {
        if (userRepository.existsById(id)) {
            // Delete all marks for this student
            List<Mark> studentMarks = markRepository.findByStudentId(id);
            markRepository.deleteAll(studentMarks);
            
            // Delete all attendance for this student
            List<Attendance> studentAttendance = attendanceRepository.findByStudentId(id);
            attendanceRepository.deleteAll(studentAttendance);
            
            // Delete the student
            userRepository.deleteById(id);
            return true;
        }
        return false;
    }
    
    public List<Mark> getMarksByStudentAndSemester(Long studentId, Integer year, Integer semester) {
        return markRepository.findByStudentIdAndYearAndSemester(studentId, year, semester);
    }
    
    public List<Attendance> getAttendanceByStudentAndSemester(Long studentId, Integer year, Integer semester) {
        return attendanceRepository.findByStudentIdAndYearAndSemester(studentId, year, semester);
    }
    
    public Map<String, Object> getStudentSemesterInfo(Long studentId, Integer year, Integer semester) {
        List<Mark> marks = getMarksByStudentAndSemester(studentId, year, semester);
        List<Attendance> attendance = getAttendanceByStudentAndSemester(studentId, year, semester);
        
        int totalMarks = marks.stream().mapToInt(Mark::getMarks).sum();
        int totalMaxMarks = marks.stream().mapToInt(Mark::getMaxMarks).sum();
        double averagePercentage = totalMaxMarks > 0 ? (double) totalMarks / totalMaxMarks * 100 : 0;
        
        long presentDays = attendance.stream().filter(a -> "present".equals(a.getStatus())).count();
        double attendanceRate = attendance.size() > 0 ? (double) presentDays / attendance.size() * 100 : 0;
        
        String grade = calculateGrade(averagePercentage);
        
        Map<String, Object> info = new HashMap<>();
        info.put("marks", marks);
        info.put("attendance", attendance);
        info.put("totalMarks", totalMarks);
        info.put("averagePercentage", Math.round(averagePercentage * 100.0) / 100.0);
        info.put("attendanceRate", Math.round(attendanceRate * 100.0) / 100.0);
        info.put("totalExams", marks.size());
        info.put("totalDays", attendance.size());
        info.put("presentDays", (int) presentDays);
        info.put("grade", grade);
        
        return info;
    }
    
    private String calculateGrade(double percentage) {
        if (percentage >= 90) return "S";
        if (percentage >= 85) return "A+";
        if (percentage >= 80) return "A";
        if (percentage >= 75) return "B+";
        if (percentage >= 70) return "B";
        if (percentage >= 65) return "C+";
        if (percentage >= 60) return "C";
        if (percentage >= 55) return "D+";
        if (percentage >= 50) return "D";
        return "F";
    }
    
//    private String generateEnrollmentNumber() {
//        return "ENR" + System.currentTimeMillis();
//    }
}