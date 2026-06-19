import { Router } from 'express';
import * as controller from '../controllers/supply.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

router.use(authMiddleware);
router.get('/', controller.list);

export default router;
