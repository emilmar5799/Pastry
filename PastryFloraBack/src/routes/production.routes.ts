import { Router } from 'express'
import * as ctrl from '../controllers/production.controller'
import { authMiddleware } from '../middlewares/auth.middleware'
import { allowRoles } from '../middlewares/role.middleware'

const router = Router()
router.use(authMiddleware)
router.use(allowRoles('ADMIN', 'SUPERVISOR', 'PANADERO'))

router.get('/oven-batches', ctrl.getOvenBatches)
router.post('/oven-batches', ctrl.createOvenBatch)
router.get('/oven-batches/:id', ctrl.getOvenBatchById)
router.put('/oven-batches/:id', ctrl.updateOvenBatch)
router.get('/distributions', ctrl.getDistributions)
router.post('/distributions', ctrl.createDistribution)
router.get('/distributions/:id', ctrl.getDistributionById)
router.get('/inventory', ctrl.getBranchInventory)
router.get('/supplies-usage', ctrl.getSuppliesUsage)
router.get('/dashboard', ctrl.getProductionDashboard)

export default router
