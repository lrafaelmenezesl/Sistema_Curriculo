@echo off
title CurriculoPro

echo Iniciando CurriculoPro...
echo.

start "Backend - CurriculoPro" cmd /k "cd /d "%~dp0backend" && npm run dev"

timeout /t 2 /nobreak >nul

start "Frontend - CurriculoPro" cmd /k "cd /d "%~dp0frontend" && npm run dev"

timeout /t 3 /nobreak >nul

start http://localhost:5173

echo Backend rodando em: http://localhost:3001
echo Frontend rodando em: http://localhost:5173
echo.
echo Feche as janelas do terminal para encerrar o sistema.
pause
