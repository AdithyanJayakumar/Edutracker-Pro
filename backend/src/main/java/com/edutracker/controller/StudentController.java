package com.edutracker.controller;

import com.edutracker.dto.ApiResponse;
import com.edutracker.entity.*;
import com.edutracker.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class StudentController {
    
    @Autowired
    private StudentService studentService;
    
    @GetMapping("/users")
    public ResponseEntity<ApiResponse<List<User>>> getUsers() {
        return ResponseEntity.ok(new ApiResponse<>(true, studentService.getAllUsers()));
    }
    
    @GetMapping("/students/teacher/{teacherId}")
    public ResponseEntity<ApiResponse<List<User>>> getStudentsByTeacher(@PathVariable Long teacherId) {
        return ResponseEntity.ok(new ApiResponse<>(true, studentService.getStudentsByTeacher(teacherId)));
    }
    
    @GetMapping("/subjects")
    public ResponseEntity<ApiResponse<List<Subject>>> getSubjects() {
        return ResponseEntity.ok(new ApiResponse<>(true, studentService.getAllSubjects()));
    }
    
    @GetMapping("/marks")
    public ResponseEntity<ApiResponse<List<Mark>>> getMarks() {
        return ResponseEntity.ok(new ApiResponse<>(true, studentService.getAllMarks()));
    }
    
    @GetMapping("/marks/student/{studentId}")
    public ResponseEntity<ApiResponse<List<Mark>>> getMarksByStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(new ApiResponse<>(true, studentService.getMarksByStudent(studentId)));
    }
    
    @PostMapping("/marks")
    public ResponseEntity<ApiResponse<Mark>> createMark(@RequestBody Mark mark) {
        Mark created = studentService.createMark(mark);
        return ResponseEntity.ok(new ApiResponse<>(true, created));
    }
    
    @PutMapping("/marks/{id}")
    public ResponseEntity<ApiResponse<Mark>> updateMark(@PathVariable Long id, @RequestBody Mark mark) {
        Mark updated = studentService.updateMark(id, mark);
        if (updated != null) {
            return ResponseEntity.ok(new ApiResponse<>(true, updated));
        }
        return ResponseEntity.badRequest().body(new ApiResponse<>(false, "Mark not found"));
    }
    
    @DeleteMapping("/marks/{id}")
    public ResponseEntity<ApiResponse<String>> deleteMark(@PathVariable Long id) {
        if (studentService.deleteMark(id)) {
            return ResponseEntity.ok(new ApiResponse<>(true, "Mark deleted"));
        }
        return ResponseEntity.badRequest().body(new ApiResponse<>(false, "Mark not found"));
    }
    
    @GetMapping("/attendance")
    public ResponseEntity<ApiResponse<List<Attendance>>> getAttendance() {
        return ResponseEntity.ok(new ApiResponse<>(true, studentService.getAllAttendance()));
    }
    
    @GetMapping("/attendance/student/{studentId}")
    public ResponseEntity<ApiResponse<List<Attendance>>> getAttendanceByStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(new ApiResponse<>(true, studentService.getAttendanceByStudent(studentId)));
    }
    
    @PostMapping("/attendance")
    public ResponseEntity<ApiResponse<Attendance>> createAttendance(@RequestBody Attendance attendance) {
        Attendance created = studentService.createAttendance(attendance);
        return ResponseEntity.ok(new ApiResponse<>(true, created));
    }
    
    @PutMapping("/attendance/{id}")
    public ResponseEntity<ApiResponse<Attendance>> updateAttendance(@PathVariable Long id, @RequestBody Attendance attendance) {
        Attendance updated = studentService.updateAttendance(id, attendance);
        if (updated != null) {
            return ResponseEntity.ok(new ApiResponse<>(true, updated));
        }
        return ResponseEntity.badRequest().body(new ApiResponse<>(false, "Attendance not found"));
    }
    
    @DeleteMapping("/attendance/{id}")
    public ResponseEntity<ApiResponse<String>> deleteAttendance(@PathVariable Long id) {
        if (studentService.deleteAttendance(id)) {
            return ResponseEntity.ok(new ApiResponse<>(true, "Attendance deleted"));
        }
        return ResponseEntity.badRequest().body(new ApiResponse<>(false, "Attendance not found"));
    }
    
    @GetMapping("/analytics/student/{studentId}")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getStudentAnalytics(@PathVariable Long studentId) {
        return ResponseEntity.ok(new ApiResponse<>(true, studentService.getStudentAnalytics(studentId)));
    }
    
    @PostMapping("/students")
    public ResponseEntity<ApiResponse<User>> createStudent(@RequestBody User student) {
        User created = studentService.createStudent(student);
        return ResponseEntity.ok(new ApiResponse<>(true, created));
    }
    
    @PutMapping("/students/{id}")
    public ResponseEntity<ApiResponse<User>> updateStudent(@PathVariable Long id, @RequestBody User student) {
        User updated = studentService.updateStudent(id, student);
        if (updated != null) {
            return ResponseEntity.ok(new ApiResponse<>(true, updated));
        }
        return ResponseEntity.badRequest().body(new ApiResponse<>(false, "Student not found"));
    }
    
    @DeleteMapping("/students/{id}")
    public ResponseEntity<ApiResponse<String>> deleteStudent(@PathVariable Long id) {
        if (studentService.deleteStudent(id)) {
            return ResponseEntity.ok(new ApiResponse<>(true, "Student deleted"));
        }
        return ResponseEntity.badRequest().body(new ApiResponse<>(false, "Student not found"));
    }
    
    @GetMapping("/students/{studentId}/semester/{year}/{semester}")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getStudentSemesterInfo(
            @PathVariable Long studentId, 
            @PathVariable Integer year, 
            @PathVariable Integer semester) {
        return ResponseEntity.ok(new ApiResponse<>(true, studentService.getStudentSemesterInfo(studentId, year, semester)));
    }
}