@echo off
echo Starting EduTracker Backend...
echo.

echo Checking MySQL connection first...
mysql -u admin -padmin -e "SELECT 'MySQL OK' as Status;" 2>nul
if %errorlevel% neq 0 (
    echo ❌ MySQL connection failed!
    echo.
    echo Please:
    echo 1. Run start-mysql.bat to start MySQL service
    echo 2. Or run check-mysql.bat to diagnose issues
    echo 3. See MYSQL_SETUP.md for installation guide
    echo.
    pause
    exit /b 1
)

echo ✅ MySQL connection successful!
echo Starting Spring Boot application...
echo Database 'edutracker' will be created automatically
echo.
mvn spring-boot:run