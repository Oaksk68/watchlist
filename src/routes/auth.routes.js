import { Router } from "express";
import { register, getAuth } from '../controllers/auth.controller';
const router = Router();
router.get('/', getAuth);
router.post('/register', register);
export default router;
