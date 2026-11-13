# ARCHIVO: huggingface_deployment/Dockerfile
# PARA QUÉ SIRVE: Receta para construir el "contenedor" (paquete aislado con todo lo necesario) que
# Hugging Face Spaces ejecuta: parte de Python 3.9, instala las librerías de requirements.txt, copia el
# código y enciende el servicio de IA (app.py) en el puerto 7860.
FROM python:3.9

# Configuración de usuario recomendada por Hugging Face
# Hugging Face pide ejecutar el servicio con un usuario normal (no administrador), por seguridad.
RUN useradd -m -u 1000 user
USER user
ENV PATH="/home/user/.local/bin:$PATH"

WORKDIR /app

# Primero se copia solo la lista de librerías: así, si el código cambia pero las librerías no, la instalación se reutiliza y el armado es más rápido.
COPY --chown=user ./requirements.txt requirements.txt
RUN pip install --no-cache-dir --upgrade -r requirements.txt

COPY --chown=user . /app
# Comando que se ejecuta al encender el contenedor: levanta el servidor "uvicorn" con la aplicación app.
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "7860"]
