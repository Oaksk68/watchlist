import { Router } from "express";
import { register, getAuth, login, logout } from "../controllers/auth.controller";

const router = Router();

router.get("/", getAuth);
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

export default router;
