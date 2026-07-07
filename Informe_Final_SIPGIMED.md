# UNIVERSIDAD PRIVADA DE TACNA
## FACULTAD DE INGENIERÍA
### Escuela Profesional de Ingeniería de Sistemas

**Informe Final**
**PROYECTO DE UNIDAD**

**Sistema Inteligente de Inventario Farmacéutico con IA - SIPGIMED**

**Curso:** Gestión y Configuración de Software  
**Docente:** Ing. Ricardo Eduardo Valcárcel Alvarado

**Integrantes:**
- Ángel José Vargas Gutierrez (2020066922)
- Walter Emmanuel Salas Jimenez (2022073896)

**Tacna – Perú**  
**2026**

---

### CONTROL DE VERSIONES
| Versión | Hecha por | Revisada por | Aprobada por | Fecha | Motivo |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1.0 | AJVG, WESJ | RVA | - | 06/07/2026 | Versión Original |

---

# Sistema Inteligente de Inventario Farmacéutico con IA - SIPGIMED
## Informe Final
**Versión 1.0**

---

## ÍNDICE GENERAL

1. Introducción
2. Antecedentes
3. Planteamiento del Problema
   - 3.1. Problema
   - 3.2. Justificación
   - 3.3. Alcance
4. Objetivos
   - 4.1. Objetivo General
   - 4.2. Objetivo Específicos
5. Marco Teórico
6. Desarrollo de la Solución
   - 6.1. Análisis de Factibilidad
   - 6.2. Tecnología de Desarrollo
   - 6.3. Metodología de implementación
   - 6.4. Etapas del Proceso de Desarrollo
7. Cronograma
8. Presupuesto
9. Conclusiones
10. Recomendaciones
11. Referencias
12. Anexos

---

## 1. Introducción

En la actualidad, la gestión de inventarios farmacéuticos en los establecimientos de salud enfrenta un desafío crítico relacionado con el control de stock y la predicción de la demanda. Los hospitales y farmacias, al manejar un volumen masivo de medicamentos, se enfrentan a problemas derivados de la ausencia de herramientas tecnológicas predictivas. Fenómenos como el desabastecimiento de medicamentos esenciales, la pérdida económica por caducidad de lotes, la administración ineficaz de los recursos logísticos y la pérdida de trazabilidad sobre los movimientos del inventario comprometen directamente la calidad de la atención al paciente. Esta falta de automatización genera caos en los registros y debilita la capacidad de respuesta ante picos de demanda.

Bajo esta premisa nace **SIPGIMED**, un Sistema Inteligente de Inventario Farmacéutico diseñado específicamente para la gestión predictiva y analítica de medicamentos. SIPGIMED rompe con la desorganización operativa al proveer un entorno estructurado que automatiza la lectura de reportes y facilita la toma de decisiones. A través de una arquitectura moderna basada en el control de acceso por roles dinámicos (RBAC), el sistema se adapta a los perfiles de Farmacia, Jefatura, Logística y Administración. Mediante su integración con la API de Inteligencia Artificial de Hugging Face, SIPGIMED actúa como un entorno de control riguroso que anticipa roturas de stock, sugiere variantes farmacéuticas y alerta sobre vencimientos inminentes, asegurando una disponibilidad constante de los recursos.

El objetivo central de este informe es presentar el diseño, la viabilidad y los resultados de SIPGIMED como un catalizador de la eficiencia logística en el sector salud. La relevancia de este proyecto radica en la necesidad urgente de dotar a las instituciones farmacéuticas de herramientas basadas en Machine Learning que aseguren la trazabilidad. La inversión total de desarrollo e implementación se ha calculado meticulosamente en S/. 15,459.83 (aprox. $4,542 USD), demostrando una alta rentabilidad financiera sustentada en la reducción drástica de pérdidas por caducidad y la optimización de compras.

## 2. Antecedentes

