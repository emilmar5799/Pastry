USE Pastry;

-- ============================================================
-- INSUMOS ADICIONALES
-- ============================================================
INSERT IGNORE INTO supplies (name, available_amount, unit, expiration_date) VALUES
('Harina', 500.00, 'kg', DATE_ADD(CURDATE(), INTERVAL 90 DAY)),
('Azúcar', 300.00, 'kg', DATE_ADD(CURDATE(), INTERVAL 120 DAY)),
('Mantequilla', 150.00, 'kg', DATE_ADD(CURDATE(), INTERVAL 30 DAY)),
('Huevos', 1000.00, 'unidad', DATE_ADD(CURDATE(), INTERVAL 15 DAY)),
('Leche', 200.00, 'litro', DATE_ADD(CURDATE(), INTERVAL 10 DAY)),
('Chocolate', 80.00, 'kg', DATE_ADD(CURDATE(), INTERVAL 60 DAY)),
('Crema', 100.00, 'litro', DATE_ADD(CURDATE(), INTERVAL 7 DAY)),
('Vainilla', 20.00, 'litro', DATE_ADD(CURDATE(), INTERVAL 180 DAY)),
('Polvo de Hornear', 30.00, 'kg', DATE_ADD(CURDATE(), INTERVAL 150 DAY)),
('Colorantes', 15.00, 'litro', DATE_ADD(CURDATE(), INTERVAL 200 DAY));

-- Productos adicionales
INSERT IGNORE INTO products (name, description, price, category) VALUES
('Torta de Vainilla', 'Torta clásica de vainilla con crema', 12.00, 'Tortas'),
('Torta Red Velvet', 'Torta red velvet con queso crema', 18.00, 'Tortas'),
('Torta 3 Leches', 'Torta húmeda de tres leches', 14.00, 'Tortas'),
('Torta Selva Negra', 'Con cerezas y chocolate', 20.00, 'Tortas'),
('Torta de Zanahoria', 'Con glaseado de queso crema', 16.00, 'Tortas'),
('Torta de Coco', 'Torta esponjosa de coco', 15.00, 'Tortas');

-- Segunda sucursal
INSERT IGNORE INTO branches (name, address) VALUES ('Sucursal Flora 8', 'Calle Oruro N°8');

-- ============================================================
-- DATOS PRODUCCIÓN - LOTES DE HORNO
-- ============================================================
SET @pan1 = (SELECT id FROM users WHERE email = 'pedro.panadero@pastry.com');
SET @pan2 = (SELECT id FROM users WHERE email = 'juan.panadero@pastry.com');
SET @sup = (SELECT id FROM users WHERE email = 'luis.supervisor@pastry.com');
SET @admin_id = (SELECT id FROM users WHERE email = 'ana.admin@pastry.com');
SET @conta = (SELECT id FROM users WHERE email = 'marta.contador@pastry.com');

SET @p_choco = (SELECT id FROM products WHERE name = 'Torta de Chocolate' LIMIT 1);
SET @p_vaini = (SELECT id FROM products WHERE name = 'Torta de Vainilla' LIMIT 1);
SET @p_redv = (SELECT id FROM products WHERE name = 'Torta Red Velvet' LIMIT 1);
SET @p_3lech = (SELECT id FROM products WHERE name = 'Torta 3 Leches' LIMIT 1);
SET @p_selva = (SELECT id FROM products WHERE name = 'Torta Selva Negra' LIMIT 1);
SET @p_zanah = (SELECT id FROM products WHERE name = 'Torta de Zanahoria' LIMIT 1);
SET @p_coco = (SELECT id FROM products WHERE name = 'Torta de Coco' LIMIT 1);

