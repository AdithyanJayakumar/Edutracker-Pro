import React, { useState, useEffect } from 'react';
import {
  Box, Typography, Card, CardContent, Grid, LinearProgress, Chip,
  Table, TableBody, TableCell, TableHead, TableRow, Paper,
  CircularProgress, Alert, Divider, Avatar, IconButton, Tooltip
} from '@mui/material';
import {
  TrendingUp, School, CalendarToday, Assessment,
  CheckCircle, Cancel, Refresh
} from '@mui/icons-material';
import apiService from '../services/api';

const StudentDashboard = ({ user }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [marks, setMarks] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [analytics, setAnalytics] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [marksRes, attendanceRes, subjectsRes, analyticsRes] = await Promise.all([
        apiService.getMarksByStudent(user.id),
        apiService.getAttendanceByStudent(user.id),
        apiService.getSubjects(),
        apiService.getStudentAnalytics(user.id)
      ]);
      
      setMarks(marksRes.data);
      setAttendance(attendanceRes.data);
      setSubjects(subjectsRes.data);
      setAnalytics(analyticsRes.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user.id]);

  const getSubjectName = (subjectId) => 
    subjects.find(s => s.id === subjectId)?.name || 'Unknown';

  const getGradeColor = (percentage) => {
    if (percentage >= 90) return 'success';
    if (percentage >= 75) return 'info';
    if (percentage >= 60) return 'warning';
    return 'error';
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
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar sx={{ width: 56, height: 56, bgcolor: 'primary.main', mr: 2 }}>
            <School fontSize="large" />
          </Avatar>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary' }}>
              Welcome back, {user.name}!
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Here's your academic overview
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Analytics Cards */}
      {analytics && (
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
              <CardContent sx={{ color: 'white', textAlign: 'center' }}>
                <Assessment sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                  {analytics.averagePercentage.toFixed(1)}%
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Overall Average
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
              <CardContent sx={{ color: 'white', textAlign: 'center' }}>
                <CalendarToday sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                  {analytics.attendanceRate.toFixed(1)}%
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Attendance Rate
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
              <CardContent sx={{ color: 'white', textAlign: 'center' }}>
                <TrendingUp sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                  {analytics.totalExams}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Total Exams
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' }}>
              <CardContent sx={{ color: 'white', textAlign: 'center' }}>
                <CheckCircle sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                  {analytics.presentDays}/{analytics.totalDays}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  Days Present
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      <Grid container spacing={3}>
        {/* Academic Performance */}
        <Grid item xs={12} lg={8}>
          <Card sx={{ height: 'fit-content' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Assessment sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Academic Performance
                </Typography>
              </Box>
              
              <Paper sx={{ overflow: 'hidden' }}>
                <Table>
                  <TableHead sx={{ bgcolor: 'grey.50' }}>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 600 }}>Subject</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Score</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Grade</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Progress</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Exam Type</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {marks.map((mark, index) => {
                      const percentage = (mark.marks / mark.maxMarks) * 100;
                      return (
                        <TableRow key={mark.id} sx={{ '&:nth-of-type(odd)': { bgcolor: 'grey.25' } }}>
                          <TableCell>
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                              {getSubjectName(mark.subjectId)}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {mark.marks}/{mark.maxMarks}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip 
                              label={getGradeLetter(percentage)}
                              color={getGradeColor(percentage)}
                              size="small"
                              sx={{ fontWeight: 600 }}
                            />
                          </TableCell>
                          <TableCell sx={{ width: 120 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <LinearProgress 
                                variant="determinate" 
                                value={percentage} 
                                sx={{ 
                                  flexGrow: 1, 
                                  height: 8, 
                                  borderRadius: 4,
                                  bgcolor: 'grey.200'
                                }}
                                color={getGradeColor(percentage)}
                              />
                              <Typography variant="caption" sx={{ minWidth: 35 }}>
                                {percentage.toFixed(0)}%
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Chip 
                              label={mark.examType}
                              variant="outlined"
                              size="small"
                            />
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </Paper>
            </CardContent>
          </Card>
        </Grid>

        {/* Attendance Overview */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ height: 'fit-content' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <CalendarToday sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Recent Attendance
                </Typography>
              </Box>
              
              <Box sx={{ maxHeight: 400, overflow: 'auto' }}>
                {attendance.slice(-10).reverse().map((record, index) => (
                  <Box key={record.id}>
                    <Box sx={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      py: 2
                    }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {record.status === 'present' ? (
                          <CheckCircle sx={{ color: 'success.main', fontSize: 20 }} />
                        ) : (
                          <Cancel sx={{ color: 'error.main', fontSize: 20 }} />
                        )}
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {new Date(record.date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </Typography>
                      </Box>
                      <Chip 
                        label={record.status}
                        color={record.status === 'present' ? 'success' : 'error'}
                        size="small"
                        sx={{ 
                          textTransform: 'capitalize',
                          fontWeight: 500,
                          minWidth: 70
                        }}
                      />
                    </Box>
                    {index < attendance.slice(-10).length - 1 && <Divider />}
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default StudentDashboard;