La gestión del ciclo de vida del inventario en las farmacias ha evolucionado históricamente desde el seguimiento puramente manual mediante hojas de cálculo hacia la automatización mediante sistemas ERP. Tradicionalmente, la administración de los medicamentos se ha realizado de forma reactiva, apoyada en inventarios físicos periódicos y reportes estáticos. En el contexto local, los procesos tradicionales de abastecimiento adolecen de una desconexión crítica entre el consumo diario y la planificación de compras, lo que dificulta al jefe de farmacia monitorear el progreso real y prevenir el desabastecimiento de productos de alta rotación.

Con la adopción generalizada de sistemas básicos de ventas, el panorama ha mejorado, pero ha evidenciado nuevos problemas analíticos. Al trabajar sin una plataforma predictiva, los equipos incurren frecuentemente en compras innecesarias de medicamentos de baja rotación y enfrentan quiebres de stock repentinos durante temporadas de alta demanda (como campañas de salud o brotes epidemiológicos). Esta falta de trazabilidad proactiva afecta la calidad del servicio y compromete el presupuesto institucional.

El proyecto SIPGIMED surge como una respuesta técnica e innovadora a esta problemática por parte del equipo de trabajo de la UPT, bajo la dirección del Ing. Ricardo Valcárcel Alvarado. A diferencia de los enfoques convencionales que solo registran entradas y salidas, SIPGIMED propone un sistema web integrado que fusiona los datos históricos de Excel (`REPORTES DATA`) con algoritmos de Inteligencia Artificial. A través de la automatización de alertas semafóricas, sugerencias de búsqueda asistidas por IA y un mecanismo de "Fallback" (respaldo heurístico local en caso de caída del servidor de IA), el sistema se posiciona como un antecedente innovador en la región. 

## 3. Planteamiento del Problema

### 3.1. Problema
En el sector farmacéutico y hospitalario de la región, los equipos de logística y farmacia enfrentan una barrera crítica en el control, seguimiento y predicción de su inventario de medicamentos. Esta problemática se ha intensificado debido a que la gestión se realiza mediante el uso de herramientas estáticas (como reportes en Excel desvinculados) o sistemas de ventas tradicionales que carecen de capacidades predictivas. Esta desconexión provoca el vencimiento recurrente de lotes de medicamentos, compras ineficientes y, en el peor de los casos, la falta de disponibilidad de fármacos críticos para la atención de los pacientes.

Ante la ausencia de mecanismos centralizados e inteligentes para analizar el comportamiento del consumo, las compras se realizan de forma empírica. Como consecuencia, las instituciones incurren frecuentemente en sobrecostos logísticos. Adicionalmente, la falta de una plataforma integrada que controle de manera automática los niveles de stock mínimo y valide proyecciones de demanda limita severamente la toma de decisiones por parte de la jefatura, afectando de manera directa la calidad del servicio de salud.

### 3.2. Justificación
La implementación de SIPGIMED se justifica por la necesidad estratégica de centralizar y dotar de inteligencia a los procesos de gestión de inventarios. Al incorporar un módulo de Inteligencia Artificial conectado a modelos de Hugging Face y un sistema de procesamiento automático de archivos Excel, el proyecto proporciona a las farmacias una solución innovadora que garantiza la optimización de los recursos a lo largo de todo su ciclo de vida. Este enfoque técnico no solo reduce los riesgos de pérdida financiera por caducidad, sino que optimiza el uso del presupuesto de compras mediante un cuadro de mando (Dashboard) con métricas predictivas y reportes en tiempo real.

Desde una perspectiva económica y financiera, el proyecto se encuentra plenamente respaldado al mitigar costos por mermas y optimizar los flujos de adquisición. Los indicadores financieros demuestran su viabilidad absoluta, sustentada en un costo total de desarrollo de S/. 15,459.83. Los beneficios económicos esperados, derivados de la eficiencia operativa, superan con creces los costos del desarrollo e infraestructura del sistema. Asimismo, la solución se justifica a nivel legal cumpliendo estrictamente con la Ley de Protección de Datos Personales N.º 29733 mediante un esquema de control de acceso basado en roles (RBAC).

