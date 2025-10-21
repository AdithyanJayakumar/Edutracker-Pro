@echo off
echo Checking MySQL Connection...
echo.

echo 1. Checking if MySQL service is running...
sc query mysql80 | findstr "STATE"
if %errorlevel% neq 0 (
    echo MySQL80 service not found. Trying MySQL...
    sc query mysql | findstr "STATE"
)
echo.

echo 2. Checking if port 3306 is open...
netstat -ano | findstr :3306
echo.

echo 3. Attempting to connect to MySQL...
mysql -u admin -padmin -e "SELECT 'MySQL Connection Successful!' as Status;"
if %errorlevel% equ 0 (
    echo ✅ MySQL is working correctly!
) else (
    echo ❌ MySQL connection failed!
    echo.
    echo Possible solutions:
    echo - Install MySQL from: https://dev.mysql.com/downloads/mysql/
    echo - Start MySQL service: net start mysql80
    echo - Create admin user: See MYSQL_SETUP.md
)
echo.
pause