@echo off
color 0A
cls
echo.
echo ============================================================
echo    SELLONE CRM - VERSAO DEMO
echo ============================================================
echo.
echo Este script iniciara automaticamente:
echo   1. Backend (porta 3000)
echo   2. Frontend (porta 3001)
echo.
echo Dois terminais serao abertos.
echo.
echo USUARIOS DE TESTE:
echo   - admin@demo.com (Administrador)
echo   - joao@demo.com (Vendedor)
echo   - maria@demo.com (Vendedora)
echo.
echo Senha: qualquer uma funciona!
echo.
echo ============================================================
echo.
pause

echo.
echo [1/2] Iniciando BACKEND...
start "SELLONE DEMO - Backend (porta 3000)" cmd /k "cd backend && npm start"

timeout /t 3 /nobreak > nul

echo [2/2] Iniciando FRONTEND...
start "SELLONE DEMO - Frontend (porta 3001)" cmd /k "cd frontend && npm start"

echo.
echo ============================================================
echo DEMO INICIADA COM SUCESSO!
echo ============================================================
echo.
echo   Backend:  http://localhost:3000/api
echo   Frontend: http://localhost:3001
echo.
echo Os servidores foram abertos em janelas separadas.
echo Voce pode fechar esta janela agora.
echo.
echo ============================================================
timeout /t 5
exit