### 3.3. Alcance
El alcance de este proyecto abarca el diseño, desarrollo, despliegue e implementación de la plataforma web analítica denominada SIPGIMED. El sistema comprende la implementación de los siguientes módulos funcionales basados en una arquitectura de tres capas:

- **Módulo de Seguridad y Control de Acceso (RBAC):** Autenticación basada en JSON Web Tokens (JWT) y asignación de permisos dinámicos según el perfil (Administrador, Jefatura, Logística, Farmacia).
- **Módulo de Dashboard Analítico:** Panel de control interactivo con gráficos avanzados para visualizar el estado del inventario, valorizaciones, movimientos semanales y alertas tempranas.
- **Módulo de Gestión de Inventarios y Lotes:** Mantenimiento de medicamentos, control estricto de fechas de caducidad y cálculo automático de semáforos de stock.
- **Módulo de Integración con IA (Hugging Face):** Sincronización a través de API REST para generar predicciones de demanda, sugerencias farmacéuticas para corrección de términos y variantes, respaldado por un catálogo heurístico local (Fallback).
- **Módulo de Reportes Excel (REPORTES DATA):** Procesamiento y extracción dinámica de datos desde archivos Excel locales para generar reportes estructurados financieros y logísticos.

## 4. Objetivos

### 4.1. Objetivo General
Desarrollar, implementar y validar SIPGIMED, un sistema web inteligente para la Gestión Predictiva del Inventario Farmacéutico, diseñado bajo la arquitectura UML (casos de uso, robustez, secuencia y clases) e integrando Inteligencia Artificial para garantizar el abastecimiento oportuno y la reducción de pérdidas económicas en la EPIS-UPT y el sector salud.

### 4.2. Objetivo Específicos
- Documentar el diseño arquitectónico y lógico del sistema, detallando cómo se estructuran las narrativas de casos de uso, los diagramas de robustez y secuencia utilizando un lenguaje natural y centrado en el negocio.
- Describir la integración técnica con la API de Hugging Face y el motor de procesamiento de archivos Excel, detallando el algoritmo de tolerancia a fallos (Fallback Local) que asegura la operatividad ininterrumpida del módulo de búsquedas inteligentes.
- Sustentar la viabilidad técnica y operativa del proyecto, evidenciando la rentabilidad a través del presupuesto calculado de S/. 15,459.83, garantizando una interfaz web fluida construida sobre React y Node.js.

## 5. Marco Teórico
El fundamento metodológico y operativo de SIPGIMED se sustenta en la Gestión de Inventarios y la Inteligencia Artificial aplicada a la logística farmacéutica. Esta disciplina se complementa con la gestión del ciclo de vida del software basada en la metodología RUP (Rational Unified Process), estructurando el desarrollo en fases secuenciales y controladas: Inicio, Elaboración, Construcción y Transición.

Desde la perspectiva técnica y de automatización, el sistema implementa un modelo de Control de Acceso Basado en Roles (RBAC), habilitando paneles y operaciones específicas para Farmacéuticos y Administradores. Asimismo, la capacidad predictiva se logra mediante la Integración con modelos de Machine Learning alojados en Hugging Face, utilizando su API REST. Esta integración permite interceptar patrones de consumo y ofrecer variantes médicas. Para el diseño de la solución, se ha empleado el modelado estándar UML, traduciendo las reglas de negocio en diagramas de robustez y secuencia comprensibles en lenguaje natural.

## 6. Desarrollo de la Solución

### 6.1. Análisis de Factibilidad

