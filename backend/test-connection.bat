@echo off
echo Testing MySQL Connection from Java...
echo.

echo Creating test Java file...
echo import java.sql.*; > TestConnection.java
echo public class TestConnection { >> TestConnection.java
echo     public static void main(String[] args) { >> TestConnection.java
echo         try { >> TestConnection.java
echo             String url = "jdbc:mysql://localhost:3306/?useSSL=false^&allowPublicKeyRetrieval=true"; >> TestConnection.java
echo             Connection conn = DriverManager.getConnection(url, "admin", "admin"); >> TestConnection.java
echo             System.out.println("✅ MySQL Connection Successful!"); >> TestConnection.java
echo             conn.close(); >> TestConnection.java
echo         } catch (Exception e) { >> TestConnection.java
echo             System.out.println("❌ Connection Failed: " + e.getMessage()); >> TestConnection.java
echo         } >> TestConnection.java
echo     } >> TestConnection.java
echo } >> TestConnection.java

echo Compiling and running test...
javac -cp "target/dependency/*" TestConnection.java 2>nul
if exist TestConnection.class (
    java -cp ".;target/dependency/*" TestConnection
) else (
    echo Java compilation failed. Trying direct Maven test...
    mvn test-compile exec:java -Dexec.mainClass="TestConnection" -q
)

del TestConnection.java TestConnection.class 2>nul
echo.
pause