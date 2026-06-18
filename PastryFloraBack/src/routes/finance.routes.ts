import { Router } from 'express'
import * as ctrl from '../controllers/finance.controller'
import { authMiddleware } from '../middlewares/auth.middleware'
import { allowRoles } from '../middlewares/role.middleware'

const router = Router()
router.use(authMiddleware)
router.use(allowRoles('ADMIN', 'CONTADOR'))

router.get('/summary', ctrl.getFinancialSummary)
router.get('/transactions', ctrl.getTransactions)
router.post('/transactions', ctrl.createTransaction)
router.get('/supply-purchases', ctrl.getSupplyPurchases)
router.post('/supply-purchases', ctrl.createSupplyPurchase)
router.get('/supply-purchases/:id', ctrl.getSupplyPurchaseById)
router.get('/payroll-costs', ctrl.getPayrollCosts)
router.get('/profit-loss', ctrl.getProfitLoss)
router.get('/budgets', ctrl.getBudgets)
router.post('/budgets', ctrl.upsertBudget)
router.get('/cash-flow', ctrl.getCashFlow)

export default router
