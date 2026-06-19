import { Router } from 'express'
import * as controller from '../controllers/inventory.controller'
import { authMiddleware } from '../middlewares/auth.middleware'
import { allowRoles } from '../middlewares/role.middleware'

const router = Router()

router.use(authMiddleware)
router.use(allowRoles('ADMIN', 'SUPERVISOR'))

// Items
router.get('/', controller.list)
router.get('/:id', controller.getById)
router.post('/', controller.create)
router.put('/:id', controller.update)
router.delete('/:id', controller.remove)

// Movements
router.get('/movements/all', controller.movements)
router.post('/movements/entry', controller.entry)
router.post('/movements/exit', controller.exit)
router.post('/movements/transfer', controller.transfer)

export default router
