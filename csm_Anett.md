# CSM Anett — Módulo Cadena de Suministro (SCM)

## Resumen

Se implementaron **3 ventanas nuevas** del módulo **Cadena de Suministro (SCM)** para el ERP PastryFlora, basadas en el prototipo diseñado en **Figma Make** (proyecto `pastryy`). Las ventanas son:

1. **Transporte** — Gestión de traslados de productos entre sucursales y hacia eventos
2. **Eventos** — Gestión de bodas, cumpleaños, pedidos corporativos y pedidos especiales
3. **Trazabilidad** — Seguimiento completo de lotes desde la compra de insumos hasta la entrega final

---

## Origen del diseño

- **Proyecto Figma Make**: `pastryy/` (descargado dentro del repo en `/Documents/Pastry/pastryy/`)
- **Archivos fuente del prototipo**:
  - `pastryy/src/app/components/TransportPage.tsx` — Diseño original de Transporte
  - `pastryy/src/app/components/EventsPage.tsx` — Diseño original de Eventos
  - `pastryy/src/app/components/TraceabilityPage.tsx` — Diseño original de Trazabilidad
  - `pastryy/src/app/components/StatusBadge.tsx` — Componente de badges de estado
- **Stack del prototipo**: React + Vite + shadcn/ui + pnpm + estilos inline
- **Stack del ERP**: React + Vite + Tailwind CSS + npm + heroicons + arquitectura de capas

> **Nota**: El código de `pastryy` NO se copió directo. Se **adaptó** al estilo y arquitectura del ERP existente (PastryFloraBack + PastryFloraFront).

---

## Base de datos

### Script SQL: `scm_Anett.sql`

Ubicación: `/Documents/Pastry/scm_Anett.sql`

Este script crea **7 tablas nuevas** y carga datos de ejemplo. Debe ejecutarse después de `database.sql`, `new_tables.sql` y `seed_new_modules.sql` (porque referencia tablas como `oven_batches`, `branches`, `products`, `users`).

#### Tablas creadas

| Tabla | Propósito | Ventana |
|-------|-----------|---------|
| `carriers` | Transportistas (nombre, teléfono, tipo de vehículo) | Transporte |
| `shipments` | Traslados (código TR-XXXX, origen, destino, transportista, producto, estado) | Transporte |
| `shipment_timeline` | Pasos del timeline de cada traslado (Registrado→Asignado→En Camino→Recibido→Confirmado) | Transporte |
| `events` | Eventos/pedidos especiales (código EV-XXXX, cliente, fecha, lugar, estado producción/transporte) | Eventos |
| `event_products` | Productos por evento (producto, cantidad, insumos necesarios) | Eventos |
| `trace_lots` | Lotes de trazabilidad (código L-XXXX, producto, vincula oven_batch, event, shipment) | Trazabilidad |
| `trace_steps` | Pasos de trazabilidad por lote (9 pasos: compra→recepción→inventario→producción→lote→despacho→transporte→recepción→confirmación) | Trazabilidad |

#### Datos de ejemplo insertados

- **3 transportistas**: Transporte Rápido Express, Juan Pérez, Logística Valle
- **5 traslados** (TR-2025-030 a TR-2025-034) con diferentes estados (programado, en camino, entregado, retrasado)
- **Timelines completos** para 4 de los 5 traslados con pasos completados y pendientes
- **6 productos especiales nuevos**: Pastel de Boda (2 pisos), Cupcakes Decorados, Torta Floral Personalizada, Galletas Decoradas, Cheesecake de Frutilla, Macarons Surtidos
- **5 clientes nuevos**: Sr. García & Sra. López, Familia Rodríguez, Banco Continental, Sra. Milagros Huanca, Textiles Andinos SAC
- **5 eventos** (EV-2025-006 a EV-2025-010) con productos asociados, rutas de entrega, responsables y observaciones
- **3 lotes de trazabilidad** (L-2025-033 a L-2025-035) con 9 pasos cada uno, en diferentes estados (en tránsito, entregado, en proceso)

#### Cómo ejecutar

```bash
# Dentro del contenedor MySQL o con cliente MySQL
mysql -u root -p Pastry < scm_Anett.sql
```

#### Dependencias de datos

El script usa `SELECT ... LIMIT 1` para obtener IDs de:
- Usuarios: `ana.admin@pastry.com`, `luis.supervisor@pastry.com`, `pedro.panadero@pastry.com`
- Sucursales: la que contenga "Central" y la que contenga "Flora 8" o "8"
- Productos existentes + 6 productos nuevos insertados por el mismo script
- Clientes nuevos insertados por el mismo script

---

## Backend — PastryFloraBack

### Archivos creados

