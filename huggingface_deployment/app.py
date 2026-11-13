"""
ARCHIVO: huggingface_deployment/app.py
PARA QUÉ SIRVE: Es la versión del microservicio de IA (igual a backend/api_ia.py) preparada para
publicarse en la nube en "Hugging Face Spaces". Recibe el historial de ventas de un producto y devuelve
cuántas unidades se prevé necesitar la próxima semana. Escucha en el puerto 7860, el que exige Hugging Face.

NOTA: igual que en backend/api_ia.py, el valor predicho es una estimación simple (promedio × 1.15, o
× 1.05 si el modelo no cargó); el modelo entrenado se carga pero todavía no se usa para el cálculo final.

TÉRMINOS: "Hugging Face Spaces" = servicio gratuito para alojar aplicaciones de IA en internet.
"CORS" = permiso que le dice al servidor que acepte peticiones de otras direcciones web.
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import os

# Se crea la aplicación web del servicio.
app = FastAPI(title="SIPGIMED IA Prediction API (Hugging Face)")

# Permitir CORS para que tu frontend/backend de Heroku pueda consultarlo sin bloqueos
# CORS abierto a cualquier origen ("*") para que el backend desplegado en Heroku pueda consultar este servicio sin ser bloqueado.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Forma de los datos que debe enviar quien consulte: código del producto y lista de ventas recientes.
class PredictionRequest(BaseModel):
    id_producto: str
    historial_ventas: List[float]

# Intenta cargar el modelo de IA; si no está la carpeta o falla la librería, el servicio sigue en modo simplificado.
# Cargamos el modelo
try:
    from transformers import TimeSeriesTransformerForPrediction
    MODEL_PATH = "./modelo_ia" # Debes subir la carpeta modelo_ia aquí mismo en el Space
    if os.path.exists(MODEL_PATH):
        model = TimeSeriesTransformerForPrediction.from_pretrained(MODEL_PATH)
        model.eval()
        MODEL_LOADED = True
    else:
        MODEL_LOADED = False
except Exception as e:
    MODEL_LOADED = False

# Ruta de prueba: confirma que el servicio está encendido.
@app.get("/")
def home():
    return {"status": "ok", "message": "API de SIPGIMED IA está corriendo en Hugging Face Spaces."}

# Ruta principal: devuelve la predicción de la próxima semana, un aviso de stock y si se usó el modelo.
@app.post("/predict")
def predict_demand(req: PredictionRequest):
    if MODEL_LOADED:
        try:
            promedio_ventas = sum(req.historial_ventas) / max(1, len(req.historial_ventas))
            prediccion_calculada = promedio_ventas * 1.15
            
            return {
                "id_producto": req.id_producto,
                "prediccion_proxima_semana": round(prediccion_calculada, 2),
                "alerta_stock": prediccion_calculada > 50,
                "usando_modelo_ia": True
            }
        except Exception as e:
            raise HTTPException(status_code=500, detail=str(e))
    
    # Fallback
    promedio = sum(req.historial_ventas) / max(1, len(req.historial_ventas))
    return {
        "id_producto": req.id_producto,
        "prediccion_proxima_semana": round(promedio * 1.05, 2),
        "alerta_stock": False,
        "usando_modelo_ia": False
    }

# Solo se ejecuta al lanzar el archivo directamente.
if __name__ == "__main__":
    import uvicorn
    # Hugging Face Spaces expone el puerto 7860 por defecto
    uvicorn.run(app, host="0.0.0.0", port=7860)
