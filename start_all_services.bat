@echo off
set JAVA_HOME=C:\sts-5.2.0.RELEASE\plugins\org.eclipse.justj.openjdk.hotspot.jre.full.win32.x86_64_25.0.3.v20260502-0818\jre
set PATH=%JAVA_HOME%\bin;%PATH%

echo Starting AI ML Service (FastAPI on Port 8001)...
start "AI ML Service" cmd /k "cd /d D:\kisan_backend\ai-ml-service && python main.py"

timeout /t 3 /nobreak >nul

echo Starting Eureka Discovery Server (Port 8761)...
start "Eureka Server" cmd /k "cd /d D:\kisan_backend\eureka-server && mvnw.cmd spring-boot:run"

timeout /t 10 /nobreak >nul

echo Starting Crop Service (Port 8081)...
start "Crop Service" cmd /k "cd /d D:\kisan_backend\crop-service && mvnw.cmd spring-boot:run"

echo Starting Weather Service (Port 8082)...
start "Weather Service" cmd /k "cd /d D:\kisan_backend\weather-service && mvnw.cmd spring-boot:run"

echo Starting Market Service (Port 8083)...
start "Market Service" cmd /k "cd /d D:\kisan_backend\market-service && mvnw.cmd spring-boot:run"

echo Starting Assistant Service (Port 8084)...
start "Assistant Service" cmd /k "cd /d D:\kisan_backend\assistant-service && mvnw.cmd spring-boot:run"

timeout /t 8 /nobreak >nul

echo Starting Spring Cloud API Gateway (Port 9000)...
start "API Gateway" cmd /k "cd /d D:\kisan_backend\api-gateway && mvnw.cmd spring-boot:run"

echo All KisanMind Microservices Started Successfully!
