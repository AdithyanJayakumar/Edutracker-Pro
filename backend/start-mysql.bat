@echo off
echo Starting MySQL Service...
echo.

echo Attempting to start MySQL80 service...
net start mysql80
if %errorlevel% equ 0 (
    echo ✅ MySQL80 service started successfully!
    goto :test_connection
)

echo MySQL80 not found. Trying MySQL service...
net start mysql
if %errorlevel% equ 0 (
    echo ✅ MySQL service started successfully!
    goto :test_connection
)

echo ❌ Failed to start MySQL service.
echo.
echo Please:
echo 1. Install MySQL from: https://dev.mysql.com/downloads/mysql/
echo 2. Or check if MySQL is already running
echo 3. Run as Administrator if needed
goto :end

:test_connection
echo.
echo Testing MySQL connection...
mysql -u admin -padmin -e "SELECT 'Connection OK' as Status;"
if %errorlevel% equ 0 (
    echo ✅ MySQL is ready for EduTracker!
) else (
    echo ❌ MySQL started but connection failed.
    echo Please create admin user - see MYSQL_SETUP.md
)

:end
echo.
pause