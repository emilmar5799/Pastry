-- ============================================================
-- SCM ANETT - Módulo SCM: Transporte, Eventos, Trazabilidad
-- Tablas + Datos de ejemplo para las 3 ventanas del proyecto
-- Figma Make "pastryy" integradas al ERP PastryFlora
-- ============================================================
USE Pastry;

-- ============================================================
-- TABLAS
-- ============================================================

-- 1. Transportistas
CREATE TABLE IF NOT EXISTS `carriers` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(200) NOT NULL,
  `phone` varchar(30) DEFAULT NULL,
  `vehicle_type` varchar(100) DEFAULT NULL,
  `active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- 2. Traslados (ventana Transporte)
CREATE TABLE IF NOT EXISTS `shipments` (
  `id` int NOT NULL AUTO_INCREMENT,
  `code` varchar(20) NOT NULL,
  `origin_branch_id` int NOT NULL,
  `destination` varchar(255) NOT NULL,
  `destination_branch_id` int DEFAULT NULL,
  `carrier_id` int NOT NULL,
  `scheduled_date` datetime NOT NULL,
  `delivered_date` datetime DEFAULT NULL,
  `product_id` int NOT NULL,
  `quantity` int NOT NULL,
  `status` enum('PROGRAMADO','EN_CAMINO','ENTREGADO','RETRASADO','CANCELADO') DEFAULT 'PROGRAMADO',
  `notes` text,
  `registered_by` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_shipment_code` (`code`),
  FOREIGN KEY (`origin_branch_id`) REFERENCES `branches` (`id`),
  FOREIGN KEY (`destination_branch_id`) REFERENCES `branches` (`id`),
  FOREIGN KEY (`carrier_id`) REFERENCES `carriers` (`id`),
  FOREIGN KEY (`product_id`) REFERENCES `products` (`id`),
  FOREIGN KEY (`registered_by`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- 3. Timeline de traslados (pasos del traslado)
CREATE TABLE IF NOT EXISTS `shipment_timeline` (
  `id` int NOT NULL AUTO_INCREMENT,
  `shipment_id` int NOT NULL,
  `step` enum('REGISTRADO','ASIGNADO','EN_CAMINO','RECIBIDO','CONFIRMADO') NOT NULL,
  `completed_at` datetime DEFAULT NULL,
  `completed_by` int DEFAULT NULL,
  `notes` text,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_shipment_step` (`shipment_id`, `step`),
  FOREIGN KEY (`shipment_id`) REFERENCES `shipments` (`id`),
  FOREIGN KEY (`completed_by`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- 4. Eventos y Pedidos Especiales (ventana Eventos)
CREATE TABLE IF NOT EXISTS `events` (
  `id` int NOT NULL AUTO_INCREMENT,
  `code` varchar(20) NOT NULL,
  `name` varchar(200) NOT NULL,
  `customer_id` int NOT NULL,
  `event_date` date NOT NULL,
  `location` varchar(300) NOT NULL,
  `main_product_id` int NOT NULL,
  `production_status` enum('SOLICITADO','APROBADO','EN_PRODUCCION','TERMINADO','DESPACHADO','ENTREGADO') DEFAULT 'SOLICITADO',
  `transport_status` enum('PENDIENTE','PROGRAMADO','EN_CAMINO','ENTREGADO') DEFAULT 'PENDIENTE',
  `responsible_id` int NOT NULL,
  `delivery_route` text,
  `assembler` varchar(200) DEFAULT NULL,
  `observations` text,
  `confirmation_status` varchar(100) DEFAULT 'Pendiente',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_event_code` (`code`),
  FOREIGN KEY (`customer_id`) REFERENCES `customers` (`id`),
  FOREIGN KEY (`main_product_id`) REFERENCES `products` (`id`),
  FOREIGN KEY (`responsible_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- 5. Productos por evento (un evento puede tener varios productos)
CREATE TABLE IF NOT EXISTS `event_products` (
  `id` int NOT NULL AUTO_INCREMENT,
  `event_id` int NOT NULL,
  `product_id` int NOT NULL,
  `quantity` int NOT NULL,
  `supply_details` text,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`event_id`) REFERENCES `events` (`id`),
  FOREIGN KEY (`product_id`) REFERENCES `products` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- 6. Lotes de trazabilidad (ventana Trazabilidad)
CREATE TABLE IF NOT EXISTS `trace_lots` (
  `id` int NOT NULL AUTO_INCREMENT,
  `code` varchar(20) NOT NULL,
  `product_id` int NOT NULL,
  `quantity` int NOT NULL,
  `oven_batch_id` int DEFAULT NULL,
  `event_id` int DEFAULT NULL,
  `shipment_id` int DEFAULT NULL,
  `overall_status` enum('EN_PROCESO','EN_TRANSITO','ENTREGADO','COMPLETADO') DEFAULT 'EN_PROCESO',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_trace_lot_code` (`code`),
  FOREIGN KEY (`product_id`) REFERENCES `products` (`id`),
  FOREIGN KEY (`oven_batch_id`) REFERENCES `oven_batches` (`id`),
  FOREIGN KEY (`event_id`) REFERENCES `events` (`id`),
  FOREIGN KEY (`shipment_id`) REFERENCES `shipments` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- 7. Pasos de trazabilidad (timeline completo de un lote)
CREATE TABLE IF NOT EXISTS `trace_steps` (
  `id` int NOT NULL AUTO_INCREMENT,
  `trace_lot_id` int NOT NULL,
  `step_order` int NOT NULL,
  `step_name` varchar(100) NOT NULL,
  `step_date` date DEFAULT NULL,
  `responsible` varchar(200) DEFAULT NULL,
  `location` varchar(300) DEFAULT NULL,
  `status` enum('COMPLETADO','EN_PROCESO','PENDIENTE') DEFAULT 'PENDIENTE',
  `observation` text,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`trace_lot_id`) REFERENCES `trace_lots` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;


-- ============================================================
-- DATOS DE EJEMPLO
-- ============================================================

-- Referencias a usuarios existentes
SET @admin_id = (SELECT id FROM users WHERE email = 'ana.admin@pastry.com' LIMIT 1);
SET @sup_id   = (SELECT id FROM users WHERE email = 'luis.supervisor@pastry.com' LIMIT 1);
SET @pan1_id  = (SELECT id FROM users WHERE email = 'pedro.panadero@pastry.com' LIMIT 1);

-- Referencias a sucursales existentes
SET @branch_central = (SELECT id FROM branches WHERE name LIKE '%Central%' LIMIT 1);
SET @branch_norte   = (SELECT id FROM branches WHERE name LIKE '%Flora 8%' OR name LIKE '%8%' LIMIT 1);

-- Productos especiales para eventos (si no existen)
INSERT IGNORE INTO products (name, description, price, category) VALUES
('Pastel de Boda (2 pisos)',    'Pastel elegante de boda con fondant y decoración floral', 350.00, 'Pasteles Especiales'),
('Cupcakes Decorados',          'Cupcakes con buttercream y decoraciones temáticas',       3.50,   'Cupcakes'),
('Torta Floral Personalizada',  'Torta con flores de azúcar hechas a mano',               180.00, 'Pasteles Especiales'),
('Galletas Decoradas',          'Galletas de mantequilla decoradas con royal icing',       2.00,   'Galletas'),
('Cheesecake de Frutilla',      'Cheesecake con base de galleta y frutillas frescas',      45.00,  'Tortas'),
('Macarons Surtidos',           'Macarons franceses en sabores variados',                  4.00,   'Macarons');

SET @p_boda      = (SELECT id FROM products WHERE name = 'Pastel de Boda (2 pisos)' LIMIT 1);
SET @p_cupcakes  = (SELECT id FROM products WHERE name = 'Cupcakes Decorados' LIMIT 1);
SET @p_floral    = (SELECT id FROM products WHERE name = 'Torta Floral Personalizada' LIMIT 1);
SET @p_galletas  = (SELECT id FROM products WHERE name = 'Galletas Decoradas' LIMIT 1);
SET @p_cheese    = (SELECT id FROM products WHERE name = 'Cheesecake de Frutilla' LIMIT 1);
SET @p_macarons  = (SELECT id FROM products WHERE name = 'Macarons Surtidos' LIMIT 1);

-- Clientes para eventos
INSERT IGNORE INTO customers (name, phone, email, ci) VALUES
('Sr. García & Sra. López', '555-1234', 'garcia.lopez@correo.com', '9876543'),
('Familia Rodríguez',       '555-5678', 'fam.rodriguez@correo.com', '8765432'),
('Banco Continental',       '555-9000', 'eventos@bancocontinental.com', '1234567890'),
('Sra. Milagros Huanca',    '555-3456', 'milagros.huanca@correo.com', '7654321'),
('Textiles Andinos SAC',    '555-7890', 'eventos@textilesandinos.com', '9988776655');

SET @c_garcia    = (SELECT id FROM customers WHERE name = 'Sr. García & Sra. López' LIMIT 1);
SET @c_rodriguez = (SELECT id FROM customers WHERE name = 'Familia Rodríguez' LIMIT 1);
SET @c_banco     = (SELECT id FROM customers WHERE name = 'Banco Continental' LIMIT 1);
SET @c_milagros  = (SELECT id FROM customers WHERE name = 'Sra. Milagros Huanca' LIMIT 1);
SET @c_textiles  = (SELECT id FROM customers WHERE name = 'Textiles Andinos SAC' LIMIT 1);


-- ============================================================
-- TRANSPORTISTAS
-- ============================================================
INSERT INTO carriers (name, phone, vehicle_type) VALUES
('Transporte Rápido Express', '555-1100', 'Furgoneta refrigerada'),
('Juan Pérez',                '555-2200', 'Camioneta'),
('Logística Valle',           '555-3300', 'Furgón con control de temperatura');

SET @carr_rapido = (SELECT id FROM carriers WHERE name = 'Transporte Rápido Express' LIMIT 1);
SET @carr_juan   = (SELECT id FROM carriers WHERE name = 'Juan Pérez' LIMIT 1);
SET @carr_valle  = (SELECT id FROM carriers WHERE name = 'Logística Valle' LIMIT 1);


-- ============================================================
-- TRASLADOS (TRANSPORTE)
-- ============================================================
INSERT INTO shipments (code, origin_branch_id, destination, destination_branch_id, carrier_id, scheduled_date, delivered_date, product_id, quantity, status, notes, registered_by) VALUES
('TR-2025-034', @branch_central, 'Boda Salón Imperial',   NULL,            @carr_rapido, '2025-06-12 10:00:00', NULL,                        @p_boda,     1,   'EN_CAMINO',  'Entrega para evento de boda EV-2025-010',           @sup_id),
('TR-2025-033', @branch_central, 'Sucursal Norte',         @branch_norte,   @carr_juan,   '2025-06-12 08:30:00', '2025-06-12 09:15:00',       @p_cupcakes, 60,  'ENTREGADO',  'Reposición de stock cupcakes',                      @sup_id),
('TR-2025-032', @branch_central, 'Sucursal Sur',           NULL,            @carr_valle,  '2025-06-12 09:00:00', NULL,                        @p_floral,   4,   'RETRASADO',  'Retraso por tráfico. Incluye Torta Floral + Galletas', @sup_id),
('TR-2025-031', @branch_norte,   'Evento Corporativo',     NULL,            @carr_rapido, '2025-06-11 14:00:00', '2025-06-11 15:30:00',       @p_galletas, 120, 'ENTREGADO',  'Galletas para evento corporativo Banco Continental', @sup_id),
('TR-2025-030', @branch_central, 'Sucursal Centro',        NULL,            @carr_juan,   '2025-06-13 07:30:00', NULL,                        @p_cheese,   5,   'PROGRAMADO', 'Programado para mañana temprano',                   @sup_id);

-- Timeline de traslados
-- TR-2025-034 (en camino, paso 3 de 5)
SET @sh_034 = (SELECT id FROM shipments WHERE code = 'TR-2025-034');
INSERT INTO shipment_timeline (shipment_id, step, completed_at, completed_by, notes) VALUES
(@sh_034, 'REGISTRADO', '2025-06-11 16:00:00', @sup_id,  'Traslado registrado para boda'),
(@sh_034, 'ASIGNADO',   '2025-06-11 17:00:00', @sup_id,  'Asignado a Transporte Rápido Express'),
(@sh_034, 'EN_CAMINO',  '2025-06-12 09:45:00', @pan1_id, 'Salida del Horno Central'),
(@sh_034, 'RECIBIDO',   NULL, NULL, NULL),
(@sh_034, 'CONFIRMADO', NULL, NULL, NULL);

-- TR-2025-033 (entregado completo)
SET @sh_033 = (SELECT id FROM shipments WHERE code = 'TR-2025-033');
INSERT INTO shipment_timeline (shipment_id, step, completed_at, completed_by, notes) VALUES
(@sh_033, 'REGISTRADO', '2025-06-11 14:00:00', @sup_id,   'Registro del traslado'),
(@sh_033, 'ASIGNADO',   '2025-06-11 15:00:00', @sup_id,   'Asignado a Juan Pérez'),
(@sh_033, 'EN_CAMINO',  '2025-06-12 08:30:00', @pan1_id,  'Salida puntual'),
(@sh_033, 'RECIBIDO',   '2025-06-12 09:10:00', @admin_id, 'Recibido en Sucursal Norte'),
(@sh_033, 'CONFIRMADO', '2025-06-12 09:15:00', @admin_id, 'Stock verificado: 60 cupcakes OK');

-- TR-2025-032 (retrasado, en paso 3)
SET @sh_032 = (SELECT id FROM shipments WHERE code = 'TR-2025-032');
INSERT INTO shipment_timeline (shipment_id, step, completed_at, completed_by, notes) VALUES
(@sh_032, 'REGISTRADO', '2025-06-11 10:00:00', @sup_id,  NULL),
(@sh_032, 'ASIGNADO',   '2025-06-11 11:00:00', @sup_id,  'Logística Valle asignado'),
(@sh_032, 'EN_CAMINO',  '2025-06-12 09:00:00', @pan1_id, 'Salida con retraso — tráfico'),
(@sh_032, 'RECIBIDO',   NULL, NULL, NULL),
(@sh_032, 'CONFIRMADO', NULL, NULL, NULL);

-- TR-2025-030 (programado, solo registrado)
SET @sh_030 = (SELECT id FROM shipments WHERE code = 'TR-2025-030');
INSERT INTO shipment_timeline (shipment_id, step, completed_at, completed_by, notes) VALUES
(@sh_030, 'REGISTRADO', '2025-06-12 16:00:00', @sup_id, 'Programado para 13/06'),
(@sh_030, 'ASIGNADO',   NULL, NULL, NULL),
(@sh_030, 'EN_CAMINO',  NULL, NULL, NULL),
(@sh_030, 'RECIBIDO',   NULL, NULL, NULL),
(@sh_030, 'CONFIRMADO', NULL, NULL, NULL);


-- ============================================================
-- EVENTOS Y PEDIDOS ESPECIALES
-- ============================================================
INSERT INTO events (code, name, customer_id, event_date, location, main_product_id, production_status, transport_status, responsible_id, delivery_route, assembler, observations, confirmation_status) VALUES
('EV-2025-010', 'Boda Salón Imperial',            @c_garcia,    '2025-06-14', 'Salón Imperial — Av. Las Flores 320',        @p_boda,     'DESPACHADO',     'EN_CAMINO',  @sup_id,  'Horno Central → Av. Javier Prado → Av. Las Flores 320 — Est. 45 min', 'Roberto Quispe', 'Monograma G&L en el pastel principal. Flores de azúcar en tonos rosados.', 'Pendiente de firma digital del cliente'),
('EV-2025-009', 'Cumpleaños Infantil',             @c_rodriguez, '2025-06-15', 'Jr. Los Pinos 145 — Miraflores',             @p_floral,   'TERMINADO',      'PROGRAMADO', @pan1_id, 'Horno Central → Jr. Los Pinos 145 — Est. 30 min', 'Carlos Ramos', 'Tema: Unicornios. Cupcakes con toppers.', 'Confirmado por teléfono'),
('EV-2025-008', 'Evento Corporativo Finanzas',     @c_banco,     '2025-06-18', 'Torre Corporativa Piso 14',                  @p_galletas, 'EN_PRODUCCION',  'PENDIENTE',  @sup_id,  'Horno Central → Av. Financiera 500 — Est. 25 min', NULL, 'Galletas con logo corporativo + Macarons surtidos (250u)', 'Pendiente aprobación gerencia'),
('EV-2025-007', 'Pedido Especial Torta Floral',    @c_milagros,  '2025-06-13', 'Domicilio — Calle Sol 89',                   @p_floral,   'DESPACHADO',     'EN_CAMINO',  @pan1_id, 'Horno Central → Calle Sol 89 — Est. 20 min', 'Pedro Salinas', 'Torta Floral Personalizada con diseño de rosas.', 'Pendiente de firma'),
('EV-2025-006', 'Aniversario Empresa Textil',      @c_textiles,  '2025-06-20', 'Local Comercial — Av. Industria 560',        @p_boda,     'SOLICITADO',     'PENDIENTE',  @sup_id,  NULL, NULL, 'Pastel + Cupcakes (120u) para 200 personas', 'Pendiente presupuesto');

-- Productos por evento
SET @ev_010 = (SELECT id FROM events WHERE code = 'EV-2025-010');
SET @ev_009 = (SELECT id FROM events WHERE code = 'EV-2025-009');
SET @ev_008 = (SELECT id FROM events WHERE code = 'EV-2025-008');
SET @ev_007 = (SELECT id FROM events WHERE code = 'EV-2025-007');
SET @ev_006 = (SELECT id FROM events WHERE code = 'EV-2025-006');

INSERT INTO event_products (event_id, product_id, quantity, supply_details) VALUES
(@ev_010, @p_boda,     1,   'Harina 4kg, Mantequilla 2kg, Fondant 2kg'),
(@ev_010, @p_cupcakes, 50,  'Harina 2kg, Azúcar 1.5kg'),
(@ev_009, @p_floral,   1,   'Harina 3kg, Mantequilla 1.5kg, Colorantes 0.5L'),
(@ev_009, @p_cupcakes, 30,  'Harina 1.5kg, Azúcar 1kg'),
(@ev_008, @p_galletas, 250, 'Harina 5kg, Mantequilla 3kg, Royal Icing 2kg'),
(@ev_008, @p_macarons, 250, 'Harina de almendras 3kg, Azúcar 2kg, Colorantes 0.3L'),
(@ev_007, @p_floral,   1,   'Harina 3kg, Mantequilla 1.5kg, Fondant 1kg'),
(@ev_006, @p_boda,     1,   'Por definir'),
(@ev_006, @p_cupcakes, 120, 'Por definir');


-- ============================================================
-- LOTES DE TRAZABILIDAD
-- ============================================================
INSERT INTO trace_lots (code, product_id, quantity, oven_batch_id, event_id, shipment_id, overall_status) VALUES
('L-2025-035', @p_floral,   3, 1, @ev_010, @sh_034, 'EN_TRANSITO'),
('L-2025-034', @p_cupcakes, 60, 2, NULL,    @sh_033, 'ENTREGADO'),
('L-2025-033', @p_galletas, 120, NULL, @ev_008, NULL, 'EN_PROCESO');

SET @lot_035 = (SELECT id FROM trace_lots WHERE code = 'L-2025-035');
SET @lot_034 = (SELECT id FROM trace_lots WHERE code = 'L-2025-034');
SET @lot_033 = (SELECT id FROM trace_lots WHERE code = 'L-2025-033');

-- Trazabilidad completa del Lote L-2025-035 (Torta Floral → Boda)
INSERT INTO trace_steps (trace_lot_id, step_order, step_name, step_date, responsible, location, status, observation) VALUES
(@lot_035, 1, 'Compra de Insumos',      '2025-06-01', 'María Condori',             'Molino San Pedro',                       'COMPLETADO', 'OC-2025-041 confirmada — 100 kg harina'),
(@lot_035, 2, 'Recepción de Insumos',    '2025-06-03', 'Carlos Ramos',              'Horno Central — Almacén A',              'COMPLETADO', '98 kg recibidos. 2 kg rechazados por humedad'),
(@lot_035, 3, 'Ingreso a Inventario',    '2025-06-03', 'Carlos Ramos',              'Horno Central — Almacén A',              'COMPLETADO', 'Lote L-2025-034 registrado en sistema'),
(@lot_035, 4, 'Producción',              '2025-06-10', 'Ana Torres',                'Horno Central — Área Producción',        'COMPLETADO', 'OP-2025-022: 3 unidades Torta Floral elaboradas'),
(@lot_035, 5, 'Lote Terminado',          '2025-06-11', 'Roberto Quispe',            'Horno Central — Área Enfriamiento',      'COMPLETADO', 'Lote L-2025-035 registrado. 3/3 unidades OK'),
(@lot_035, 6, 'Despacho',                '2025-06-12', 'Pedro Salinas',             'Horno Central — Área Despacho',          'COMPLETADO', 'Traslado TR-2025-034 generado hacia Salón Imperial'),
(@lot_035, 7, 'Transporte',              '2025-06-12', 'Transporte Rápido Express', 'En ruta — Av. Las Flores',               'EN_PROCESO', 'ETA 10:30. Temperatura controlada verificada'),
(@lot_035, 8, 'Recepción en Evento',     NULL,         NULL,                         'Salón Imperial — Av. Las Flores 320',    'PENDIENTE',  'Pendiente firma de recepción del cliente'),
(@lot_035, 9, 'Confirmación Final',      NULL,         NULL,                         NULL,                                      'PENDIENTE',  'Pendiente confirmación del coordinador del evento');

-- Trazabilidad del Lote L-2025-034 (Cupcakes → Sucursal Norte, completo)
INSERT INTO trace_steps (trace_lot_id, step_order, step_name, step_date, responsible, location, status, observation) VALUES
(@lot_034, 1, 'Compra de Insumos',      '2025-06-01', 'María Condori',  'Molino San Pedro',                  'COMPLETADO', 'Harina y azúcar recibidos'),
(@lot_034, 2, 'Recepción de Insumos',    '2025-06-02', 'Carlos Ramos',   'Horno Central — Almacén A',         'COMPLETADO', '100% conforme'),
(@lot_034, 3, 'Ingreso a Inventario',    '2025-06-02', 'Carlos Ramos',   'Horno Central — Almacén A',         'COMPLETADO', 'Registrado en sistema'),
(@lot_034, 4, 'Producción',              '2025-06-10', 'Ana Torres',     'Horno Central — Área Producción',   'COMPLETADO', '60 cupcakes decorados elaborados'),
(@lot_034, 5, 'Lote Terminado',          '2025-06-11', 'Roberto Quispe', 'Horno Central — Área Enfriamiento', 'COMPLETADO', '60/60 unidades OK'),
(@lot_034, 6, 'Despacho',                '2025-06-12', 'Pedro Salinas',  'Horno Central — Área Despacho',     'COMPLETADO', 'TR-2025-033 generado'),
(@lot_034, 7, 'Transporte',              '2025-06-12', 'Juan Pérez',     'En ruta',                           'COMPLETADO', 'Entrega en 40 min'),
(@lot_034, 8, 'Recepción en Sucursal',   '2025-06-12', 'Luis Supervisor','Sucursal Norte',                    'COMPLETADO', '60 unidades recibidas y verificadas'),
(@lot_034, 9, 'Confirmación Final',      '2025-06-12', 'Luis Supervisor','Sucursal Norte',                    'COMPLETADO', 'Stock actualizado en sistema');

-- Trazabilidad del Lote L-2025-033 (Galletas → en producción)
INSERT INTO trace_steps (trace_lot_id, step_order, step_name, step_date, responsible, location, status, observation) VALUES
(@lot_033, 1, 'Compra de Insumos',      '2025-06-05', 'María Condori',  'Molino San Pedro',                  'COMPLETADO', 'Harina, mantequilla, royal icing'),
(@lot_033, 2, 'Recepción de Insumos',    '2025-06-07', 'Carlos Ramos',   'Horno Central — Almacén A',         'COMPLETADO', 'Todo conforme'),
(@lot_033, 3, 'Ingreso a Inventario',    '2025-06-07', 'Carlos Ramos',   'Horno Central — Almacén A',         'COMPLETADO', 'Registrado'),
(@lot_033, 4, 'Producción',              '2025-06-16', 'Ana Torres',     'Horno Central — Área Producción',   'EN_PROCESO', 'OP-2025-028: 120/250 galletas con logo listas'),
(@lot_033, 5, 'Lote Terminado',          NULL,         NULL,              NULL,                                 'PENDIENTE',  NULL),
(@lot_033, 6, 'Despacho',                NULL,         NULL,              NULL,                                 'PENDIENTE',  NULL),
(@lot_033, 7, 'Transporte',              NULL,         NULL,              NULL,                                 'PENDIENTE',  NULL),
(@lot_033, 8, 'Recepción en Evento',     NULL,         NULL,              'Torre Corporativa Piso 14',          'PENDIENTE',  NULL),
(@lot_033, 9, 'Confirmación Final',      NULL,         NULL,              NULL,                                 'PENDIENTE',  NULL);
