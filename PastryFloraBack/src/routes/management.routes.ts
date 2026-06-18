import { Router } from 'express'
import * as ctrl from '../controllers/management.controller'
import { authMiddleware } from '../middlewares/auth.middleware'
import { allowRoles } from '../middlewares/role.middleware'

const router = Router()
router.use(authMiddleware)
router.use(allowRoles('ADMIN'))

router.get('/dashboard', ctrl.getDashboard)

export default router