INSERT INTO oven_batches (product_id, quantity, batch_date, employee_id, status, notes) VALUES
(@p_choco, 15, DATE_SUB(CURDATE(), INTERVAL 1 DAY), @pan1, 'COMPLETED', 'Lote matutino'),
(@p_vaini, 12, DATE_SUB(CURDATE(), INTERVAL 1 DAY), @pan2, 'COMPLETED', 'Lote matutino'),
(@p_redv, 8, DATE_SUB(CURDATE(), INTERVAL 1 DAY), @pan1, 'COMPLETED', 'Lote vespertino'),
(@p_3lech, 10, DATE_SUB(CURDATE(), INTERVAL 2 DAY), @pan2, 'COMPLETED', 'Lote matutino'),
(@p_selva, 6, DATE_SUB(CURDATE(), INTERVAL 2 DAY), @pan1, 'COMPLETED', 'Lote especial'),
(@p_choco, 20, DATE_SUB(CURDATE(), INTERVAL 3 DAY), @pan1, 'COMPLETED', 'Producción alta'),
(@p_vaini, 18, DATE_SUB(CURDATE(), INTERVAL 3 DAY), @pan2, 'COMPLETED', 'Producción alta'),
(@p_zanah, 10, DATE_SUB(CURDATE(), INTERVAL 4 DAY), @pan1, 'COMPLETED', 'Pedido especial'),
(@p_coco, 8, DATE_SUB(CURDATE(), INTERVAL 5 DAY), @pan2, 'COMPLETED', 'Lote matutino'),
(@p_choco, 12, CURDATE(), @pan1, 'IN_PROGRESS', 'En proceso'),
(@p_redv, 10, CURDATE(), @pan2, 'PENDING', 'Programado tarde'),
-- Mes anterior
(@p_choco, 25, DATE_SUB(CURDATE(), INTERVAL 35 DAY), @pan1, 'COMPLETED', NULL),
(@p_vaini, 20, DATE_SUB(CURDATE(), INTERVAL 35 DAY), @pan2, 'COMPLETED', NULL),
(@p_3lech, 15, DATE_SUB(CURDATE(), INTERVAL 34 DAY), @pan1, 'COMPLETED', NULL),
(@p_selva, 10, DATE_SUB(CURDATE(), INTERVAL 33 DAY), @pan2, 'COMPLETED', NULL),
(@p_redv, 12, DATE_SUB(CURDATE(), INTERVAL 32 DAY), @pan1, 'COMPLETED', NULL),
(@p_zanah, 8, DATE_SUB(CURDATE(), INTERVAL 31 DAY), @pan2, 'COMPLETED', NULL),
(@p_coco, 14, DATE_SUB(CURDATE(), INTERVAL 30 DAY), @pan1, 'COMPLETED', NULL),
-- 2 meses atrás
(@p_choco, 30, DATE_SUB(CURDATE(), INTERVAL 65 DAY), @pan1, 'COMPLETED', NULL),
(@p_vaini, 22, DATE_SUB(CURDATE(), INTERVAL 64 DAY), @pan2, 'COMPLETED', NULL),
(@p_3lech, 18, DATE_SUB(CURDATE(), INTERVAL 63 DAY), @pan1, 'COMPLETED', NULL);

-- Insumos usados por lotes
SET @s_harina = (SELECT id FROM supplies WHERE name = 'Harina' LIMIT 1);
SET @s_azucar = (SELECT id FROM supplies WHERE name = 'Azúcar' LIMIT 1);
SET @s_mante = (SELECT id FROM supplies WHERE name = 'Mantequilla' LIMIT 1);
SET @s_huevos = (SELECT id FROM supplies WHERE name = 'Huevos' LIMIT 1);
SET @s_leche = (SELECT id FROM supplies WHERE name = 'Leche' LIMIT 1);
SET @s_choco = (SELECT id FROM supplies WHERE name = 'Chocolate' LIMIT 1);

INSERT INTO production_supplies (oven_batch_id, supply_id, quantity_used) VALUES
(1, @s_harina, 7.5), (1, @s_azucar, 4.5), (1, @s_huevos, 45), (1, @s_mante, 3.0), (1, @s_choco, 5.0),
(2, @s_harina, 6.0), (2, @s_azucar, 3.6), (2, @s_huevos, 36), (2, @s_mante, 2.4),
(3, @s_harina, 4.0), (3, @s_azucar, 2.4), (3, @s_huevos, 24), (3, @s_mante, 1.6),
(4, @s_harina, 5.0), (4, @s_azucar, 3.0), (4, @s_huevos, 30), (4, @s_leche, 10.0),
(5, @s_harina, 3.0), (5, @s_choco, 4.0), (5, @s_huevos, 18),
(6, @s_harina, 10.0), (6, @s_azucar, 6.0), (6, @s_huevos, 60), (6, @s_choco, 8.0);

-- ============================================================
-- DISTRIBUCIONES
-- ============================================================
SET @branch1 = (SELECT id FROM branches WHERE name LIKE '%Central%' LIMIT 1);
SET @branch2 = (SELECT id FROM branches WHERE name LIKE '%Flora 8%' OR name LIKE '%8%' LIMIT 1);

