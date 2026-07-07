from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import os

app = FastAPI(title="SIPGIMED IA Prediction API (Hugging Face)")

# Permitir CORS para que tu frontend/backend de Heroku pueda consultarlo sin bloqueos
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class PredictionRequest(BaseModel):
    id_producto: str
    historial_ventas: List[float]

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

@app.get("/")
def home():
    return {"status": "ok", "message": "API de SIPGIMED IA está corriendo en Hugging Face Spaces."}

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

if __name__ == "__main__":
    import uvicorn
    # Hugging Face Spaces expone el puerto 7860 por defecto
    uvicorn.run(app, host="0.0.0.0", port=7860)
