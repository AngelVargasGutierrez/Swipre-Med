@echo off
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
