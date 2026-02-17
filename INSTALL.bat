@echo off
echo ========================================
echo RF2 CONTROL SYSTEM - INSTALACION
echo ========================================
echo.

echo [1/2] Instalando dependencias del Backend...
cd /d %~dp0
cd api
pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo Error al instalar dependencias del backend
    pause
    exit /b 1
)

echo.
echo [2/2] Instalando dependencias del Frontend...
cd /d %~dp0
cd web
call npm install
if %errorlevel% neq 0 (
    echo Error al instalar dependencias del frontend
    pause
    exit /b 1
)

echo.
echo ========================================
echo INSTALACION COMPLETADA
echo ========================================
echo.
echo Para iniciar el sistema, ejecuta START.bat
echo.
pause
