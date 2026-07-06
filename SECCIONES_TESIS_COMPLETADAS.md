### 4.3. Materiales y/o instrumentos
**Materiales:**
*   **Fuentes de datos:** Historial de consumo, registros de transacciones logísticas y base de datos del sistema informático base de la Clínica La Luz, Tacna.
*   **Equipos de cómputo (Hardware):** Laptops para el desarrollo del modelo de Machine Learning, programación del entorno web (backend y frontend) y despliegue del sistema en un servidor web/cloud.
*   **Software y Tecnologías:** Entornos de desarrollo integrados (IDE), lenguajes de programación (Python para Machine Learning y análisis estadístico; JavaScript/Node.js para el desarrollo del sistema web), librerías especializadas (Scikit-Learn, Pandas, SciPy, TensorFlow/Keras para las redes LSTM) y motores de bases de datos.

**Instrumentos de recolección y medición:**
Para medir las variables antes (pretest) y después (postest) del tratamiento, se emplearán los siguientes instrumentos validados por fuentes documentales:
*   **Matriz de recolección de datos:** Para documentar el índice de quiebres de stock, porcentaje de sobrestock y número de consultas con demanda insatisfecha extraídas del sistema logístico.
*   **Scripts de automatización y logs:** Archivos de registro (logs) extraídos del servidor para medir la eficiencia técnica (tiempos de carga del dashboard y generación de reportes), además de un script estadístico automatizado en Python (`analisis_estadistico.py`) encargado de procesar la contrastación de datos.
*   **Matriz de verificación de alertas:** Para evaluar la confiabilidad mediante consultas SQL cruzadas que identificarán las alertas correctas y falsas alarmas arrojadas por el sistema.

### 4.4. Población y/o muestra de estudio
*   **Población:** Estará conformada por la totalidad de medicamentos y productos farmacológicos registrados, gestionados y dispensados en el área de farmacia de la Clínica La Luz en Tacna durante el periodo de estudio (2026).
*   **Muestra:** Se utilizará un **muestreo no probabilístico por conveniencia**. La muestra estará constituida por los medicamentos de mayor rotación y criticidad clínica (como analgésicos, antibióticos y antihipertensivos) que, según el historial operativo de la clínica, presenten una mayor frecuencia de quiebres de stock y sobrestock. Esta selección por conveniencia permite aplicar el modelo predictivo sobre los fármacos que generan mayor impacto logístico y financiero para la institución, asegurando la factibilidad de la recolección de datos.

### 4.5. Técnicas de procesamiento y análisis estadístico
Para la contrastación de las hipótesis y la evaluación del impacto del Sistema Predictivo basado en Machine Learning, los datos recolectados (pretest y postest) se someterán al siguiente tratamiento:

*   **Análisis Descriptivo:** Se calcularán las medidas de tendencia central y dispersión, específicamente las **medias, medianas y desviaciones estándar** de los indicadores evaluados (frecuencia de quiebres de stock, porcentaje de sobrestock y demanda insatisfecha) para ambos momentos (pretest y postest). Esto permitirá describir y caracterizar la situación logística del inventario antes y después de la intervención tecnológica.
*   **Análisis Inferencial:** Dado que el diseño es preexperimental con un solo grupo y se compararán dos momentos (pretest y postest) de la misma variable, la prueba estadística adecuada será la **prueba t de Student para muestras relacionadas** (siempre que los datos sigan una distribución normal paramétrica, la cual será verificada previamente mediante la prueba de *Shapiro-Wilk*). En el caso de que los datos no cumplan con el supuesto de normalidad, se utilizará la prueba no paramétrica de los rangos con signo de **Wilcoxon**.
Para aceptar o rechazar las hipótesis (H0 y H1), se establecerá un **nivel de significancia de α = 0.05** (margen de error del 5% y nivel de confianza del 95%).
*   **Herramientas estadísticas:** Todo el procesamiento, incluyendo el cálculo descriptivo y las pruebas de inferencia estadística, será realizado computacionalmente mediante **scripts desarrollados en el lenguaje de programación Python**, empleando la librería especializada **SciPy** para las pruebas de hipótesis y *Pandas* para la estructuración y limpieza de los datos.

### 5.1. Cronograma de actividades
El desarrollo de la investigación se ejecutará en un plazo de 6 meses durante el año 2026, estructurado de la siguiente manera:
*   **Mes 1:** Fase 1 y 2 - Diagnóstico de la situación actual, recolección de datos (Pretest), limpieza y estructuración.
*   **Mes 2 y 3:** Fase 3 - Modelado computacional (Prueba, entrenamiento y selección de los algoritmos de Machine Learning).
*   **Mes 4:** Fase 4 - Desarrollo, programación e integración del sistema web (Backend, Frontend y Dashboard predictivo).
*   **Mes 5:** Fase 5 - Implementación, despliegue operativo en la clínica y recolección de datos finales (Postest).
*   **Mes 6:** Fase 6 - Procesamiento y análisis estadístico, validación de resultados y redacción del informe final de tesis.

### 5.2. Recursos humanos
*   **Investigadores (Tesistas):** Estd. Walter Emmanuel Salas Jimenez y Estd. Ángel José Vargas Gutierrez, encargados del diseño metodológico, desarrollo del software, entrenamiento del modelo de Machine Learning y redacción del documento.
*   **Asesor de tesis:** Mag. Ricardo Eduardo Valcárcel Alvarado, responsable de la guía técnica, científica y metodológica del proyecto de investigación.
*   **Personal de apoyo institucional:** Jefe del área de farmacia y personal administrativo logístico de la Clínica La Luz (Tacna), quienes brindarán los accesos a los datos históricos, validarán los requerimientos del sistema y colaborarán durante la fase de despliegue y pruebas del entorno web en el flujo real de trabajo.

### 5.3. Fuentes de financiamiento y presupuesto
La presente investigación será de **autofinanciamiento**; todos los gastos derivados para el desarrollo del proyecto serán cubiertos íntegramente por los investigadores (tesistas). El presupuesto estimado contempla los siguientes rubros:
*   **Bienes:** Equipos de cómputo, suministros de escritorio y material de impresión.
*   **Servicios tecnológicos:** Alquiler de servidores en la nube (VPS / Cloud Hosting) para el despliegue del sistema web y la base de datos, servicio de internet y adquisición de posibles herramientas especializadas.
*   **Servicios generales y logísticos:** Gastos de transporte hacia la clínica (movilidad local) y encuadernación/trámites administrativos para la sustentación.
*   **Imprevistos:** Fondo de reserva (aprox. 10% del total) asignado para cubrir contingencias o alzas en los costos de infraestructura en la nube.
