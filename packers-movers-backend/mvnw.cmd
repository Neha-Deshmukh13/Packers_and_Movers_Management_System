@echo off
setlocal

set "MAVEN_URL=https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/3.9.6/apache-maven-3.9.6-bin.zip"
set "WRAPPER_DIR=%~dp0.mvn\wrapper"
set "MAVEN_ZIP=%WRAPPER_DIR%\maven.zip"
set "MAVEN_HOME=%WRAPPER_DIR%\apache-maven-3.9.6"

if exist "%MAVEN_HOME%\bin\mvn.cmd" (
    "%MAVEN_HOME%\bin\mvn.cmd" %*
    exit /b %ERRORLEVEL%
)

where mvn >nul 2>nul
if %ERRORLEVEL% == 0 (
    mvn %*
    exit /b %ERRORLEVEL%
)

echo.
echo ========================================================
echo Maven is not found in PATH.
echo Auto-downloading Maven 3.9.6 for zero-config execution...
echo ========================================================
echo.

if not exist "%WRAPPER_DIR%" mkdir "%WRAPPER_DIR%"

powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; Write-Host 'Downloading Maven...'; Invoke-WebRequest -Uri '%MAVEN_URL%' -OutFile '%MAVEN_ZIP%'"
echo Extracting Maven archive...
powershell -Command "Expand-Archive -Path '%MAVEN_ZIP%' -DestinationPath '%WRAPPER_DIR%' -Force"
if exist "%MAVEN_ZIP%" del "%MAVEN_ZIP%"

if exist "%MAVEN_HOME%\bin\mvn.cmd" (
    echo Maven downloaded successfully! Running Spring Boot...
    "%MAVEN_HOME%\bin\mvn.cmd" %*
) else (
    echo Failed to extract Maven. Please ensure Maven is installed or check network connection.
    exit /b 1
)
