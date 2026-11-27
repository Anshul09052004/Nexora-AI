import express, { Router } from "express";
import { Login, Logout } from "../Controllers/user.controller.js";
import  protect from "../Middlewares/auth.middleware.js";
const router = express.Router();

router.post("/login", Login)
router.post("/logout", protect, Logout)

export default router;