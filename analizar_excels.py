import os
import pandas as pd
import json

folder = r"c:\Users\Angel\Desktop\SWIPRE-MED\REPORTES DATA"
report = {}

for filename in os.listdir(folder):
    if filename.endswith(".xlsx") or filename.endswith(".xls"):
        filepath = os.path.join(folder, filename)
        try:
            # Leer solo las primeras filas para obtener columnas y tipos
            df = pd.read_excel(filepath, nrows=5)
            report[filename] = {
                "columns": list(df.columns),
                "shape": (df.shape[0], df.shape[1]), # shape real requires full read, so this is just for the head
            }
        except Exception as e:
            report[filename] = {"error": str(e)}

with open(r"c:\Users\Angel\Desktop\SWIPRE-MED\reporte_columnas.json", "w", encoding="utf-8") as f:
    json.dump(report, f, indent=4)
print("Análisis de columnas completado en reporte_columnas.json")
