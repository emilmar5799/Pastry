import { Router } from 'express'
import * as controller from '../controllers/restock.controller'
import { authMiddleware } from '../middlewares/auth.middleware'
import { allowRoles } from '../middlewares/role.middleware'

const router = Router()

router.use(authMiddleware)
router.use(allowRoles('ADMIN', 'SUPERVISOR'))

router.get('/', controller.list)
router.get('/:id', controller.getById)
router.post('/', controller.create)
router.put('/:id', controller.update)
router.delete('/:id', controller.remove)

export default router
