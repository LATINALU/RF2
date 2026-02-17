@echo off
echo ========================================
echo RF2 CONTROL SYSTEM - INICIO
echo ========================================
echo.

echo [1/3] Iniciando Backend API (FastAPI)...
start "RF2 API Backend" cmd /k "cd /d %~dp0 && cd api && python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000"
timeout /t 3 /nobreak >nul

echo [2/3] Iniciando Frontend (React + Vite)...
start "RF2 Frontend" cmd /k "cd /d %~dp0 && cd web && npm run dev"
timeout /t 3 /nobreak >nul

echo.
echo ========================================
echo SISTEMA INICIADO
echo ========================================
echo.
echo Frontend: http://localhost:5173
echo Backend API: http://localhost:8000
echo API Docs: http://localhost:8000/docs
echo.
echo Presiona cualquier tecla para cerrar esta ventana...
pause >nul
