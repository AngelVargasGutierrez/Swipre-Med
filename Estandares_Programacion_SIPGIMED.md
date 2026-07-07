# UNIVERSIDAD PRIVADA DE TACNA
## FACULTAD DE INGENIERÍA
### Escuela Profesional de Ingeniería de Sistemas

**Sistema Inteligente de Inventario Farmacéutico con IA - SIPGIMED**

**Curso:** Gestión y Configuración de Software  
**Docente:** Ing. Ricardo Eduardo Valcárcel Alvarado

**Integrantes:**
- Ángel José Vargas Gutierrez (2020066922)
- Walter Emmanuel Salas Jimenez (2022073896)

Tacna – Perú  
2026 - I

---

# Sistema Inteligente de Inventario Farmacéutico con IA - SIPGIMED

## Documento de Estándares de Programación
**Versión 1.0**

### Historia de Revisión

| Ítem | Fecha | Versión | Descripción | Equipo |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 06/07/2026 | 1.0 | Versión Inicial adaptada al stack tecnológico de SIPGIMED (React + Node.js + Inteligencia Artificial Hugging Face) | Equipo SIPGIMED |

---

## Tabla de Contenidos

1. Objetivo
2. Declaración de Variables
   - Alcance de la Variable
   - 2.1 Descripción de la Variable
   - 2.2 Variables de Tipo Arreglo
3. Definición de Controles y Entorno
   - 3.1 Tipo de Datos (Adaptados al Entorno JS/Node)
   - 3.2 Nomenclatura para Controles (UI en React)
   - 3.3 Nombre Descriptivo del Control (Eventos)
   - 3.4 Declaración de Variables, Atributos y Objetos
   - 3.5 Declaración de Clases / Componentes
   - 3.6 Declaración de Métodos (Backend)
   - 3.7 Declaración de Funciones (Frontend / Utilidades)
   - 3.8 Control de Versiones de Código Fuente
   - 3.9 Controles de Base de Datos y Backend
4. Clases y Controladores
5. Métodos, Procedimientos y Funciones Definidos por el Usuario
6. Beneficios
7. Conclusiones

---

## 1. Objetivo

Reglamentar la forma en que se implementará el código fuente del proyecto **SIPGIMED**, pasando por las variables, componentes (React), funciones predictivas (Hugging Face / IA), rutas, controladores y todo aquello implicado en el código base.
Mejorar y uniformizar, a través de las reglas que se proponen, el estilo de programación que tiene cada desarrollador dentro de este stack JavaScript (MERN + AI).
Los nombres de variables serán semánticamente correctos, permitiendo entender su propósito y tipo de dato.
La decisión de poner un nombre a una variable o componente será automática al seguir estas reglas de nomenclatura moderna.
Se facilitará el mantenimiento y la lectura tanto en el Frontend (Vite/React) como en el Backend (Express/Node.js) y las integraciones heurísticas y de IA.

## 2. Declaración de Variables

La longitud de la variable no debe ser tan grande de tal forma que el programador tenga la facilidad de manejo sobre la misma, pero tampoco tan corta que no pueda describirse claramente. La longitud recomendada es de 10 a 25 caracteres.

### Alcance de la Variable

En entornos modernos (ES6+), el alcance se determina por el bloque de declaración (`const`, `let`). Sin embargo, se pueden usar prefijos conceptuales para denotar rápidamente la naturaleza de la variable:

| Alcance / Tipo | Regla (CamelCase/Snake) | Ejemplo |
| :--- | :--- | :--- |
| Global (Variables de Entorno) | `UPPER_SNAKE_CASE` | `VITE_API_BASE_URL`, `HF_API_TOKEN` |
| Constantes Globales Exportadas | `UPPER_SNAKE_CASE` | `ROLE_LABELS` |
| Variables Locales de Función | `camelCase` | `stockActual`, `cantidadDispensada` |
| Variables de Estado (React) | `camelCase` | `isCargandoReporte`, `prediccionesIA` |
| Variables de Contexto (Context API) | `camelCase` | `authContext`, `medicamentoContext` |

### 2.1 Descripción de la Variable

