@echo off
echo ========================================
echo SUBINDO DEMO PARA GITHUB
echo ========================================
echo.

cd /d "%~dp0"

echo Inicializando repositorio Git...
git init

echo.
echo Adicionando arquivos...
git add .

echo.
echo Fazendo commit...
git commit -m "Initial commit - Sell.On Demo"

echo.
echo Adicionando repositorio remoto...
git remote add origin https://github.com/PedroVazN/sellon-Demo.git

echo.
echo Renomeando branch para main...
git branch -M main

echo.
echo Fazendo push para GitHub...
git push -u origin main

echo.
echo ========================================
echo CONCLUIDO!
echo ========================================
echo.
echo O projeto demo foi enviado para:
echo https://github.com/PedroVazN/sellon-Demo
echo.
pause

