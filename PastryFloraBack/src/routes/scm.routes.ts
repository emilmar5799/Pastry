import { Router } from 'express'
import * as ctrl from '../controllers/scm.controller'
import { authMiddleware } from '../middlewares/auth.middleware'
import { allowRoles } from '../middlewares/role.middleware'

const router = Router()
router.use(authMiddleware)
router.use(allowRoles('ADMIN', 'SUPERVISOR'))

// Carriers
router.get('/carriers', ctrl.getCarriers)

// Shipments (Transporte)
router.get('/shipments', ctrl.getShipments)
router.get('/shipments/summary', ctrl.getShipmentSummary)
router.get('/shipments/:code', ctrl.getShipmentByCode)
router.post('/shipments', ctrl.createShipment)
router.patch('/shipments/:id/status', ctrl.updateShipmentStatus)

// Events (Eventos)
router.get('/events', ctrl.getEvents)
router.get('/events/summary', ctrl.getEventSummary)
router.get('/events/:code', ctrl.getEventByCode)
router.post('/events', ctrl.createEvent)

// Traceability (Trazabilidad)
router.get('/traceability', ctrl.searchTraceLots)
router.get('/traceability/:code', ctrl.getTraceLotByCode)

export default router
