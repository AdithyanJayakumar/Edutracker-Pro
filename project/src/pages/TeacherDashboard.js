import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Card, CardContent, Table, TableBody, TableCell,
  TableHead, TableRow, Chip, Button, Dialog, DialogTitle, DialogContent,
  DialogActions, TextField, Select, MenuItem, FormControl, InputLabel,
  Tabs, Tab, IconButton, Grid, Paper, CircularProgress, Alert,
  Avatar, LinearProgress, Tooltip, Fab
} from '@mui/material';
import {
  Edit, Add, Delete, People, Assessment, CalendarToday,
  TrendingUp, School, Refresh, Save, Cancel
} from '@mui/icons-material';
import apiService from '../services/api';

const TeacherDashboard = ({ user }) => {
  const [tabValue, setTabValue] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editDialog, setEditDialog] = useState({ open: false, type: '', data: null });
  const [students, setStudents] = useState([]);
  const [marks, setMarks] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [saving, setSaving] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedYear, setSelectedYear] = useState(1);
  const [selectedSemester, setSelectedSemester] = useState(1);
  const [studentInfo, setStudentInfo] = useState(null);
  const [loadingInfo, setLoadingInfo] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [studentsRes, marksRes, attendanceRes, subjectsRes] = await Promise.all([
        apiService.getStudentsByTeacher(user.id),
        apiService.getMarks(),
        apiService.getAttendance(),
        apiService.getSubjects()
      ]);
      
      setStudents(studentsRes.data);
      setMarks(marksRes.data);
      setAttendance(attendanceRes.data);
      setSubjects(subjectsRes.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user.id]);

  const handleEditMark = (mark) => {
    setEditDialog({ open: true, type: 'mark', data: { ...mark } });
  };

  const handleEditAttendance = (record) => {
    setEditDialog({ open: true, type: 'attendance', data: { ...record } });
  };

  const handleAddMark = () => {
    setEditDialog({
      open: true,
      type: 'mark',
      data: { 
        id: null, 
        studentId: '', 
        subjectId: '', 
        marks: '', 
        maxMarks: 100, 
        examType: 'Quiz',
        date: new Date().toISOString().split('T')[0],
        year: 1,
        semester: 1
      }
    });
  };

  const handleAddAttendance = () => {
    setEditDialog({
      open: true,
      type: 'attendance',
      data: { 
        id: null, 
        studentId: '', 
        date: new Date().toISOString().split('T')[0], 
        status: 'present',
        year: 1,
        semester: 1 
      }
    });
  };

  const handleAddStudent = () => {
    setEditDialog({
      open: true,
      type: 'student',
      data: {
        id: null,
        username: '',
        password: 'pass123',
        name: '',
        email: '',
        teacherId: user.id,
        className: 'Computer Science',
        year: 1,
        semester: 1,
        enrollmentNumber: ''
      }
    });
  };

  const handleEditStudent = (student) => {
    setEditDialog({
      open: true,
      type: 'student',
      data: { ...student }
    });
  };

  const fetchStudentInfo = async () => {
    if (!selectedStudent) return;
    
    try {
      setLoadingInfo(true);
      const response = await apiService.getStudentSemesterInfo(selectedStudent, selectedYear, selectedSemester);
      setStudentInfo(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingInfo(false);
    }
  };

  const getGradeLetter = (percentage) => {
    if (percentage >= 90) return 'S';
    if (percentage >= 85) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 75) return 'B+';
    if (percentage >= 70) return 'B';
    if (percentage >= 65) return 'C+';
    if (percentage >= 60) return 'C';
    if (percentage >= 55) return 'D+';
    if (percentage >= 50) return 'D';
    return 'F';
  };

  const getGradeColor = (grade) => {
    switch(grade) {
      case 'S': return 'success';
      case 'A+': return 'info';
      case 'A': return 'info';
      case 'B+': return 'primary';
      case 'B': return 'primary';
      case 'C+': return 'warning';
      case 'C': return 'warning';
      case 'D+': return 'warning';
      case 'D': return 'warning';
      case 'F': return 'error';
      default: return 'default';
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      
      if (editDialog.type === 'mark') {
        const markData = {
          ...editDialog.data,
          studentId: parseInt(editDialog.data.studentId),
          subjectId: parseInt(editDialog.data.subjectId),
          marks: parseInt(editDialog.data.marks),
          maxMarks: parseInt(editDialog.data.maxMarks),
          year: parseInt(editDialog.data.year),
          semester: parseInt(editDialog.data.semester)
        };
        
        if (editDialog.data.id) {
          await apiService.updateMark(editDialog.data.id, markData);
        } else {
          delete markData.id;
          await apiService.createMark(markData);
        }
      } else if (editDialog.type === 'attendance') {
        const attendanceData = {
          ...editDialog.data,
          studentId: parseInt(editDialog.data.studentId),
          year: parseInt(editDialog.data.year),
          semester: parseInt(editDialog.data.semester)
        };
        
        if (editDialog.data.id) {
          await apiService.updateAttendance(editDialog.data.id, attendanceData);
        } else {
          delete attendanceData.id;
          await apiService.createAttendance(attendanceData);
        }
      } else if (editDialog.type === 'student') {
        const studentData = {
          ...editDialog.data,
          teacherId: parseInt(editDialog.data.teacherId),
          year: parseInt(editDialog.data.year),
          semester: parseInt(editDialog.data.semester)
        };
        
        if (editDialog.data.id) {
          await apiService.updateStudent(editDialog.data.id, studentData);
        } else {
          delete studentData.id;
          await apiService.createStudent(studentData);
        }
      }
      
      await fetchData(); // Refresh data
      setEditDialog({ open: false, type: '', data: null });
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (type, id) => {
    try {
      if (type === 'mark') {
        await apiService.deleteMark(id);
      } else if (type === 'attendance') {
        await apiService.deleteAttendance(id);
      } else if (type === 'student') {
        await apiService.deleteStudent(id);
      }
      await fetchData();
    } catch (err) {
      setError(err.message);
    }
  };

  const getStudentName = (studentId) => students.find(s => s.id === studentId)?.name || 'Unknown';
  const getSubjectName = (subjectId) => subjects.find(s => s.id === subjectId)?.name || 'Unknown';

  const getClassStats = () => {
    const totalStudents = students.length;
    const totalMarks = marks.length;
    const totalAttendance = attendance.length;
    const avgAttendance = attendance.length > 0 ? 
      (attendance.filter(a => a.status === 'present').length / attendance.length * 100).toFixed(1) : 0;
    
    return { totalStudents, totalMarks, totalAttendance, avgAttendance };
  };

  const stats = getClassStats();

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress size={60} />
      </Box>
    );
  }

  if (error) {
    return (
      <Box p={3}>
        <Alert severity="error" action={
          <IconButton color="inherit" size="small" onClick={fetchData}>
            <Refresh />
          </IconButton>
        }>
          {error}
        </Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3, bgcolor: 'background.default', minHeight: '100vh' }}>
      {/* Header Section */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Avatar sx={{ width: 56, height: 56, bgcolor: 'primary.main', mr: 2 }}>
            <School fontSize="large" />
          </Avatar>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary' }}>
              Teacher Dashboard
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Welcome back, {user.name}
            </Typography>
          </Box>
        </Box>

        {/* Stats Cards */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
              <CardContent sx={{ color: 'white', textAlign: 'center' }}>
                <People sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                  {stats.totalStudents}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Total Students
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
              <CardContent sx={{ color: 'white', textAlign: 'center' }}>
                <Assessment sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                  {stats.totalMarks}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Total Assessments
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
              <CardContent sx={{ color: 'white', textAlign: 'center' }}>
                <CalendarToday sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                  {stats.totalAttendance}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Attendance Records
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' }}>
              <CardContent sx={{ color: 'white', textAlign: 'center' }}>
                <TrendingUp sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                  {stats.avgAttendance}%
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Class Attendance
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      <Paper sx={{ mb: 3 }}>
        <Tabs 
          value={tabValue} 
          onChange={(e, newValue) => setTabValue(newValue)} 
          sx={{ 
            borderBottom: 1, 
            borderColor: 'divider',
            '& .MuiTab-root': { fontWeight: 600 }
          }}
        >
          <Tab label="Marks Management" icon={<Assessment />} iconPosition="start" />
          <Tab label="Attendance Management" icon={<CalendarToday />} iconPosition="start" />
          <Tab label="Students Overview" icon={<People />} iconPosition="start" />
          <Tab label="Student Information" icon={<School />} iconPosition="start" />
        </Tabs>
      </Paper>

      {tabValue === 0 && (
        <Card>
          <CardContent>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <Typography variant="h6" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center' }}>
                <Assessment sx={{ mr: 1 }} /> Marks Management
              </Typography>
              <Button 
                variant="contained" 
                startIcon={<Add />} 
                onClick={handleAddMark}
                sx={{ borderRadius: 2 }}
              >
                Add New Mark
              </Button>
            </Box>
            <Paper sx={{ overflow: 'hidden' }}>
              <Table>
                <TableHead sx={{ bgcolor: 'grey.50' }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600 }}>Student</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Subject</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Score</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Grade</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Exam Type</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Year/Semester</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {marks.filter(mark => getStudentName(mark.studentId) !== 'Unknown').map((mark, index) => {
                    const percentage = (mark.marks / mark.maxMarks) * 100;
                    const getGradeColor = (perc) => {
                      if (perc >= 90) return 'success';
                      if (perc >= 75) return 'info';
                      if (perc >= 60) return 'warning';
                      return 'error';
                    };
                    
                    return (
                      <TableRow key={mark.id} sx={{ '&:nth-of-type(odd)': { bgcolor: 'grey.25' } }}>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontWeight: 500 }}>
                            {getStudentName(mark.studentId)}
                          </Typography>
                        </TableCell>
                        <TableCell>{getSubjectName(mark.subjectId)}</TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {mark.marks}/{mark.maxMarks}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={`${percentage.toFixed(1)}%`}
                            color={getGradeColor(percentage)}
                            size="small"
                            sx={{ fontWeight: 600 }}
                          />
                        </TableCell>
                        <TableCell>
                          <Chip label={mark.examType} variant="outlined" size="small" />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            Year {mark.year || 'N/A'} - Sem {mark.semester || 'N/A'}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          {mark.date ? new Date(mark.date).toLocaleDateString() : 'N/A'}
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', gap: 1 }}>
                            <Tooltip title="Edit">
                              <IconButton size="small" onClick={() => handleEditMark(mark)}>
                                <Edit fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete">
                              <IconButton 
                                size="small" 
                                color="error"
                                onClick={() => handleDelete('mark', mark.id)}
                              >
                                <Delete fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </Paper>
          </CardContent>
        </Card>
      )}

      {tabValue === 1 && (
        <Card>
          <CardContent>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <Typography variant="h6" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center' }}>
                <CalendarToday sx={{ mr: 1 }} /> Attendance Management
              </Typography>
              <Button 
                variant="contained" 
                startIcon={<Add />} 
                onClick={handleAddAttendance}
                sx={{ borderRadius: 2 }}
              >
                Add Attendance
              </Button>
            </Box>
            <Paper sx={{ overflow: 'hidden' }}>
              <Table>
                <TableHead sx={{ bgcolor: 'grey.50' }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600 }}>Student</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Year/Semester</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {attendance.filter(record => getStudentName(record.studentId) !== 'Unknown').slice().reverse().map((record, index) => (
                    <TableRow key={record.id} sx={{ '&:nth-of-type(odd)': { bgcolor: 'grey.25' } }}>
                      <TableCell>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {getStudentName(record.studentId)}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        {new Date(record.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          Year {record.year || 'N/A'} - Sem {record.semester || 'N/A'}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={record.status}
                          color={record.status === 'present' ? 'success' : 'error'}
                          sx={{ textTransform: 'capitalize', fontWeight: 500 }}
                        />
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <Tooltip title="Edit">
                            <IconButton size="small" onClick={() => handleEditAttendance(record)}>
                              <Edit fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete">
                            <IconButton 
                              size="small" 
                              color="error"
                              onClick={() => handleDelete('attendance', record.id)}
                            >
                              <Delete fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Paper>
          </CardContent>
        </Card>
      )}

      {tabValue === 2 && (
        <Card>
          <CardContent>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <Typography variant="h6" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center' }}>
                <People sx={{ mr: 1 }} /> Students Overview
              </Typography>
              <Button 
                variant="contained" 
                startIcon={<Add />} 
                onClick={handleAddStudent}
                sx={{ borderRadius: 2 }}
              >
                Add New Student
              </Button>
            </Box>
            <Paper sx={{ overflow: 'hidden' }}>
              <Table>
                <TableHead sx={{ bgcolor: 'grey.50' }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600 }}>Student</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Enrollment No.</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Department</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Year/Semester</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Average Score</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Attendance Rate</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Performance</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {students.map(student => {
                    const studentMarks = marks.filter(m => m.studentId === student.id);
                    const studentAttendance = attendance.filter(a => a.studentId === student.id);
                    
                    const totalMarks = studentMarks.reduce((sum, m) => sum + m.marks, 0);
                    const totalMaxMarks = studentMarks.reduce((sum, m) => sum + m.maxMarks, 0);
                    const avgPercentage = totalMaxMarks > 0 ? (totalMarks / totalMaxMarks) * 100 : 0;
                    
                    const presentDays = studentAttendance.filter(a => a.status === 'present').length;
                    const attendanceRate = studentAttendance.length > 0 ? 
                      (presentDays / studentAttendance.length) * 100 : 0;

                    return (
                      <TableRow key={student.id} sx={{ '&:nth-of-type(odd)': { bgcolor: 'grey.25' } }}>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Avatar sx={{ width: 32, height: 32, mr: 2, bgcolor: 'primary.main' }}>
                              {student.name.charAt(0)}
                            </Avatar>
                            <Box>
                              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                {student.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {student.email}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontFamily: 'monospace', fontWeight: 500 }}>
                            {student.enrollmentNumber || 'N/A'}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip label={student.className || 'N/A'} variant="outlined" size="small" />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            Year {student.year || 'N/A'} - Sem {student.semester || 'N/A'}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                              {avgPercentage.toFixed(1)}%
                            </Typography>
                            <LinearProgress 
                              variant="determinate" 
                              value={avgPercentage} 
                              sx={{ width: 60, height: 6, borderRadius: 3 }}
                              color={avgPercentage >= 75 ? 'success' : avgPercentage >= 60 ? 'warning' : 'error'}
                            />
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                              {attendanceRate.toFixed(1)}%
                            </Typography>
                            <LinearProgress 
                              variant="determinate" 
                              value={attendanceRate} 
                              sx={{ width: 60, height: 6, borderRadius: 3 }}
                              color={attendanceRate >= 80 ? 'success' : attendanceRate >= 60 ? 'warning' : 'error'}
                            />
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={
                              avgPercentage >= 85 ? 'Excellent' :
                              avgPercentage >= 75 ? 'Good' :
                              avgPercentage >= 60 ? 'Average' : 'Needs Improvement'
                            }
                            color={
                              avgPercentage >= 85 ? 'success' :
                              avgPercentage >= 75 ? 'info' :
                              avgPercentage >= 60 ? 'warning' : 'error'
                            }
                            size="small"
                            sx={{ fontWeight: 500 }}
                          />
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', gap: 1 }}>
                            <Tooltip title="Edit Student">
                              <IconButton 
                                size="small" 
                                onClick={() => handleEditStudent(student)}
                              >
                                <Edit fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Remove Student">
                              <IconButton 
                                size="small" 
                                color="error"
                                onClick={() => handleDelete('student', student.id)}
                              >
                                <Delete fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </Paper>
          </CardContent>
        </Card>
      )}

      {tabValue === 3 && (
        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 600, display: 'flex', alignItems: 'center', mb: 3 }}>
              <School sx={{ mr: 1 }} /> Student Information
            </Typography>
            
            <Grid container spacing={3} sx={{ mb: 3 }}>
              <Grid item xs={12} md={4}>
                <FormControl fullWidth>
                  <InputLabel>Select Student</InputLabel>
                  <Select
                    value={selectedStudent}
                    onChange={(e) => setSelectedStudent(e.target.value)}
                  >
                    {students.map(student => (
                      <MenuItem key={student.id} value={student.id}>
                        {student.name} ({student.enrollmentNumber})
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={3}>
                <FormControl fullWidth>
                  <InputLabel>Year</InputLabel>
                  <Select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                  >
                    <MenuItem value={1}>1st Year</MenuItem>
                    <MenuItem value={2}>2nd Year</MenuItem>
                    <MenuItem value={3}>3rd Year</MenuItem>
                    <MenuItem value={4}>4th Year</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={3}>
                <FormControl fullWidth>
                  <InputLabel>Semester</InputLabel>
                  <Select
                    value={selectedSemester}
                    onChange={(e) => setSelectedSemester(e.target.value)}
                  >
                    <MenuItem value={1}>Semester 1</MenuItem>
                    <MenuItem value={2}>Semester 2</MenuItem>
                    <MenuItem value={3}>Semester 3</MenuItem>
                    <MenuItem value={4}>Semester 4</MenuItem>
                    <MenuItem value={5}>Semester 5</MenuItem>
                    <MenuItem value={6}>Semester 6</MenuItem>
                    <MenuItem value={7}>Semester 7</MenuItem>
                    <MenuItem value={8}>Semester 8</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={2}>
                <Button 
                  variant="contained" 
                  onClick={fetchStudentInfo}
                  disabled={!selectedStudent || loadingInfo}
                  fullWidth
                  sx={{ height: 56 }}
                >
                  {loadingInfo ? <CircularProgress size={24} /> : 'Get Info'}
                </Button>
              </Grid>
            </Grid>

            {studentInfo && (
              <>
                <Grid container spacing={3} sx={{ mb: 3 }}>
                  <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                      <CardContent sx={{ color: 'white', textAlign: 'center' }}>
                        <Assessment sx={{ fontSize: 40, mb: 1 }} />
                        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                          {studentInfo.averagePercentage}%
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.9 }}>
                          Average Score
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
                      <CardContent sx={{ color: 'white', textAlign: 'center' }}>
                        <TrendingUp sx={{ fontSize: 40, mb: 1 }} />
                        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                          {studentInfo.grade}
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.9 }}>
                          Grade
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
                      <CardContent sx={{ color: 'white', textAlign: 'center' }}>
                        <CalendarToday sx={{ fontSize: 40, mb: 1 }} />
                        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                          {studentInfo.attendanceRate}%
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.9 }}>
                          Attendance
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' }}>
                      <CardContent sx={{ color: 'white', textAlign: 'center' }}>
                        <People sx={{ fontSize: 40, mb: 1 }} />
                        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                          {studentInfo.presentDays}/{studentInfo.totalDays}
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.9 }}>
                          Days Present
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>

                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Card>
                      <CardContent>
                        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                          Marks for Year {selectedYear} - Semester {selectedSemester}
                        </Typography>
                        <Paper sx={{ overflow: 'hidden' }}>
                          <Table>
                            <TableHead sx={{ bgcolor: 'grey.50' }}>
                              <TableRow>
                                <TableCell sx={{ fontWeight: 600 }}>Subject</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Score</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Grade</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Exam Type</TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {studentInfo.marks.map((mark) => {
                                const percentage = (mark.marks / mark.maxMarks) * 100;
                                const grade = getGradeLetter(percentage);
                                return (
                                  <TableRow key={mark.id}>
                                    <TableCell>{getSubjectName(mark.subjectId)}</TableCell>
                                    <TableCell>{mark.marks}/{mark.maxMarks}</TableCell>
                                    <TableCell>
                                      <Chip 
                                        label={grade}
                                        color={getGradeColor(grade)}
                                        size="small"
                                        sx={{ fontWeight: 600 }}
                                      />
                                    </TableCell>
                                    <TableCell>{mark.examType}</TableCell>
                                  </TableRow>
                                );
                              })}
                            </TableBody>
                          </Table>
                        </Paper>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Card>
                      <CardContent>
                        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                          Attendance for Year {selectedYear} - Semester {selectedSemester}
                        </Typography>
                        <Paper sx={{ overflow: 'hidden', maxHeight: 400 }}>
                          <Table>
                            <TableHead sx={{ bgcolor: 'grey.50' }}>
                              <TableRow>
                                <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
                                <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {studentInfo.attendance.map((record) => (
                                <TableRow key={record.id}>
                                  <TableCell>
                                    {new Date(record.date).toLocaleDateString()}
                                  </TableCell>
                                  <TableCell>
                                    <Chip
                                      label={record.status}
                                      color={record.status === 'present' ? 'success' : 'error'}
                                      size="small"
                                      sx={{ textTransform: 'capitalize' }}
                                    />
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </Paper>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </>
            )}
          </CardContent>
        </Card>
      )}

      {/* Edit Dialog */}
      <Dialog 
        open={editDialog.open} 
        onClose={() => setEditDialog({ open: false, type: '', data: null })}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 600 }}>
          {editDialog.data?.id ? 'Edit' : 'Add'} {editDialog.type === 'mark' ? 'Mark' : editDialog.type === 'attendance' ? 'Attendance' : 'Student'}
        </DialogTitle>
        <DialogContent>
          {editDialog.type === 'mark' && editDialog.data && (
            <Box sx={{ pt: 1 }}>
              <FormControl fullWidth margin="normal">
                <InputLabel>Student</InputLabel>
                <Select
                  value={editDialog.data.studentId}
                  onChange={(e) => setEditDialog({
                    ...editDialog,
                    data: { ...editDialog.data, studentId: e.target.value }
                  })}
                >
                  {students.map(student => (
                    <MenuItem key={student.id} value={student.id}>{student.name}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl fullWidth margin="normal">
                <InputLabel>Subject</InputLabel>
                <Select
                  value={editDialog.data.subjectId}
                  onChange={(e) => setEditDialog({
                    ...editDialog,
                    data: { ...editDialog.data, subjectId: e.target.value }
                  })}
                >
                  {subjects.map(subject => (
                    <MenuItem key={subject.id} value={subject.id}>{subject.name}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              <TextField
                fullWidth
                margin="normal"
                label="Marks Obtained"
                type="number"
                value={editDialog.data.marks}
                onChange={(e) => setEditDialog({
                  ...editDialog,
                  data: { ...editDialog.data, marks: e.target.value }
                })}
              />
              <TextField
                fullWidth
                margin="normal"
                label="Maximum Marks"
                type="number"
                value={editDialog.data.maxMarks}
                onChange={(e) => setEditDialog({
                  ...editDialog,
                  data: { ...editDialog.data, maxMarks: e.target.value }
                })}
              />
              <FormControl fullWidth margin="normal">
                <InputLabel>Exam Type</InputLabel>
                <Select
                  value={editDialog.data.examType}
                  onChange={(e) => setEditDialog({
                    ...editDialog,
                    data: { ...editDialog.data, examType: e.target.value }
                  })}
                >
                  <MenuItem value="Quiz">Quiz</MenuItem>
                  <MenuItem value="Midterm">Midterm</MenuItem>
                  <MenuItem value="Final">Final</MenuItem>
                  <MenuItem value="Assignment">Assignment</MenuItem>
                  <MenuItem value="Project">Project</MenuItem>
                  <MenuItem value="Lab Test">Lab Test</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth margin="normal">
                <InputLabel>Year</InputLabel>
                <Select
                  value={editDialog.data.year}
                  onChange={(e) => setEditDialog({
                    ...editDialog,
                    data: { ...editDialog.data, year: e.target.value }
                  })}
                >
                  <MenuItem value={1}>1st Year</MenuItem>
                  <MenuItem value={2}>2nd Year</MenuItem>
                  <MenuItem value={3}>3rd Year</MenuItem>
                  <MenuItem value={4}>4th Year</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth margin="normal">
                <InputLabel>Semester</InputLabel>
                <Select
                  value={editDialog.data.semester}
                  onChange={(e) => setEditDialog({
                    ...editDialog,
                    data: { ...editDialog.data, semester: e.target.value }
                  })}
                >
                  <MenuItem value={1}>Semester 1</MenuItem>
                  <MenuItem value={2}>Semester 2</MenuItem>
                  <MenuItem value={3}>Semester 3</MenuItem>
                  <MenuItem value={4}>Semester 4</MenuItem>
                  <MenuItem value={5}>Semester 5</MenuItem>
                  <MenuItem value={6}>Semester 6</MenuItem>
                  <MenuItem value={7}>Semester 7</MenuItem>
                  <MenuItem value={8}>Semester 8</MenuItem>
                </Select>
              </FormControl>
              <TextField
                fullWidth
                margin="normal"
                label="Date"
                type="date"
                value={editDialog.data.date}
                onChange={(e) => setEditDialog({
                  ...editDialog,
                  data: { ...editDialog.data, date: e.target.value }
                })}
                InputLabelProps={{ shrink: true }}
              />
            </Box>
          )}
          {editDialog.type === 'attendance' && editDialog.data && (
            <Box sx={{ pt: 1 }}>
              <FormControl fullWidth margin="normal">
                <InputLabel>Student</InputLabel>
                <Select
                  value={editDialog.data.studentId}
                  onChange={(e) => setEditDialog({
                    ...editDialog,
                    data: { ...editDialog.data, studentId: e.target.value }
                  })}
                >
                  {students.map(student => (
                    <MenuItem key={student.id} value={student.id}>{student.name}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              <TextField
                fullWidth
                margin="normal"
                label="Date"
                type="date"
                value={editDialog.data.date}
                onChange={(e) => setEditDialog({
                  ...editDialog,
                  data: { ...editDialog.data, date: e.target.value }
                })}
                InputLabelProps={{ shrink: true }}
              />
              <FormControl fullWidth margin="normal">
                <InputLabel>Year</InputLabel>
                <Select
                  value={editDialog.data.year}
                  onChange={(e) => setEditDialog({
                    ...editDialog,
                    data: { ...editDialog.data, year: e.target.value }
                  })}
                >
                  <MenuItem value={1}>1st Year</MenuItem>
                  <MenuItem value={2}>2nd Year</MenuItem>
                  <MenuItem value={3}>3rd Year</MenuItem>
                  <MenuItem value={4}>4th Year</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth margin="normal">
                <InputLabel>Semester</InputLabel>
                <Select
                  value={editDialog.data.semester}
                  onChange={(e) => setEditDialog({
                    ...editDialog,
                    data: { ...editDialog.data, semester: e.target.value }
                  })}
                >
                  <MenuItem value={1}>Semester 1</MenuItem>
                  <MenuItem value={2}>Semester 2</MenuItem>
                  <MenuItem value={3}>Semester 3</MenuItem>
                  <MenuItem value={4}>Semester 4</MenuItem>
                  <MenuItem value={5}>Semester 5</MenuItem>
                  <MenuItem value={6}>Semester 6</MenuItem>
                  <MenuItem value={7}>Semester 7</MenuItem>
                  <MenuItem value={8}>Semester 8</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth margin="normal">
                <InputLabel>Status</InputLabel>
                <Select
                  value={editDialog.data.status}
                  onChange={(e) => setEditDialog({
                    ...editDialog,
                    data: { ...editDialog.data, status: e.target.value }
                  })}
                >
                  <MenuItem value="present">Present</MenuItem>
                  <MenuItem value="absent">Absent</MenuItem>
                </Select>
              </FormControl>
            </Box>
          )}
          {editDialog.type === 'student' && editDialog.data && (
            <Box sx={{ pt: 1 }}>
              <TextField
                fullWidth
                margin="normal"
                label="Enrollment Number"
                value={editDialog.data.enrollmentNumber}
                onChange={(e) => setEditDialog({
                  ...editDialog,
                  data: { ...editDialog.data, enrollmentNumber: e.target.value }
                })}
                placeholder="Auto-generated if empty"
              />
              <TextField
                fullWidth
                margin="normal"
                label="Username"
                value={editDialog.data.username}
                onChange={(e) => setEditDialog({
                  ...editDialog,
                  data: { ...editDialog.data, username: e.target.value }
                })}
                disabled={editDialog.data.id ? true : false}
              />
              <TextField
                fullWidth
                margin="normal"
                label="Password"
                type="password"
                value={editDialog.data.password}
                onChange={(e) => setEditDialog({
                  ...editDialog,
                  data: { ...editDialog.data, password: e.target.value }
                })}
              />
              <TextField
                fullWidth
                margin="normal"
                label="Full Name"
                value={editDialog.data.name}
                onChange={(e) => setEditDialog({
                  ...editDialog,
                  data: { ...editDialog.data, name: e.target.value }
                })}
              />
              <TextField
                fullWidth
                margin="normal"
                label="Email"
                type="email"
                value={editDialog.data.email}
                onChange={(e) => setEditDialog({
                  ...editDialog,
                  data: { ...editDialog.data, email: e.target.value }
                })}
              />
              <FormControl fullWidth margin="normal">
                <InputLabel>Department</InputLabel>
                <Select
                  value={editDialog.data.className}
                  onChange={(e) => setEditDialog({
                    ...editDialog,
                    data: { ...editDialog.data, className: e.target.value }
                  })}
                >
                  <MenuItem value="Computer Science">Computer Science</MenuItem>
                  <MenuItem value="Information Technology">Information Technology</MenuItem>
                  <MenuItem value="Electronics">Electronics</MenuItem>
                  <MenuItem value="Mechanical">Mechanical</MenuItem>
                  <MenuItem value="Civil">Civil</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth margin="normal">
                <InputLabel>Year</InputLabel>
                <Select
                  value={editDialog.data.year}
                  onChange={(e) => setEditDialog({
                    ...editDialog,
                    data: { ...editDialog.data, year: e.target.value }
                  })}
                >
                  <MenuItem value={1}>1st Year</MenuItem>
                  <MenuItem value={2}>2nd Year</MenuItem>
                  <MenuItem value={3}>3rd Year</MenuItem>
                  <MenuItem value={4}>4th Year</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth margin="normal">
                <InputLabel>Semester</InputLabel>
                <Select
                  value={editDialog.data.semester}
                  onChange={(e) => setEditDialog({
                    ...editDialog,
                    data: { ...editDialog.data, semester: e.target.value }
                  })}
                >
                  <MenuItem value={1}>Semester 1</MenuItem>
                  <MenuItem value={2}>Semester 2</MenuItem>
                  <MenuItem value={3}>Semester 3</MenuItem>
                  <MenuItem value={4}>Semester 4</MenuItem>
                  <MenuItem value={5}>Semester 5</MenuItem>
                  <MenuItem value={6}>Semester 6</MenuItem>
                  <MenuItem value={7}>Semester 7</MenuItem>
                  <MenuItem value={8}>Semester 8</MenuItem>
                </Select>
              </FormControl>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button 
            onClick={() => setEditDialog({ open: false, type: '', data: null })}
            startIcon={<Cancel />}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleSave} 
            variant="contained"
            disabled={saving}
            startIcon={saving ? <CircularProgress size={16} /> : <Save />}
            sx={{ borderRadius: 2 }}
          >
            {saving ? 'Saving...' : 'Save'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TeacherDashboard;