| Archivo | Capa | Contenido |
|---------|------|-----------|
| `src/models/scm.model.ts` | Models | Interfaces TypeScript: `Carrier`, `Shipment`, `ShipmentDetail`, `ShipmentTimelineStep`, `ScmEvent`, `ScmEventDetail`, `EventProduct`, `TraceLot`, `TraceLotDetail`, `TraceStep` |
| `src/repositories/scm.repository.ts` | Repository | Queries SQL directas con JOINs, filtros dinámicos, transacciones para creates |
| `src/services/scm.service.ts` | Service | Capa de lógica de negocio, validación de existencia |
| `src/controllers/scm.controller.ts` | Controller | Handlers Express: parsea query/params, llama al service, retorna JSON |
| `src/routes/scm.routes.ts` | Routes | Router Express con auth + roles (ADMIN, SUPERVISOR) |

### Archivo modificado

| Archivo | Cambio |
|---------|--------|
| `src/app.ts` | Se agregó `import scmRoutes` y `app.use('/api/scm', scmRoutes)` |

### Endpoints API

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/api/scm/carriers` | Lista de transportistas activos |
| `GET` | `/api/scm/shipments` | Lista de traslados (filtros: `status`, `date_from`, `date_to`) |
| `GET` | `/api/scm/shipments/summary` | Resumen: programados, en camino, entregados hoy, retrasados, total mes |
| `GET` | `/api/scm/shipments/:code` | Detalle de traslado por código (incluye timeline) |
| `POST` | `/api/scm/shipments` | Crear nuevo traslado (auto-genera timeline con 5 pasos) |
| `PATCH` | `/api/scm/shipments/:id/status` | Actualizar estado de traslado |
| `GET` | `/api/scm/events` | Lista de eventos (filtros: `production_status`, `transport_status`) |
| `GET` | `/api/scm/events/summary` | Resumen: total, solicitados, aprobados, en producción, despachados, entregados |
| `GET` | `/api/scm/events/:code` | Detalle de evento por código (incluye productos con insumos) |
| `POST` | `/api/scm/events` | Crear nuevo evento con productos |
| `GET` | `/api/scm/traceability` | Buscar lotes por `lot_code`, `event_code` o `shipment_code` |
| `GET` | `/api/scm/traceability/:code` | Detalle de lote con todos los pasos de trazabilidad |

### Autenticación y autorización

- Todos los endpoints requieren JWT (`authMiddleware`)
- Solo accesibles por roles `ADMIN` y `SUPERVISOR` (`allowRoles`)

### Patrón seguido

Se siguió exactamente el mismo patrón del módulo de Producción existente:
- `db.query()` con queries parametrizadas (prevención de SQL injection)
- `db.getConnection()` + transacciones para operaciones multi-tabla (creates)
- Filtros dinámicos con `WHERE 1=1` + condicionales
- Respuestas con formato `{ data, total }` o `{ data }` o `{ message, data }`

---

## Frontend — PastryFloraFront

### Archivos creados

| Archivo | Propósito |
|---------|-----------|
| `src/types/Scm.ts` | Interfaces TypeScript para todos los tipos del módulo SCM |
| `src/services/scm.service.ts` | Llamadas HTTP al API (`/api/scm/*`) usando axios |
| `src/pages/scm/Transport.tsx` | Página de Transporte |
| `src/pages/scm/Events.tsx` | Página de Eventos |
| `src/pages/scm/Traceability.tsx` | Página de Trazabilidad |

### Archivos modificados

| Archivo | Cambio |
|---------|--------|
| `src/routes/AppRouter.tsx` | 3 rutas nuevas: `/scm/transport`, `/scm/events`, `/scm/traceability` (protegidas para ADMIN y SUPERVISOR) |
| `src/components/layout/Sidebar.tsx` | Nuevo submenu "Cadena de Suministro" con 3 items (Transporte, Eventos, Trazabilidad) con iconos `TruckIcon`, `CalendarDaysIcon`, `FingerPrintIcon` |

### Descripción de cada página

#### Transport.tsx (`/scm/transport`)
- **Header** con gradiente rosa + icono TruckIcon + botón "Nuevo Traslado"
- **5 tarjetas resumen**: Programados, En Camino, Entregados hoy, Retrasados, Total mes (cargados desde API summary)
- **Tabla** con columnas: Código, Origen, Destino, Transportista, Fecha/Hora, Producto, Cant., Estado, Ver timeline
- **Filtro** por estado (dropdown)
- **Panel Timeline**: al hacer clic en un traslado, se expande un timeline de 5 pasos con círculos verdes (completado), rosa (activo), gris (pendiente) y líneas conectoras
- **Modal "Nuevo Traslado"**: formulario con campos Código, Destino, Producto, Cantidad, Fecha, Hora

#### Events.tsx (`/scm/events`)
- **Header** con gradiente violeta + icono CalendarDaysIcon + botón "Nuevo Evento"
- **6 tarjetas resumen**: Total, Solicitados, Aprobados, En Producción, Despachados, Entregados
- **Tabla** con columnas: Evento (código+nombre), Cliente, Fecha, Lugar, Producto Principal, Estado Producción, Estado Transporte, Responsable, Acción
- **Badges dobles**: cada evento muestra estado de producción y de transporte con colores diferenciados
- **Modal de detalle**: al hacer clic en el ojo, muestra:
  - Info del cliente (nombre, teléfono, correo) en card rosa
  - Productos solicitados con insumos en card verde
  - Ruta de entrega en card azul
  - Responsable de armado, observaciones en cards rosa
  - Estado de confirmación en card amarilla

#### Traceability.tsx (`/scm/traceability`)
- **Header** con gradiente esmeralda + icono FingerPrintIcon
- **Buscador** con 3 campos: Código de Lote, Código de Evento, Código de Traslado
- **Card de resultado**: muestra lote encontrado con nombre de producto, referencias cruzadas (evento + traslado), badge de estado general
- **Timeline expandible**: 9 pasos accordion, cada uno con:
  - Círculo numerado (verde=completado, azul=en proceso, gris=pendiente)
  - Nombre del paso, fecha, responsable, ubicación
  - Badge de estado
  - Al expandir: observación detallada en card rosa

### Adaptaciones del diseño Figma Make → ERP

| Aspecto | Figma Make (pastryy) | ERP (PastryFlora) |
|---------|---------------------|-------------------|
| Estilos | Inline `style={{}}` | Clases Tailwind CSS |
| Iconos | Lucide React (`Plus`, `X`, `Eye`) | Heroicons (`PlusIcon`, `XMarkIcon`, `EyeIcon`) |
| Colores | Hardcodeados (`#B85C7A`, `#86A788`) | Variables Tailwind (`primary`, `primaryDark`, `bg-gradient-to-r`) |
| Layout | Propio (sidebar + header custom) | `MainLayout` existente del ERP |
| Datos | Hardcodeados en arrays constantes | Cargados desde API con `useEffect` + `useState` |
| StatusBadge | Componente custom de pastryy | Badges con clases Tailwind inline (consistente con Distribution.tsx) |
| Fuente | `fontFamily: "Inter, sans-serif"` inline | Heredada del tema global del ERP |
| Responsividad | No | Grid responsive con `md:grid-cols-X` |

---

## Navegación en el ERP

### Sidebar

El sidebar ahora muestra (para roles ADMIN y SUPERVISOR):

```
Navegación Principal
  Inicio
  Ventas
  Clientes
  Reservas
  Reportes
  Productos
  Rellenar
  Usuarios

Recursos Humanos
  Empleados
  Asistencia
  Nóminas

Producción
  Horno
  Distribución
  Inventario

Cadena de Suministro    ← NUEVO
  Transporte            ← /scm/transport
  Eventos               ← /scm/events
  Trazabilidad          ← /scm/traceability

Finanzas
  Panel Financiero
  Compras Insumos
  Transacciones

Gerencia
  Dashboard Ejecutivo
```

### Rutas del Router

| Ruta | Componente | Roles permitidos |
|------|-----------|-----------------|
| `/scm/transport` | `Transport` | ADMIN, SUPERVISOR |
| `/scm/events` | `Events` | ADMIN, SUPERVISOR |
| `/scm/traceability` | `Traceability` | ADMIN, SUPERVISOR |

---

## Relaciones entre las 3 ventanas

Las tablas están diseñadas para interconectarse:

```
trace_lots.event_id    → events.id        (un lote pertenece a un evento)
trace_lots.shipment_id → shipments.id     (un lote se envía por un traslado)
trace_lots.oven_batch_id → oven_batches.id (un lote viene de un lote de horno)
```

Esto permite la trazabilidad completa:
- Desde **Trazabilidad**, puedes ver el evento y traslado asociados a un lote
- Desde **Eventos**, ves el estado de producción y transporte
- Desde **Transporte**, ves a qué evento o destino va cada traslado

---

## Cómo probar

### 1. Base de datos
```bash
mysql -u root -p Pastry < scm_Anett.sql
```

### 2. Backend
```bash
cd PastryFloraBack
npm run dev
# Los endpoints estarán en http://localhost:XXXX/api/scm/
```

### 3. Frontend
```bash
cd PastryFloraFront
npm run dev
# Navegar a http://localhost:5173
# Login con usuario ADMIN o SUPERVISOR
# En el sidebar aparecerá "Cadena de Suministro"
```

### 4. Verificación rápida de endpoints
```bash
# Obtener token
TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"ana.admin@pastry.com","password":"admin123"}' | jq -r '.token')

# Probar endpoints
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/api/scm/shipments
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/api/scm/shipments/summary
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/api/scm/shipments/TR-2025-034
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/api/scm/events
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/api/scm/events/summary
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/api/scm/events/EV-2025-010
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/api/scm/traceability?lot_code=L-2025-035
curl -H "Authorization: Bearer $TOKEN" http://localhost:3000/api/scm/traceability/L-2025-035
```

---

## Resumen de archivos tocados

### Archivos nuevos (10)
| Archivo | Tipo |
|---------|------|
| `scm_Anett.sql` | SQL — tablas + datos |
| `PastryFloraBack/src/models/scm.model.ts` | Backend — tipos |
| `PastryFloraBack/src/repositories/scm.repository.ts` | Backend — queries |
| `PastryFloraBack/src/services/scm.service.ts` | Backend — lógica |
| `PastryFloraBack/src/controllers/scm.controller.ts` | Backend — handlers |
| `PastryFloraBack/src/routes/scm.routes.ts` | Backend — rutas |
| `PastryFloraFront/src/types/Scm.ts` | Frontend — tipos |
| `PastryFloraFront/src/services/scm.service.ts` | Frontend — API calls |
| `PastryFloraFront/src/pages/scm/Transport.tsx` | Frontend — página |
| `PastryFloraFront/src/pages/scm/Events.tsx` | Frontend — página |
| `PastryFloraFront/src/pages/scm/Traceability.tsx` | Frontend — página |

### Archivos modificados (4)
| Archivo | Cambio |
|---------|--------|
| `PastryFloraBack/src/app.ts` | +2 líneas: import + use de scmRoutes |
| `PastryFloraFront/src/routes/AppRouter.tsx` | +3 imports + 3 rutas protegidas |
| `PastryFloraFront/src/components/layout/Sidebar.tsx` | +2 imports iconos + array scmMenu + renderSubMenu |
| `docker-compose.yml` | Se montaron los 4 SQL scripts en orden + se agregó JWT_SECRET y JWT_EXPIRES_IN al backend |

---

## Docker — Cambios y advertencias

### Cambios en `docker-compose.yml`

1. **SQL scripts montados en orden** en `docker-entrypoint-initdb.d/`:
   - `01_init_pastry_db.sql` — esquema base + usuarios + productos + branches
   - `02_new_tables.sql` — tablas de producción y finanzas (oven_batches, distribution_orders, etc.)
   - `03_seed_new_modules.sql` — datos de ejemplo producción/finanzas
   - `04_scm_Anett.sql` — tablas y datos del módulo SCM (transporte, eventos, trazabilidad)

2. **Variables de entorno del backend** — se agregaron `JWT_SECRET` y `JWT_EXPIRES_IN` que faltaban (el backend crasheaba al intentar firmar tokens sin estas variables)

### Antes de iniciar con Docker

**IMPORTANTE**: El puerto `3000` está ocupado por el contenedor `buscador_backend` de otro proyecto. Antes de ejecutar `docker compose up`:

```bash
# Detener el contenedor que ocupa el puerto 3000
docker stop buscador_backend

# O detener todos los contenedores de ese otro proyecto
cd /ruta/del/otro/proyecto && docker compose down
```

### Puertos utilizados

| Servicio | Puerto externo | Puerto interno | Estado |
|----------|---------------|---------------|--------|
| MySQL | 3307 | 3306 | OK — no hay conflicto |
| Backend | 3000 | 3000 | CONFLICTO con `buscador_backend` — detenerlo antes |
| Frontend | 5173 | 5173 | OK — libre |
| DataWarehouse | 8501 | 8501 | OK — libre |

### Nota sobre volumen de MySQL

`docker-entrypoint-initdb.d` solo se ejecuta cuando el volumen `mysql_data` está vacío (primera vez). Si ya corriste Docker antes, las tablas SCM no se crearán automáticamente. En ese caso:

```bash
# Opción 1: Borrar el volumen y recrear todo
docker compose down -v
docker compose up -d

# Opción 2: Ejecutar solo el script SCM manualmente
docker exec -i mysql_db mysql -uroot -proot Pastry < scm_Anett.sql
```

### Colores

Las 3 páginas SCM usan los colores del ERP (`primary: #7b4ca0`, `primaryDark: #5e357d`, Tailwind `purple-*`). NO se usan los colores del proyecto Figma Make pastryy (`#B85C7A` rosa/pink).
