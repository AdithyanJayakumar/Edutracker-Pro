package com.edutracker.service;

import com.edutracker.entity.User;
import com.edutracker.entity.Teacher;
import com.edutracker.repository.UserRepository;
import com.edutracker.repository.TeacherRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.HashMap;

@Service
public class AuthService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private TeacherRepository teacherRepository;
    
    public Map<String, Object> login(String username, String password) {
        // Try student login first
        User student = userRepository.findByUsernameAndPassword(username, password).orElse(null);
        if (student != null) {
            Map<String, Object> response = new HashMap<>();
            response.put("id", student.getId());
            response.put("username", student.getUsername());
            response.put("name", student.getName());
            response.put("email", student.getEmail());
            response.put("role", "student");
            response.put("teacherId", student.getTeacherId());
            response.put("className", student.getClassName());
            response.put("year", student.getYear());
            response.put("semester", student.getSemester());
            response.put("enrollmentNumber", student.getEnrollmentNumber());
            return response;
        }
        
        // Try teacher login
        Teacher teacher = teacherRepository.findByUsernameAndPassword(username, password).orElse(null);
        if (teacher != null) {
            Map<String, Object> response = new HashMap<>();
            response.put("id", teacher.getId());
            response.put("username", teacher.getUsername());
            response.put("name", teacher.getName());
            response.put("email", teacher.getEmail());
            response.put("role", "teacher");
            response.put("department", teacher.getDepartment());
            response.put("employeeId", teacher.getEmployeeId());
            return response;
        }
        
        return null;
    }
}