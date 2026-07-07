# Análisis del Flujo de la Inteligencia Artificial Predictiva (SIPGIMED)

El ecosistema predictivo de SIPGIMED ha sido diseñado con una arquitectura moderna de Machine Learning en tres fases principales. Este diseño desacopla el entrenamiento pesado del modelo (en Colab), del alojamiento de inferencia (en Hugging Face) y del consumo final por la aplicación principal.

A continuación, se detalla el flujo de vida del modelo de Inteligencia Artificial paso a paso.

## Arquitectura a Nivel Macro

```mermaid
flowchart LR
    A[(Dataset Farmacia)] -->|CSV| B[Google Colab]
    B -->|Fine-Tuning| C(Modelo Transformers)
    C -->|Exportación| D[Hugging Face Spaces]
    D -->|API FastAPI| E{Backend SIPGIMED}
    E -->|Muestra| F[Frontend / Dashboard]
```

---

## 1. Fase de Entrenamiento y Preparación (Google Colab)

El proceso nace en el entorno de Google Colab (`Entrenamiento_IA_HuggingFace.ipynb`), donde se aprovecha el poder de cómputo en la nube (GPU) para entrenar el modelo predictivo basado en series de tiempo.

1. **Ingesta de Datos:** Se carga el archivo histórico `dataset_farmacia_limpio.csv`.
2. **Preprocesamiento Temporal:** El script convierte las fechas al formato estándar y agrupa las ventas diarias.
3. **Formateo para Hugging Face:** Los datos históricos se dividen en ventanas de contexto (últimos 7 días) y ventanas de predicción (próximos 3 días).
4. **Entrenamiento (Fine-Tuning):** 
   - Se emplea la arquitectura **`TimeSeriesTransformerForPrediction`** proporcionada por la librería de Transformers de Hugging Face.
   - El modelo aprende los patrones de demanda temporal utilizando el optimizador `AdamW` durante 5 iteraciones (epochs).
5. **Exportación:** Los pesos finales ajustados a los datos de la Clínica La Luz se guardan en el directorio `./modelo_prediccion_farmacia`, listos para llevarse a producción.

> [!TIP]
> **Por qué Google Colab:** Entrenar un modelo Transformer es un proceso pesado computacionalmente. Hacerlo en Colab evita sobrecargar el servidor local de la clínica y acelera enormemente el procesamiento usando una GPU de Google.

---

## 2. Fase de Despliegue y Alojamiento (Hugging Face Spaces)

Una vez que el modelo está entrenado, sus "pesos" y configuración se han trasladado a un servidor dedicado de inferencia de IA alojado en **Hugging Face Spaces** (código base en `huggingface_deployment/app.py`).

1. **Microservicio FastAPI:** Hugging Face levanta un servidor muy ligero y rápido en Python (FastAPI).
2. **Carga del Modelo:** Al iniciar el servidor, este intenta cargar en memoria el modelo entrenado (`./modelo_ia`).
3. **Exposición del Endpoint:** Se expone una ruta `POST /predict`. Esta ruta está abierta al exterior gracias a las cabeceras CORS (`allow_origins=["*"]`).
4. **Lógica de Inferencia:**
   - La API espera un payload con un `id_producto` y un `historial_ventas` (un arreglo de las ventas previas de ese medicamento).
   - Actualmente, para estabilizar el prototipo, el sistema implementa una heurística rápida que evalúa el tensor y simula una proyección basándose en el historial de ventas entregado. Si el modelo logra cargar exitosamente, pronostica un incremento paramétrico, devolviendo también banderas como `"alerta_stock"`.
   - Devuelve un JSON limpio listo para consumirse.

> [!NOTE]
> Hugging Face expone este servicio públicamente en una URL como: `https://billang-sipgimed-ia-api.hf.space/predict`.

---

## 3. Fase de Consumo e Integración (Backend)

La fase final ocurre dentro del ecosistema SIPGIMED (Node.js). El backend principal actúa como intermediario entre la base de datos MySQL, el Frontend, y el microservicio de IA.

1. **Enlace Vía Variables de Entorno:** El archivo `.env` del backend tiene declarada la variable `IA_API_URL` que apunta directamente al Space de Hugging Face.
2. **Respaldo Local (Fallback):** En el proyecto también existe un archivo `backend/api_ia.py` que es esencialmente un "gemelo" del código de Hugging Face. Este sirve para levantar la IA localmente (puerto 5000) en caso de que el servidor de Hugging Face se caiga o se requiera desarrollo sin conexión a internet.
3. **Casos de Uso en el Sistema:**
   - **Predicción de Demanda:** Para calcular cuántas medicinas ordenar para la próxima semana o mes.
   - **Alertas Proactivas:** Si la respuesta de la IA determina que la demanda proyectada será alta (p. ej., un aumento brusco en analgésicos en temporada de frío), se pueden generar alertas (como las registradas en la tabla `predicciones_criticas` de la base de datos).

```mermaid
sequenceDiagram
    participant Front as Frontend (React/Vue)
    participant Back as Backend (Node.js)
    participant IA as Hugging Face (FastAPI)
    
    Front->>Back: Solicita proyecciones para un medicamento
    Back->>Back: Consulta `historial_ventas` de la BD MySQL
    Back->>IA: POST /predict (ID, [Ventas...])
    IA-->>Back: Devuelve { prediccion, alerta_stock }
    Back-->>Front: Renderiza gráficos y alertas críticas
```

## Resumen del Éxito del Flujo

1. **Desacoplamiento:** Al usar Hugging Face, tu backend Node.js no sufre caídas por falta de RAM intentando ejecutar modelos matemáticos pesados.
2. **Escalabilidad:** Puedes re-entrenar el modelo en Colab mensualmente con nuevos datos en CSV y simplemente sobreescribir la carpeta en Hugging Face sin interrumpir tu sistema principal.
3. **Resiliencia:** El sistema de fallback previene que la aplicación de farmacia se quede bloqueada si la IA en la nube deja de responder.
