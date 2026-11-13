@echo off
REM ARCHIVO: backend/run_ia.bat
REM PARA QUÉ SIRVE: Atajo para Windows que instala las librerías de Python necesarias y
REM enciende el microservicio de IA (api_ia.py) en el puerto 5000. Se ejecuta con doble clic.
echo ==============================================
echo Iniciando Microservicio de IA SIPGIMED (Python)
echo ==============================================
echo.
echo Verificando dependencias...
pip install fastapi uvicorn pydantic transformers torch > nul 2>&1
echo Dependencias listas.
echo.
echo Levantando servidor predictivo en el puerto 5000...
python api_ia.py
pause
