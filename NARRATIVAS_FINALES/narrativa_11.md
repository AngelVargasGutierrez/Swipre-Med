# UC-011 – Visualizar gráficos analíticos y predictivos

## a) UC-011 – Visualizar gráficos analíticos y predictivos

| Campo | Detalle |
|---|---|
| **Caso de uso** | UC-011 – Visualizar gráficos analíticos y predictivos |
| **Actores** | Personal de Logística, Jefatura de Farmacia, Administrador |
| **Propósito** | Proveer una interfaz gráfica e interactiva (Dashboard) que consolide la información del inventario mediante gráficos analíticos para facilitar la toma de decisiones estratégicas. |
| **Tipo** | Obligatorio (X) / Opcional ( ) |
| **Requisito ID (RF)** | RF-011 |
| **Versión** | 3.0 |
| **Descripción** | El sistema procesa los datos del inventario y los movimientos recientes para renderizar en el Dashboard un panel de control interactivo. Este incluye gráficos de barras para el stock por categoría y los medicamentos de mayor valor, un gráfico circular para el estado general del stock, y un gráfico de líneas para analizar los movimientos de la semana. |
| **Precondición** | El usuario debe estar autenticado en SIPGIMED. |
| **Postcondición** | El usuario visualiza el Dashboard con todos los gráficos analíticos actualizados en tiempo real. |

---

### Curso normal de eventos

| # | Usuario | Sistema |
|---|---|---|
| 1 | El personal autorizado ingresa al sistema y se dirige a la pantalla de inicio (Dashboard). | |
| 2 | | El sistema solicita los datos estadísticos e históricos al backend (`api.getDashboard()`). |
| 3 | | El sistema procesa la respuesta, la cual incluye el conteo de stock, valoración financiera, movimientos semanales y las matrices predictivas calculadas asíncronamente por el modelo de IA alojado en Hugging Face Spaces. |
| 4 | | El sistema renderiza el gráfico de barras "Stock por Categoría". |
| 5 | | El sistema renderiza el gráfico circular "Estado del Stock" coloreado por criticidad (Normal, Bajo, Crítico). |
| 6 | | El sistema renderiza el gráfico de líneas "Movimientos de la Semana" mostrando las entradas y salidas de los últimos días. |
| 7 | | El sistema renderiza el gráfico de barras horizontales "Top 5 Medicamentos por Valor". |
| 8 | El personal interactúa con los gráficos, pasando el cursor sobre ellos para ver las cantidades y porcentajes exactos (Tooltips). | |

---

### Flujo alterno 1 – Error de conexión

| # | Usuario | Sistema |
|---|---|---|
| 1 | El personal ingresa al Dashboard. | |
| 2 | | El sistema intenta cargar los gráficos pero el servidor no responde o falla la conexión. |
| 3 | | El sistema detiene la animación de carga y muestra un texto de error: "Error al cargar datos." |
| 4 | El personal contacta a soporte o recarga la página. | |
