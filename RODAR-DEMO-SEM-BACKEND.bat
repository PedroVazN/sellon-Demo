@echo off
color 0B
cls
echo.
echo ============================================================
echo    SELLONE CRM - DEMO FRONTEND ONLY
echo ============================================================
echo.
echo Esta versao funciona SEM BACKEND!
echo Todos os dados estao embutidos no frontend.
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

cd frontend
echo.
echo Iniciando frontend na porta 3001...
echo O navegador abrira automaticamente...
echo.
npm start

