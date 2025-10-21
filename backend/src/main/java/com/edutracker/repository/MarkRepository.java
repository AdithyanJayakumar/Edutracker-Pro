package com.edutracker.repository;

import com.edutracker.entity.Mark;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MarkRepository extends JpaRepository<Mark, Long> {
    List<Mark> findByStudentId(Long studentId);
    List<Mark> findByStudentIdAndYearAndSemester(Long studentId, Integer year, Integer semester);
}