**Dimensión Técnica:**
La elección de una arquitectura web basada en el stack MERN (MySQL en lugar de Mongo) + IA responde a la necesidad de proveer un entorno de alta disponibilidad y rendimiento. El backend en Node.js/Express, estructurado con lógica de controladores transaccionales, garantiza la consistencia ACID. Esta infraestructura se complementa con un servicio asíncrono para consumir la API de Hugging Face y un mecanismo de respaldo (Fallback) que previene caídas del sistema cuando la IA externa no responde, protegiendo la experiencia del usuario.
La interfaz de usuario construida en React ofrece una navegación fluida a través de cuadros de mando (Dashboards) reactivos sin necesidad de recargar la página.

**Dimensión Económica:**
El análisis de factibilidad económica demuestra que SIPGIMED es altamente rentable. El costo total de desarrollo estimado es de **$4,542 USD** (S/. 15,459.83). Este presupuesto se desglosa en:
- Costos Generales: $410
- Costos Operativos: $272
- Costos del Ambiente: $60
- Costos del Personal: $3,800
A largo plazo, el uso de herramientas de código abierto elimina el pago de licencias comerciales recurrentes. Los beneficios se traducen en la eliminación de pérdidas por medicamentos caducados y optimización del capital inmovilizado.

**Dimensión Operativa:**
La factibilidad operativa está garantizada por su capacidad para integrarse con los flujos de trabajo existentes (carga de Excel). El sistema automatiza tareas críticas como el cálculo de alertas de stock y la generación de gráficos estadísticos. Reglas de negocio estrictas, como el bloqueo de cuentas y la categorización automática de fármacos, aseguran la continuidad operativa de la farmacia.

**Dimensión Social y Legal:**
El impacto social es positivo, fomentando una mejor distribución de medicamentos a pacientes, previniendo la escasez. Opera bajo el estricto cumplimiento de la Ley N.° 29733 (Ley de Protección de Datos Personales), protegiendo accesos con JWT y criptografía. 

**Dimensión Ambiental:**
SIPGIMED promueve la estrategia "Cero Papel". Digitaliza el control de inventarios, reportes gerenciales y flujos de aprobación, logrando la conservación del medio ambiente y reduciendo el desperdicio de insumos médicos.

### 6.2. Tecnología de Desarrollo
El desarrollo de SIPGIMED se fundamenta en un stack tecnológico de alto rendimiento:
- **Frontend:** React, HTML5, CSS3, JavaScript (Vite), bibliotecas de gráficos estadísticos.
- **Backend:** Node.js, Express, procesamiento de archivos (xlsx/csv).
- **Base de Datos:** MySQL para persistencia relacional estricta.
- **Inteligencia Artificial:** Hugging Face API (modelos predictivos LSTM/NLP) y algoritmos heurísticos locales (Fallback).
- **Seguridad:** JSON Web Tokens (JWT) y bcrypt.

### 6.3. Metodología de implementación
Para el desarrollo de SIPGIMED, se ha seleccionado la metodología RUP (Rational Unified Process) debido a su enfoque disciplinado basado en fases. Los requerimientos funcionales priorizados incluyen la lectura automatizada de Excels, generación de tableros, y la búsqueda asistida por IA.

### 6.4. Etapas del Proceso de Desarrollo

- **Fase de Inicio:** Identificación de problemas logísticos en farmacias. Definición del alcance e integración de Hugging Face por parte de Ángel Vargas y Walter Salas, bajo supervisión del docente.
- **Fase de Elaboración:** Levantamiento de Casos de Uso, traducción a Lenguaje Natural de diagramas de Secuencia y Robustez, y estructuración de los Controladores.
- **Fase de Construcción:** Desarrollo del backend y conexión con la base de datos y la IA. Implementación de los módulos de carga de Excels, Dashboards y semáforos de alerta. Desarrollo del sistema Fallback.
- **Fase de Transición:** Pruebas de estrés y validación de las sugerencias de la IA. Despliegue formal, generación de reportes y manuales, cierre del proyecto.

## 7. Cronograma

