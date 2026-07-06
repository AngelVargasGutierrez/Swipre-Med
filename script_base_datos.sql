-- =================================================================================
-- SISTEMA MOPGIMED - SCRIPT COMPLETO DE BASE DE DATOS
-- =================================================================================
-- Descripción: Script para la creación de esquema, datos iniciales, 
--              Triggers y Procedimientos Almacenados.
-- Base de Datos: mopgimed
-- =================================================================================

CREATE DATABASE IF NOT EXISTS `mopgimed` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `mopgimed`;

-- ---------------------------------------------------------------------------------
-- 1. ESTRUCTURA DE TABLAS (DDL)
-- ---------------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS users (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  username   VARCHAR(50)  UNIQUE NOT NULL,
  password   VARCHAR(100) NOT NULL,
  role       VARCHAR(20)  NOT NULL,
  name       VARCHAR(100) NOT NULL,
  role_label VARCHAR(50)  NOT NULL,
  email      VARCHAR(100),
  estado     VARCHAR(20)  DEFAULT 'Activo',
  created_at DATE
);

CREATE TABLE IF NOT EXISTS medicamentos (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  codigo       VARCHAR(20)    UNIQUE NOT NULL,
  nombre       VARCHAR(200)   NOT NULL,
  laboratorio  VARCHAR(100),
  lote         VARCHAR(50),
  stock        INT            DEFAULT 0,
  stock_min    INT            DEFAULT 0,
  costo_unit   DECIMAL(10,2)  DEFAULT 0,
  precio_venta DECIMAL(10,2)  DEFAULT 0,
  vencimiento  DATE,
  r_sanitario  VARCHAR(50),
  estado       VARCHAR(20)    DEFAULT 'Normal',
  categoria    VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS notificaciones (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  medicamento_id INT DEFAULT NULL,
  tipo           VARCHAR(50),
  titulo         VARCHAR(200),
  descripcion    TEXT,
  fecha          VARCHAR(50),
  color          VARCHAR(20),
  leida          TINYINT(1) DEFAULT 0,
  prioridad      VARCHAR(10) DEFAULT 'Low',
  FOREIGN KEY (medicamento_id) REFERENCES medicamentos(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS movimientos_semana (
  id       INT AUTO_INCREMENT PRIMARY KEY,
  dia      VARCHAR(10),
  entradas INT DEFAULT 0,
  salidas  INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS comparativa_mensual (
  id      INT AUTO_INCREMENT PRIMARY KEY,
  mes     VARCHAR(10),
  ventas  INT DEFAULT 0,
  compras INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS prediccion_demanda (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  mes        VARCHAR(10),
  real_val   INT,
  prediccion INT
);

CREATE TABLE IF NOT EXISTS tendencias (
  id        INT AUTO_INCREMENT PRIMARY KEY,
  categoria VARCHAR(100),
  cambio    INT,
  positivo  TINYINT(1) DEFAULT 1
);

CREATE TABLE IF NOT EXISTS predicciones_criticas (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  medicamento_id INT DEFAULT NULL,
  nombre         VARCHAR(200),
  stock_actual   INT,
  fecha_predicha VARCHAR(20),
  ordenar        INT,
  prioridad      VARCHAR(10),
  FOREIGN KEY (medicamento_id) REFERENCES medicamentos(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS alertas (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  medicamento_id INT DEFAULT NULL,
  titulo         VARCHAR(200),
  descripcion    TEXT,
  fecha          VARCHAR(50),
  color          VARCHAR(20),
  FOREIGN KEY (medicamento_id) REFERENCES medicamentos(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS historial_acciones (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT DEFAULT NULL,
  fecha      VARCHAR(50),
  usuario    VARCHAR(100),
  accion     VARCHAR(200),
  modulo     VARCHAR(50),
  detalle    TEXT,
  FOREIGN KEY (usuario_id) REFERENCES users(id) ON DELETE SET NULL
);


-- ---------------------------------------------------------------------------------
-- 2. DATOS INICIALES DE PRUEBA (DML)
-- ---------------------------------------------------------------------------------

-- Vaciar tablas en caso de ejecución múltiple
DELETE FROM historial_acciones;
DELETE FROM alertas;
DELETE FROM predicciones_criticas;
DELETE FROM tendencias;
DELETE FROM prediccion_demanda;
DELETE FROM comparativa_mensual;
DELETE FROM movimientos_semana;
DELETE FROM notificaciones;
DELETE FROM medicamentos;
DELETE FROM users;
ALTER TABLE users AUTO_INCREMENT = 1;
ALTER TABLE medicamentos AUTO_INCREMENT = 1;

-- Insertar Usuarios
INSERT INTO users (username,password,role,name,role_label,email,estado,created_at) VALUES
('admin',   'admin123',   'admin',   'Juan Pérez',       'Administrador','juan.perez@mopgimed.com',      'Activo',  '2024-01-14'),
('farmacia','farmacia123','farmacia','María González',   'Farmacia',     'maria.gonzalez@mopgimed.com',  'Activo',  '2024-02-09'),
('jefatura','jefatura123','jefatura','Carlos Rodríguez','Jefatura',     'carlos.rodriguez@mopgimed.com','Activo',  '2024-01-19'),
('almacen', 'almacen123', 'almacen', 'Pedro Almacén',    'Almacén',      'almacen@mopgimed.com',         'Activo',  '2024-05-10'),
('logistica','logistica123','logistica','Ana Logística','Logística',    'logistica@mopgimed.com',       'Activo',  '2024-05-11');

-- Insertar Medicamentos
INSERT INTO medicamentos (codigo,nombre,laboratorio,lote,stock,stock_min,costo_unit,precio_venta,vencimiento,r_sanitario,estado,categoria) VALUES
('FARM-ANL001','Paracetamol 500mg',         'Laboratorios ABC','PAR-2024-001',1500,500,0.50,1.20, '2025-12-30','RSS-001-2024','Normal', 'Analgésicos'),
('FARM-ANL002','Ibuprofeno 400mg',           'Farmacéutica XYZ','IBU-2024-005', 250,300,0.75,1.80, '2025-06-29','RSS-002-2024','Bajo',   'Analgésicos'),
('FARM-ANT001','Amoxicilina 500mg',          'BioFarma',        'AMO-2023-012',  80,200,1.10,2.80, '2024-08-14','RSS-003-2024','Crítico','Antibióticos'),
('FARM-CAR001','Atorvastatina 20mg',         'CardioLab',       'ATO-2024-001', 800,100,1.20,3.50, '2027-02-28','RSS-004-2024','Normal', 'Cardiovascular'),
('FARM-GAS001','Omeprazol 20mg',             'GastroLab',       'OME-2024-002', 600,150,0.90,2.20, '2026-09-30','RSS-005-2024','Normal', 'Antiácidos'),
('FARM-CAR002','Losartán 50mg',              'Cardiopharma',    'LOS-2024-001', 450,100,1.50,4.00, '2027-03-31','RSS-006-2024','Normal', 'Cardiovascular'),
('FARM-DIA001','Metformina 500mg',           'DiabetesCare',    'MET-2024-001', 700,200,0.60,1.50, '2026-12-31','RSS-007-2024','Normal', 'Antidiabéticos'),
('FARM-RES001','Salbutamol 100mcg',          'RespiraLab',      'SAL-2024-002', 150,100,3.50,8.00, '2026-06-30','RSS-008-2024','Bajo',   'Broncodilatadores'),
('FARM-GAS002','Ranitidina 150mg',           'GastroLab',       'RAN-2024-001', 300,100,0.80,2.00, '2026-05-04','RSS-009-2024','Normal', 'Antiácidos'),
('FARM-ALL001','Loratadina 10mg',            'AllergyPharma',   'LOR-2024-003', 400,150,0.45,1.10, '2027-02-28','RSS-010-2024','Normal', 'Antihistamínicos'),
('FARM-DER001','Betametasona Crema 0.1%',    'TopicalMed',      'BET-2024-001', 200, 50,2.00,5.00, '2026-11-30','RSS-011-2024','Normal', 'Dermatológicos'),
('FARM-PSI001','Alprazolam 0.5mg',           'NeuroPharma',     'ALP-2024-002',  60,100,0.90,2.50, '2025-07-31','RSS-012-2024','Crítico','Psicotrópicos'),
('FARM-CAR003','Enalapril 10mg',             'CardioLab',       'ENA-2024-001', 550,150,0.70,1.80, '2027-01-31','RSS-013-2024','Normal', 'Cardiovascular'),
('FARM-ANL003','Acetaminofén 500mg Jarabe',  'Laboratorios ABC','ACE-2024-005', 320,100,1.80,4.50, '2027-04-30','RSS-014-2024','Normal', 'Analgésicos'),
('FARM-DIA002','Insulina Glargina 100UI/mL', 'DiabetesCare',    'INS-2024-001',  50, 80,25.00,60.00,'2025-05-15','RSS-015-2024','Crítico','Antidiabéticos'),
('FARM-ANT002','Azitromicina 500mg',         'BioFarma',        'AZI-2024-003', 180,100,2.50,6.00, '2027-02-28','RSS-016-2024','Normal', 'Antibióticos'),
('FARM-GAS003','Metoclopramida 10mg',        'GastroLab',       'MTC-2024-002', 420,100,0.55,1.40, '2026-08-31','RSS-017-2024','Normal', 'Gastrointestinal'),
('FARM-NEU001','Sertralina 50mg',            'NeuroPharma',     'SER-2024-001', 280,100,1.30,3.20, '2027-06-30','RSS-018-2024','Normal', 'Antidepresivos'),
('FARM-DER002','Clotrimazol Crema 1%',       'TopicalMed',      'CLO-2024-002', 150, 50,1.50,3.80, '2027-09-30','RSS-019-2024','Normal', 'Dermatológicos'),
('FARM-ALL002','Cetirizina 10mg',            'AllergyPharma',   'CET-2024-001', 350,100,0.60,1.50, '2027-03-31','RSS-020-2024','Normal', 'Antihistamínicos');

-- Insertar Notificaciones
INSERT INTO notificaciones (tipo,titulo,descripcion,fecha,color,leida,prioridad) VALUES
('stock-critico','Stock Crítico', 'Amoxicilina 500mg tiene stock crítico (80 unidades)', '15/4/2026, 8:00:00', 'red', 0,'High');


-- ---------------------------------------------------------------------------------
-- 3. TRIGGERS (DISPARADORES)
-- ---------------------------------------------------------------------------------
DELIMITER //

-- Trigger 1: Actualizar Estado del Medicamento automáticamente
-- Evalúa el nivel de stock (Crítico si está a la mitad del mínimo, Bajo si es menor al mínimo, Normal en resto)
DROP TRIGGER IF EXISTS trg_actualizar_estado_medicamento //
CREATE TRIGGER trg_actualizar_estado_medicamento
BEFORE UPDATE ON medicamentos
FOR EACH ROW
BEGIN
    IF NEW.stock <= (NEW.stock_min * 0.5) THEN
        SET NEW.estado = 'Crítico';
    ELSEIF NEW.stock < NEW.stock_min THEN
        SET NEW.estado = 'Bajo';
    ELSE
        SET NEW.estado = 'Normal';
    END IF;
END //

-- Trigger 2: Registrar Auditoría / Historial Automático al crear un medicamento
DROP TRIGGER IF EXISTS trg_registrar_historial_medicamento //
CREATE TRIGGER trg_registrar_historial_medicamento
AFTER INSERT ON medicamentos
FOR EACH ROW
BEGIN
    INSERT INTO historial_acciones (fecha, usuario, accion, modulo, detalle)
    VALUES (
        DATE_FORMAT(NOW(), '%d/%m/%Y, %H:%i:%s'),
        'Sistema Base de Datos',
        'Alta de Medicamento',
        'Medicamentos',
        CONCAT('Se registró automáticamente el medicamento: ', NEW.nombre)
    );
END //

-- ---------------------------------------------------------------------------------
-- 4. PROCEDIMIENTOS ALMACENADOS (STORED PROCEDURES)
-- ---------------------------------------------------------------------------------

-- Procedimiento 1: Reporte Rápido de Stock Crítico y Bajo
-- Devuelve los medicamentos con deficiencia de inventario.
DROP PROCEDURE IF EXISTS sp_reporte_stock_critico //
CREATE PROCEDURE sp_reporte_stock_critico()
BEGIN
    SELECT 
        codigo, 
        nombre, 
        stock, 
        stock_min, 
        estado, 
        categoria 
    FROM medicamentos 
    WHERE estado IN ('Crítico', 'Bajo') 
    ORDER BY estado DESC, stock ASC;
END //

-- Procedimiento 2: Mantenimiento (Limpiar Notificaciones Leídas Antiguas)
-- Elimina notificaciones que ya fueron leídas
DROP PROCEDURE IF EXISTS sp_limpiar_notificaciones //
CREATE PROCEDURE sp_limpiar_notificaciones()
BEGIN
    DELETE FROM notificaciones 
    WHERE leida = 1;
END //

DELIMITER ;

-- =================================================================================
-- FIN DEL SCRIPT
-- =================================================================================
