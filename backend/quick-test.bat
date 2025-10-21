@echo off
echo Quick MySQL Connection Test...
echo.

echo 1. Testing MySQL command line connection...
mysql -u admin -padmin -h localhost -P 3306 -e "SELECT 'Connection OK' as Status, @@port as Port;"
echo.

echo 2. Checking what's running on port 3306...
netstat -ano | findstr :3306
echo.

echo 3. Testing telnet to MySQL port...
echo Testing connection to localhost:3306...
telnet localhost 3306
echo.

pause