Nombre que se le asignará a la variable para que se le identifique de inmediato.
- **Booleanos:** deben prefijarse con `is`, `has`, `should`. Ejemplos: `isLoading`, `hasStockCritico`, `isUsingFallback`.
- **Identificadores:** deben usar el sufijo `Id`. Ejemplos: `usuarioId`, `medicamentoId`, `loteId`.
- **Datos generales:** nombres descriptivos claros. Ejemplos: `estadoStock`, `stockMinimo`, `valorInventario`.

### 2.2 Variables de Tipo Arreglo

Las variables que representen un conjunto de elementos (Arrays) deben declararse en plural o utilizar el sufijo `List` / `Array`.
Ejemplos: `medicamentos`, `movimientosList`, `variantesIAArray`, `notificaciones`.

## 3. Definición de Controles y Entorno

### 3.1 Tipo de Datos (Adaptados al Entorno JS/Node)

Dado que JavaScript posee tipado dinámico, la convención de nombres ayuda a identificar el contenido:

| Tipo Esperado | Descripción de la Convención | Ejemplo de Variable |
| :--- | :--- | :--- |
| String (Cadena) | Nombre descriptivo directo | `nombreComercial`, `categoriaTerm` |
| Number (Número) | Cantidad, precio, identificador | `totalInventario`, `precioVenta` |
| Boolean (Lógico) | Pregunta o estado actual | `isCritico`, `isIaDisponible` |
| Object / JSON | Entidad de negocio | `medicamentoData`, `prediccionLSTM` |
| Date | Fecha/Hora | `fechaVencimiento`, `createdAt` |

### 3.2 Nomenclatura para Controles (UI en React)

En la interfaz de React, los elementos interactivos se manejan semánticamente. Cuando se definen referencias (`useRef`) o manejadores de eventos, se utilizan convenciones claras:

| Elemento Interactivo | Prefijo de Función Manejadora | Ejemplo |
| :--- | :--- | :--- |
| Input / Select (Cambio) | `handle[Name]Change` | `handleCategoriaChange`, `handleStockChange` |
| Button (Click) | `handle[Action]Click` | `handleExportExcelClick`, `handlePredictClick` |
| Form (Envío) | `handle[Entity]Submit` | `handleMedicamentoSubmit`, `handleLoginSubmit` |

### 3.3 Nombre Descriptivo del Control (Eventos)

Formado por el prefijo de la acción (`handle`, `on`) y la descripción lógica de lo que desencadena.
- `handleLoginSubmit`
- `onModalClose`
- `handlePredictDemand`

### 3.4 Declaración de Variables, Atributos y Objetos

Se debe declarar utilizando `const` para valores inmutables o referencias de objetos/arreglos, y `let` solo para variables que sufrirán mutaciones. **Prohibido el uso de `var`.**

