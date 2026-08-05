@echo off
title Packers ^& Movers Fullstack System Launcher
echo ========================================================
echo   Packers ^& Movers Fullstack System Launcher
echo ========================================================
echo.

set SCRIPT_DIR=%~dp0

if exist "%SCRIPT_DIR%packers-movers-backend" (
    set BACKEND_DIR=%SCRIPT_DIR%packers-movers-backend
    set FRONTEND_DIR=%SCRIPT_DIR%packers-movers
) else if exist "%SCRIPT_DIR%packers-movers-Frontendmanagement-system\packers-movers-backend" (
    set BACKEND_DIR=%SCRIPT_DIR%packers-movers-Frontendmanagement-system\packers-movers-backend
    set FRONTEND_DIR=%SCRIPT_DIR%packers-movers-Frontendmanagement-system\packers-movers
)

echo [1/2] Preparing Backend...
echo Starting Spring Boot Backend on http://localhost:8080 ...
start "Packers Movers Backend (Spring Boot)" cmd /k "cd /d "%BACKEND_DIR%" && if exist mvnw.cmd (mvnw.cmd spring-boot:run) else (mvn spring-boot:run)"

echo.
echo [2/2] Preparing Frontend...
echo Checking frontend dependencies and starting on http://localhost:5173 ...
start "Packers Movers Frontend (Vite/React)" cmd /k "cd /d "%FRONTEND_DIR%" && if not exist node_modules (echo [Setup] node_modules folder missing. Installing dependencies... && npm install) && npm run dev"

echo.
echo ========================================================
echo  System Launch Initiated!
echo.
echo  Backend Server:  http://localhost:8080
echo  Frontend Web:    http://localhost:5173
echo ========================================================
echo.