| Fase RUP | Hito / Entregable Oficial | Duración | Descripción de la Entrega |
| :--- | :--- | :--- | :--- |
| **Inicio** | Informe de Factibilidad y Visión | 14 días | Estudio de viabilidad y alcance del sistema predictivo. |
| **Elaboración** | Modelamiento de Negocio, Casos de Uso y Robustez | 21 días | Narrativas, diagramas de robustez en lenguaje natural y SAD. |
| **Construcción** | Iteración de Base de Datos, IA y Dashboard | 28 días | Despliegue de DB, integración con Hugging Face, lectura de Excels y reportes. |
| **Transición** | Versión Final SIPGIMED y Documentación | 10 días | Cierre de línea base, pruebas de calidad y entrega del informe final. |

## 8. Presupuesto

A continuación se presenta el presupuesto consolidado del sistema SIPGIMED, calculado según estimaciones del mercado y horas hombre.

| Concepto | Monto (USD) | Equivalente (S/.) |
| :--- | :--- | :--- |
| **Costos Generales** | $410.00 | S/. 1,396.05 |
| **Costos Operativos** | $272.00 | S/. 926.16 |
| **Costos del Ambiente** | $60.00 | S/. 204.30 |
| **Costos del Personal** | $3,800.00 | S/. 12,933.32 |
| **Costo Total del Proyecto** | **$4,542.00** | **S/. 15,459.83** |

*Tabla 01: Los Costos Totales del Desarrollo del Sistema resumen toda la inversión inicial del proyecto SIPGIMED, alcanzando S/. 15,459.83.*

## 9. Conclusiones
El sistema SIPGIMED demuestra ser una solución de ingeniería altamente eficaz para mitigar los problemas de escasez, vencimiento y falta de predicción en el entorno farmacéutico. Mediante la automatización del análisis de datos provenientes de archivos Excel y la integración con Inteligencia Artificial, la plataforma proporciona a la Jefatura un control sin precedentes sobre el flujo de medicamentos. La implementación de la lógica heurística de "Fallback" garantiza que, incluso si la red externa de IA falla, el sistema nunca deja de asistir al farmacéutico, fortaleciendo la calidad de atención.

Desde la perspectiva técnica y financiera, la implementación de SIPGIMED es plenamente viable y sostenible, respaldada por una inversión controlada de S/. 15,459.83. La arquitectura que combina el procesamiento reactivo de React, un backend en Node.js y la infraestructura predictiva, garantiza un entorno robusto y escalable de innovación local en Tacna.

## 10. Recomendaciones
Se recomienda implementar un plan de monitoreo continuo sobre el tiempo de respuesta de la API de Hugging Face, asegurando que el mecanismo Fallback opere correctamente en situaciones de alta latencia de red. Es fundamental realizar copias de seguridad semanales de la carpeta `REPORTES DATA` y de la base de datos MySQL para prevenir pérdida de históricos.
Se aconseja que la jefatura de farmacia utilice las gráficas y tendencias del Dashboard como material principal en sus reuniones de presupuesto mensual, utilizando las predicciones de demanda como argumento sólido para la compra oportuna de lotes críticos.

## 11. Referencias
- Decreto Supremo N.° 003-2013-JUS. Reglamento de la Ley de Protección de Datos Personales – Perú.
- IBM Corporation. Rational Unified Process (RUP): Metodología de Desarrollo de Software.
- ISO/IEC 25010:2011. Systems and Software Quality Requirements and Evaluation (SQuaRE).
- Pressman, R. S. (2010). Ingeniería de Software: Un enfoque práctico (7a ed.). McGraw-Hill.

## 12. Anexos
- **Anexo 01:** Documento Factibilidad
- **Anexo 02:** Documento Visión
- **Anexo 03:** Documento SRS
- **Anexo 04:** Documento SAD
- **Anexo 05:** Documento Estándares de Programación (Adaptado a SIPGIMED)
