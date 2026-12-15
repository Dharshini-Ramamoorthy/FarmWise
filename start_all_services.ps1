$env:JAVA_HOME = "C:\sts-5.2.0.RELEASE\plugins\org.eclipse.justj.openjdk.hotspot.jre.full.win32.x86_64_25.0.3.v20260502-0818\jre"
$env:PATH = "$env:JAVA_HOME\bin;" + $env:PATH

Start-Process -FilePath "powershell.exe" -ArgumentList "-NoExit", "-Command", "cd D:\kisan_backend\ai-ml-service; python main.py"
Start-Sleep -Seconds 3

Start-Process -FilePath "powershell.exe" -ArgumentList "-NoExit", "-Command", "cd D:\kisan_backend\eureka-server; $env:JAVA_HOME = 'C:\sts-5.2.0.RELEASE\plugins\org.eclipse.justj.openjdk.hotspot.jre.full.win32.x86_64_25.0.3.v20260502-0818\jre'; .\mvnw.cmd spring-boot:run"
Start-Sleep -Seconds 10

Start-Process -FilePath "powershell.exe" -ArgumentList "-NoExit", "-Command", "cd D:\kisan_backend\crop-service; $env:JAVA_HOME = 'C:\sts-5.2.0.RELEASE\plugins\org.eclipse.justj.openjdk.hotspot.jre.full.win32.x86_64_25.0.3.v20260502-0818\jre'; .\mvnw.cmd spring-boot:run"
Start-Process -FilePath "powershell.exe" -ArgumentList "-NoExit", "-Command", "cd D:\kisan_backend\weather-service; $env:JAVA_HOME = 'C:\sts-5.2.0.RELEASE\plugins\org.eclipse.justj.openjdk.hotspot.jre.full.win32.x86_64_25.0.3.v20260502-0818\jre'; .\mvnw.cmd spring-boot:run"
Start-Process -FilePath "powershell.exe" -ArgumentList "-NoExit", "-Command", "cd D:\kisan_backend\market-service; $env:JAVA_HOME = 'C:\sts-5.2.0.RELEASE\plugins\org.eclipse.justj.openjdk.hotspot.jre.full.win32.x86_64_25.0.3.v20260502-0818\jre'; .\mvnw.cmd spring-boot:run"
Start-Process -FilePath "powershell.exe" -ArgumentList "-NoExit", "-Command", "cd D:\kisan_backend\assistant-service; $env:JAVA_HOME = 'C:\sts-5.2.0.RELEASE\plugins\org.eclipse.justj.openjdk.hotspot.jre.full.win32.x86_64_25.0.3.v20260502-0818\jre'; .\mvnw.cmd spring-boot:run"
Start-Sleep -Seconds 8

Start-Process -FilePath "powershell.exe" -ArgumentList "-NoExit", "-Command", "cd D:\kisan_backend\api-gateway; $env:JAVA_HOME = 'C:\sts-5.2.0.RELEASE\plugins\org.eclipse.justj.openjdk.hotspot.jre.full.win32.x86_64_25.0.3.v20260502-0818\jre'; .\mvnw.cmd spring-boot:run"
Write-Output "All KisanMind microservices launched."