INSERT INTO distribution_orders (branch_id, distributed_by, distribution_date, status, notes) VALUES
(@branch1, @sup, DATE_SUB(CURDATE(), INTERVAL 1 DAY), 'DELIVERED', 'Envío matutino sucursal central'),
(@branch2, @sup, DATE_SUB(CURDATE(), INTERVAL 1 DAY), 'DELIVERED', 'Envío matutino Flora 8'),
(@branch1, @sup, DATE_SUB(CURDATE(), INTERVAL 2 DAY), 'DELIVERED', NULL),
(@branch2, @sup, DATE_SUB(CURDATE(), INTERVAL 2 DAY), 'DELIVERED', NULL),
(@branch1, @sup, DATE_SUB(CURDATE(), INTERVAL 3 DAY), 'DELIVERED', NULL),
(@branch2, @sup, DATE_SUB(CURDATE(), INTERVAL 3 DAY), 'DELIVERED', NULL),
(@branch1, @sup, CURDATE(), 'PENDING', 'Programado para hoy'),
(@branch2, @sup, CURDATE(), 'IN_TRANSIT', 'En camino');

INSERT INTO distribution_order_items (distribution_order_id, product_id, quantity) VALUES
(1, @p_choco, 8), (1, @p_vaini, 6), (1, @p_redv, 4),
(2, @p_choco, 7), (2, @p_vaini, 6), (2, @p_redv, 4),
(3, @p_3lech, 5), (3, @p_selva, 3),
(4, @p_3lech, 5), (4, @p_selva, 3),
(5, @p_choco, 10), (5, @p_vaini, 9),
(6, @p_choco, 10), (6, @p_vaini, 9),
(7, @p_choco, 6), (7, @p_redv, 5),
(8, @p_choco, 6), (8, @p_redv, 5);

-- Inventario por sucursal
INSERT INTO branch_inventory (branch_id, product_id, quantity) VALUES
(@branch1, @p_choco, 12), (@branch1, @p_vaini, 8), (@branch1, @p_redv, 5),
(@branch1, @p_3lech, 4), (@branch1, @p_selva, 3), (@branch1, @p_zanah, 6),
(@branch1, @p_coco, 4),
(@branch2, @p_choco, 10), (@branch2, @p_vaini, 7), (@branch2, @p_redv, 4),
(@branch2, @p_3lech, 3), (@branch2, @p_selva, 2), (@branch2, @p_zanah, 5),
(@branch2, @p_coco, 3);

-- ============================================================
-- COMPRAS DE INSUMOS (FINANZAS)
-- ============================================================
INSERT INTO supply_purchases (supplier_name, purchase_date, total_amount, payment_method, notes, registered_by) VALUES
('Distribuidora El Molino', DATE_SUB(CURDATE(), INTERVAL 5 DAY), 1250.00, 'CASH', 'Compra semanal harina y azúcar', @conta),
('Granja Don Pedro', DATE_SUB(CURDATE(), INTERVAL 5 DAY), 800.00, 'TRANSFER', 'Huevos y leche', @conta),
('Importadora Cacao Fino', DATE_SUB(CURDATE(), INTERVAL 10 DAY), 950.00, 'CASH', 'Chocolate y vainilla', @conta),
('Distribuidora El Molino', DATE_SUB(CURDATE(), INTERVAL 15 DAY), 1100.00, 'CASH', 'Reposición de harina', @conta),
('Lácteos Santa Cruz', DATE_SUB(CURDATE(), INTERVAL 15 DAY), 650.00, 'TRANSFER', 'Mantequilla y crema', @conta),
('Distribuidora El Molino', DATE_SUB(CURDATE(), INTERVAL 35 DAY), 1300.00, 'CASH', 'Compra mensual', @conta),
('Granja Don Pedro', DATE_SUB(CURDATE(), INTERVAL 35 DAY), 900.00, 'TRANSFER', 'Compra mensual', @conta),
('Importadora Cacao Fino', DATE_SUB(CURDATE(), INTERVAL 40 DAY), 850.00, 'CASH', 'Chocolate para temporada', @conta),
('Distribuidora El Molino', DATE_SUB(CURDATE(), INTERVAL 65 DAY), 1400.00, 'CASH', NULL, @conta),
('Granja Don Pedro', DATE_SUB(CURDATE(), INTERVAL 65 DAY), 750.00, 'TRANSFER', NULL, @conta);

