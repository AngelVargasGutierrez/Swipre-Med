import os
import pandas as pd
from datetime import datetime

# Rutas
folder = r"c:\Users\Angel\Desktop\SWIPRE-MED\REPORTES DATA"
output_file = r"c:\Users\Angel\Desktop\SWIPRE-MED\dataset_farmacia_limpio.csv"

def is_ventas_file(filename):
    name = filename.lower()
    return 'venta' in name or 'agosto' in name or 'octubre' in name

all_data = []

print("Iniciando procesamiento de archivos Excel...")

for filename in os.listdir(folder):
    if not (filename.endswith('.xlsx') or filename.endswith('.xls')):
        continue
    
    filepath = os.path.join(folder, filename)
    print(f"Procesando: {filename}")
    
    try:
        # Algunos archivos tienen encabezados en las primeras filas, usamos un skip heurístico o leemos todo
        df = pd.read_excel(filepath)
        
        # Intentar limpiar filas vacías iniciales (si la columna 1 es NaN)
        df = df.dropna(how='all')
        
        # Convertir nombres de columnas a minúsculas para estandarizar
        cols_lower = [str(c).lower() for c in df.columns]
        df.columns = cols_lower

        # Diccionario para mapear datos extraídos
        extracted = {}
        
        # Extracción de ID y Nombre
        if 'internal_id' in cols_lower:
            extracted['id_producto'] = df['internal_id']
        elif 'codigo' in cols_lower:
            extracted['id_producto'] = df['codigo']
        elif 'cod_articulo_serv' in cols_lower:
            extracted['id_producto'] = df['cod_articulo_serv']
        else:
            extracted['id_producto'] = df.index
            
        if 'description' in cols_lower:
            extracted['descripcion'] = df['description']
        elif 'producto' in cols_lower:
            extracted['descripcion'] = df['producto']
        elif 'des_articulo_serv' in cols_lower:
            extracted['descripcion'] = df['des_articulo_serv']
        else:
            extracted['descripcion'] = 'Desconocido'
            
        # Determinar si es de ventas (series de tiempo)
        if is_ventas_file(filename):
            # Extraer las columnas de fechas (como 01-Ago, 02-Ago)
            date_cols = [c for c in cols_lower if '-ago' in c or '-oct' in c]
            if date_cols:
                for date_col in date_cols:
                    temp_df = pd.DataFrame({
                        'id_producto': extracted['id_producto'],
                        'descripcion': extracted['descripcion'],
                        'fecha': [date_col] * len(df),
                        'cantidad_vendida': pd.to_numeric(df[date_col], errors='coerce').fillna(0),
                        'origen': filename
                    })
                    all_data.append(temp_df)
            else:
                # Caso genérico, asumimos ventas totales
                temp_df = pd.DataFrame({
                    'id_producto': extracted['id_producto'],
                    'descripcion': extracted['descripcion'],
                    'fecha': datetime.now().strftime('%Y-%m-01'), # Fecha simulada
                    'cantidad_vendida': 1, # Dummy
                    'origen': filename
                })
                all_data.append(temp_df)
                
        else:
            # Archivo de inventario (Stock)
            stock_col = None
            if 'can_actual' in cols_lower: stock_col = 'can_actual'
            elif 'cant' in cols_lower: stock_col = 'cant'
            
            if stock_col:
                temp_df = pd.DataFrame({
                    'id_producto': extracted['id_producto'],
                    'descripcion': extracted['descripcion'],
                    'fecha': datetime.now().strftime('%Y-%m-01'),
                    'stock_actual': pd.to_numeric(df[stock_col], errors='coerce').fillna(0),
                    'origen': filename
                })
                all_data.append(temp_df)

    except Exception as e:
        print(f"Error procesando {filename}: {str(e)}")

# Unificar todo
if all_data:
    final_df = pd.concat(all_data, ignore_index=True)
    # Limpiar nulos
    final_df = final_df.fillna(0)
    final_df.to_csv(output_file, index=False)
    print(f"\nDatos consolidados con éxito en: {output_file}")
    print(final_df.head())
else:
    print("No se encontraron datos para consolidar.")

