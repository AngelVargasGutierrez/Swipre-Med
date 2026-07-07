# UC-012 – Listar Medicamentos Prioritarios

## a) UC-012 – Listar Medicamentos Prioritarios

| Campo | Detalle |
|---|---|
| **Caso de uso** | UC-012 – Listar Medicamentos Prioritarios |
| **Actores** | Personal de Logística, Jefatura de Farmacia, Administrador, Almacén |
| **Propósito** | Notificar al usuario sobre los medicamentos en estado crítico y proveer un listado detallado para gestionar aquellos que requieren atención inmediata por bajo stock o por fecha de vencimiento próxima. |
| **Tipo** | Obligatorio (X) / Opcional ( ) |
| **Requisito ID (RF)** | RF-012 |
| **Versión** | 3.0 |
| **Descripción** | Al iniciar sesión, el sistema despliega un Popup indicando si existen medicamentos críticos. Posteriormente, el usuario puede acceder a las vistas dedicadas (`/semaforo/stock` o `/semaforo/vencimiento`) desde el Dashboard, donde se lista exclusivamente a los medicamentos que ameritan prioridad, resaltados con etiquetas de colores (Badges). |
| **Precondición** | El usuario debe estar autenticado en SIPGIMED y deben existir productos en el inventario. |
| **Postcondición** | El usuario es notificado mediante el Popup y puede revisar la tabla especializada con los medicamentos prioritarios. |

---

### Curso normal de eventos

| # | Usuario | Sistema |
|---|---|---|
| 1 | El personal autorizado inicia sesión y el sistema carga el Dashboard. | |
| 2 | | El sistema analiza los datos y, si existen medicamentos con stock crítico o por vencer, despliega automáticamente un **Popup de Alerta**. |
| 3 | El personal visualiza la advertencia y hace clic en "Ok, cerrar" (o en "Ver Medicamentos"). | |
| 4 | El personal hace clic en el botón "Ver detalle" dentro de los bloques de alerta del Dashboard (Semáforo de Stock o Semáforo de Vencimientos). | |
| 5 | | El sistema enruta al usuario hacia la vista de detalle (`/semaforo/stock` o `/semaforo/vencimiento`). |
| 6 | | El sistema obtiene el inventario y lo filtra para dejar únicamente los medicamentos que cumplen la condición de prioridad (stock bajo/crítico o vencimiento menor a 30 días). |
| 7 | | El sistema renderiza una tabla mostrando solo el grupo priorizado, coloreando la columna de estado con Badges (Rojo para Crítico/Vencido, Naranja/Amarillo para Bajo/Por Vencer). |
| 8 | El personal utiliza el buscador de la tabla para localizar un medicamento específico dentro de esta lista de prioridad. | |
| 9 | El personal revisa las cantidades o fechas y regresa al Dashboard. | |

---

### Flujo alterno 1 – Ningún medicamento prioritario

| # | Usuario | Sistema |
|---|---|---|
| 1 | El personal inicia sesión. | |
| 2 | | El sistema determina que no hay alertas críticas. No se muestra el Popup. |
| 3 | El personal decide ingresar manualmente a "Ver detalle" del Semáforo de Vencimientos. | |
| 4 | | El sistema aplica el filtro y el resultado es vacío. |
| 5 | | El sistema muestra en pantalla un mensaje amigable indicando que no se encontraron medicamentos en esta categoría de alerta. |