INSERT INTO supply_purchase_items (purchase_id, supply_id, quantity, unit_price, subtotal) VALUES
(1, @s_harina, 100, 8.00, 800.00), (1, @s_azucar, 75, 6.00, 450.00),
(2, @s_huevos, 500, 1.00, 500.00), (2, @s_leche, 60, 5.00, 300.00),
(3, @s_choco, 30, 25.00, 750.00), (3, (SELECT id FROM supplies WHERE name='Vainilla' LIMIT 1), 5, 40.00, 200.00),
(4, @s_harina, 120, 7.50, 900.00), (4, (SELECT id FROM supplies WHERE name='Polvo de Hornear' LIMIT 1), 10, 20.00, 200.00),
(5, @s_mante, 50, 9.00, 450.00), (5, (SELECT id FROM supplies WHERE name='Crema' LIMIT 1), 40, 5.00, 200.00),
(6, @s_harina, 130, 7.50, 975.00), (6, @s_azucar, 50, 6.50, 325.00),
(7, @s_huevos, 600, 1.00, 600.00), (7, @s_leche, 60, 5.00, 300.00),
(8, @s_choco, 25, 26.00, 650.00), (8, (SELECT id FROM supplies WHERE name='Vainilla' LIMIT 1), 5, 40.00, 200.00),
(9, @s_harina, 150, 7.00, 1050.00), (9, @s_azucar, 50, 7.00, 350.00),
(10, @s_huevos, 500, 1.00, 500.00), (10, @s_leche, 50, 5.00, 250.00);

-- ============================================================
-- PRESUPUESTOS MENSUALES
-- ============================================================
INSERT INTO monthly_budgets (year, month, category, budgeted_amount, actual_amount) VALUES
(YEAR(CURDATE()), MONTH(CURDATE()), 'SALARIOS', 19500.00, 19500.00),
(YEAR(CURDATE()), MONTH(CURDATE()), 'INSUMOS', 5000.00, 3000.00),
(YEAR(CURDATE()), MONTH(CURDATE()), 'SERVICIOS', 1500.00, 1200.00),
(YEAR(CURDATE()), MONTH(CURDATE()), 'MANTENIMIENTO', 800.00, 500.00),
(YEAR(CURDATE()), MONTH(CURDATE()), 'OTROS', 500.00, 200.00),
(YEAR(DATE_SUB(CURDATE(), INTERVAL 1 MONTH)), MONTH(DATE_SUB(CURDATE(), INTERVAL 1 MONTH)), 'SALARIOS', 19500.00, 19500.00),
(YEAR(DATE_SUB(CURDATE(), INTERVAL 1 MONTH)), MONTH(DATE_SUB(CURDATE(), INTERVAL 1 MONTH)), 'INSUMOS', 5000.00, 4750.00),
(YEAR(DATE_SUB(CURDATE(), INTERVAL 1 MONTH)), MONTH(DATE_SUB(CURDATE(), INTERVAL 1 MONTH)), 'SERVICIOS', 1500.00, 1400.00),
(YEAR(DATE_SUB(CURDATE(), INTERVAL 2 MONTH)), MONTH(DATE_SUB(CURDATE(), INTERVAL 2 MONTH)), 'SALARIOS', 19500.00, 19500.00),
(YEAR(DATE_SUB(CURDATE(), INTERVAL 2 MONTH)), MONTH(DATE_SUB(CURDATE(), INTERVAL 2 MONTH)), 'INSUMOS', 5000.00, 4150.00);

