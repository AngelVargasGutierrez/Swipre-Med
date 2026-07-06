import numpy as np
import scipy.stats as stats
import pandas as pd

def analisis_descriptivo(datos_pretest, datos_postest):
    """
    Realiza el análisis descriptivo de los indicadores.
    Calcula media, mediana y desviación estándar para el pretest y postest.
    """
    resultados = {}
    
    for etapa, datos in [('Pretest', datos_pretest), ('Postest', datos_postest)]:
        resultados[etapa] = {
            'Media': np.mean(datos),
            'Mediana': np.median(datos),
            'Desviacion_Estandar': np.std(datos, ddof=1)
        }
        
    return pd.DataFrame(resultados)

def analisis_inferencial(datos_pretest, datos_postest, alpha=0.05):
    """
    Realiza el análisis inferencial comparando pretest y postest.
    Primero verifica la normalidad de las diferencias con Shapiro-Wilk.
    Si es paramétrico (distribución normal) usa t de Student para muestras relacionadas.
    Si es no paramétrico usa prueba de Wilcoxon.
    """
    # Diferencia entre grupos
    diferencias = np.array(datos_postest) - np.array(datos_pretest)
    
    # Prueba de normalidad de Shapiro-Wilk sobre las diferencias
    stat_shapiro, p_shapiro = stats.shapiro(diferencias)
    es_parametrico = p_shapiro > alpha
    
    resultado = {
        'Prueba_Normalidad_Shapiro_p': p_shapiro,
        'Distribucion_Normal': es_parametrico,
        'Nivel_Significancia_Alpha': alpha
    }
    
    if es_parametrico:
        # Prueba t de Student para muestras relacionadas
        stat_t, p_valor = stats.ttest_rel(datos_pretest, datos_postest)
        resultado['Prueba_Utilizada'] = 't-Student para muestras relacionadas'
        resultado['Estadistico'] = stat_t
        resultado['p_valor'] = p_valor
    else:
        # Prueba de rangos con signo de Wilcoxon
        stat_w, p_valor = stats.wilcoxon(datos_pretest, datos_postest)
        resultado['Prueba_Utilizada'] = 'Wilcoxon (no paramétrica)'
        resultado['Estadistico'] = stat_w
        resultado['p_valor'] = p_valor
        
    resultado['Hipotesis_Nula_Rechazada'] = p_valor < alpha
    resultado['Conclusion'] = "Diferencia significativa" if p_valor < alpha else "No hay diferencia significativa"
    
    return resultado

if __name__ == "__main__":
    # Datos simulados de ejemplo (ej. Frecuencia mensual de quiebres de stock en %)
    # Estos datos serán reemplazados por los recolectados en la clínica
    datos_pretest = [14.7, 15.2, 16.1, 14.5, 15.8, 14.9, 15.5, 16.0, 14.8, 15.1, 14.2, 15.4]
    datos_postest = [4.5, 4.8, 5.2, 4.1, 5.0, 4.7, 4.9, 5.1, 4.6, 4.8, 4.3, 4.9]

    print("="*40)
    print("ANÁLISIS ESTADÍSTICO - TESIS CLÍNICA LA LUZ")
    print("="*40)
    print("\n[1] ANÁLISIS DESCRIPTIVO:")
    desc = analisis_descriptivo(datos_pretest, datos_postest)
    print(desc.round(3))
    
    print("\n[2] ANÁLISIS INFERENCIAL:")
    inf = analisis_inferencial(datos_pretest, datos_postest)
    for clave, valor in inf.items():
        if isinstance(valor, float):
            print(f" - {clave}: {valor:.5f}")
        else:
            print(f" - {clave}: {valor}")