| Regla | Detalle |
| :--- | :--- |
| Formato | CamelCase (longitud máxima recomendada: 30 caracteres) |
| Observaciones | Prohibido el uso de caracteres especiales (ñ, tildes, #, &, etc.) |

```javascript
const nombreLaboratorio = "";      // Ejemplo (inmutable)
let contadorAlertas = 0;           // Ejemplo (mutación)
```

### 3.5 Declaración de Clases / Componentes

En **SIPGIMED** se utilizan Componentes Funcionales y Módulos. Todos los Componentes de React inician con mayúscula (PascalCase). El archivo debe tener exactamente el mismo nombre del componente.

| Aspecto | Detalle |
| :--- | :--- |
| Sintaxis | `const NombreComponente = () => { ... }` |
| Descripción | Todos los componentes de React inician con mayúscula (PascalCase) |
| Observaciones | El archivo debe tener exactamente el mismo nombre (ej. `SemaforoDetalle.jsx`, `Dashboard.jsx`) |
| Ejemplo | `const MedicamentosList = ({ medicamentos }) => { ... }` |

### 3.6 Declaración de Métodos (Backend)

En Express, los métodos corresponden a las funciones del controlador. Se utiliza CamelCase, usualmente iniciando con una acción CRUD (`get`, `create`, `update`, `delete`) o acciones de negocio (`filtrar`, `buscarConIA`). Siempre se debe usar el envoltorio `try/catch`.

```javascript
const registrarLote = async (req, res) => { ... }
const getSugerenciasIA = async (req, res) => { ... }
```

### 3.7 Declaración de Funciones (Frontend / Utilidades)

CamelCase para utilidades genéricas o llamadas a la API (`fetchData`, `exportToExcel`). Se debe evitar anidaciones profundas y retornar resultados claros.

```javascript
export const exportarReporteExcel = (dataToExport) => { ... }
```

### 3.8 Control de Versiones de Código Fuente

**SIPGIMED** emplea Git como sistema de control de versiones distribuido.
- **Commits:** deben ser claros y describir la funcionalidad agregada (Ej: "IA: Integrar endpoint de predicción Hugging Face").
- **Despliegues:** se suben directamente a la rama master y, mediante `git push heroku master` o integración continua, se envían a los servidores de Heroku.

### 3.9 Controles de Base de Datos y Backend

Para la manipulación de la base de datos (MySQL/MariaDB) y archivos fuente (Excels de REPORTES DATA) en Node.js, se estructurará con las siguientes convenciones:

| Capa / Componente | Sufijo / Convención de Nombre | Ejemplo |
| :--- | :--- | :--- |
| Routes (Rutas HTTP) | `[modulo]Routes.js` | `medicamentoRoutes.js`, `reporteRoutes.js` |
| Controllers (Lógica) | `[modulo]Controller.js` | `analyticsController.js` |
| Modelo DB / Consultas | `[modulo]Model.js` | `inventarioModel.js`, `dashboardModel.js` |
| Servicios Externos | `[servicio]Service.js` | `geminiService.js` |
| Datos de Respaldo / IA | `[contexto]Fallback.js` | `catalogoFallback.js` |
| Config DB | `db.js` o `connection.js` | `const pool = mysql.createPool(...)` |

---

## 4. Clases y Controladores

Dado que Node y React evitan en lo posible la herencia clásica en favor de la composición funcional, el rol de las "clases" se delega a los **Controladores**, **Servicios (IA)** y a los **Contextos** de estado.
El nombre del archivo del controlador (ej: `authController.js`, `reporteController.js`) es auto descriptivo para la entidad o flujo que maneja.

## 5. Métodos, Procedimientos y Funciones Definidos por el Usuario

**Patrón: Verbo-Sustantivo**
El estándar para funciones lógicas es usar un **Verbo** que describa la acción, seguida de un **Sustantivo** (sobre qué actúa).

- **Correcto:** `obtenerMedicamento`, `eliminarLote`, `calcularProyeccionIA`, `exportarExcel`.
- **Incorrecto:** `medicamento`, `hacerCosas`, `data_get`, `llamarHuggingFace`.

Para la acción de modificar el estado de un fármaco o lote:
`modificarEstadoStock`
*Verbo:* modificar | *Sustantivo:* EstadoStock

## 6. Beneficios

- La documentación y la buena nomenclatura (camelCase/PascalCase) hacen el código en JavaScript mucho más legible, sobre todo al manejar flujos asíncronos complejos como IA y parseo de Excels.
- Al emplear destructuración (`const { id, stockActual } = req.body;`) y `async/await`, se evita el "Callback Hell" clásico de JS.
- Facilita la comprensión instantánea al revisar código legado (ej. si veo `isIaDisponible`, sé de inmediato que es un booleano para usar el Fallback Heurístico si Hugging Face no responde).

## 7. Conclusiones

- Una implementación legible y mantenible en React/Node solo se logra respetando los estándares de nombres (PascalCase para componentes, camelCase para hooks y funciones).
- El programador debe tener presente la separación de responsabilidades: el Frontend nunca toca SQL ni procesa predicciones IA pesadas, y el Backend nunca renderiza HTML/CSS directamente (solo envía JSON y archivos `.xlsx`).
- Al mantener nombres sugestivos y métodos estructurados, se obtiene un sistema escalable, resiliente a caídas de API externas y a prueba de deudas técnicas.