-- ============================================================
-- TRANSACCIONES FINANCIERAS
-- ============================================================
INSERT INTO financial_transactions (type, category, description, amount, transaction_date, reference_type, registered_by) VALUES
('INCOME', 'VENTAS', 'Ventas del día sucursal central', 850.00, DATE_SUB(CURDATE(), INTERVAL 1 DAY), 'SALE', @admin_id),
('INCOME', 'VENTAS', 'Ventas del día Flora 8', 620.00, DATE_SUB(CURDATE(), INTERVAL 1 DAY), 'SALE', @admin_id),
('INCOME', 'PEDIDOS', 'Anticipo pedido #101', 200.00, DATE_SUB(CURDATE(), INTERVAL 1 DAY), 'ORDER', @admin_id),
('EXPENSE', 'INSUMOS', 'Compra harina y azúcar', 1250.00, DATE_SUB(CURDATE(), INTERVAL 5 DAY), 'PURCHASE', @conta),
('EXPENSE', 'INSUMOS', 'Compra huevos y leche', 800.00, DATE_SUB(CURDATE(), INTERVAL 5 DAY), 'PURCHASE', @conta),
('EXPENSE', 'SALARIOS', 'Nómina mayo 2026', 19500.00, DATE_SUB(CURDATE(), INTERVAL 3 DAY), 'PAYROLL', @admin_id),
('EXPENSE', 'SERVICIOS', 'Electricidad mayo', 450.00, DATE_SUB(CURDATE(), INTERVAL 7 DAY), 'SERVICE', @conta),
('EXPENSE', 'SERVICIOS', 'Agua mayo', 180.00, DATE_SUB(CURDATE(), INTERVAL 7 DAY), 'SERVICE', @conta),
('EXPENSE', 'SERVICIOS', 'Gas mayo', 320.00, DATE_SUB(CURDATE(), INTERVAL 7 DAY), 'SERVICE', @conta),
('EXPENSE', 'SERVICIOS', 'Internet mayo', 250.00, DATE_SUB(CURDATE(), INTERVAL 7 DAY), 'SERVICE', @conta),
('INCOME', 'VENTAS', 'Ventas sucursal central', 920.00, DATE_SUB(CURDATE(), INTERVAL 2 DAY), 'SALE', @admin_id),
('INCOME', 'VENTAS', 'Ventas Flora 8', 710.00, DATE_SUB(CURDATE(), INTERVAL 2 DAY), 'SALE', @admin_id),
('INCOME', 'VENTAS', 'Ventas sucursal central', 780.00, DATE_SUB(CURDATE(), INTERVAL 3 DAY), 'SALE', @admin_id),
('INCOME', 'VENTAS', 'Ventas Flora 8', 560.00, DATE_SUB(CURDATE(), INTERVAL 3 DAY), 'SALE', @admin_id),
('EXPENSE', 'INSUMOS', 'Compra chocolate', 950.00, DATE_SUB(CURDATE(), INTERVAL 10 DAY), 'PURCHASE', @conta),
('EXPENSE', 'MANTENIMIENTO', 'Reparación horno', 350.00, DATE_SUB(CURDATE(), INTERVAL 12 DAY), 'MAINTENANCE', @conta),
('EXPENSE', 'INSUMOS', 'Reposición harina', 1100.00, DATE_SUB(CURDATE(), INTERVAL 15 DAY), 'PURCHASE', @conta),
('EXPENSE', 'INSUMOS', 'Mantequilla y crema', 650.00, DATE_SUB(CURDATE(), INTERVAL 15 DAY), 'PURCHASE', @conta),
-- Mes anterior
('INCOME', 'VENTAS', 'Total ventas semana 1', 4500.00, DATE_SUB(CURDATE(), INTERVAL 35 DAY), 'SALE', @admin_id),
('INCOME', 'VENTAS', 'Total ventas semana 2', 3800.00, DATE_SUB(CURDATE(), INTERVAL 42 DAY), 'SALE', @admin_id),
('INCOME', 'VENTAS', 'Total ventas semana 3', 4200.00, DATE_SUB(CURDATE(), INTERVAL 49 DAY), 'SALE', @admin_id),
('INCOME', 'VENTAS', 'Total ventas semana 4', 3600.00, DATE_SUB(CURDATE(), INTERVAL 56 DAY), 'SALE', @admin_id),
('EXPENSE', 'SALARIOS', 'Nómina abril 2026', 19500.00, DATE_SUB(CURDATE(), INTERVAL 33 DAY), 'PAYROLL', @admin_id),
('EXPENSE', 'INSUMOS', 'Compras insumos abril', 4750.00, DATE_SUB(CURDATE(), INTERVAL 35 DAY), 'PURCHASE', @conta),
('EXPENSE', 'SERVICIOS', 'Servicios abril', 1400.00, DATE_SUB(CURDATE(), INTERVAL 37 DAY), 'SERVICE', @conta),
-- 2 meses atrás
('INCOME', 'VENTAS', 'Total ventas marzo', 15000.00, DATE_SUB(CURDATE(), INTERVAL 65 DAY), 'SALE', @admin_id),
('EXPENSE', 'SALARIOS', 'Nómina marzo 2026', 19500.00, DATE_SUB(CURDATE(), INTERVAL 63 DAY), 'PAYROLL', @admin_id),
('EXPENSE', 'INSUMOS', 'Compras insumos marzo', 4150.00, DATE_SUB(CURDATE(), INTERVAL 65 DAY), 'PURCHASE', @conta),
('EXPENSE', 'SERVICIOS', 'Servicios marzo', 1350.00, DATE_SUB(CURDATE(), INTERVAL 67 DAY), 'SERVICE', @conta),
('EXPENSE', 'MANTENIMIENTO', 'Mantenimiento horno marzo', 500.00, DATE_SUB(CURDATE(), INTERVAL 70 DAY), 'MAINTENANCE', @conta);
