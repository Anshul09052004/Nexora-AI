import express, { Router } from "express";
import { Login, Logout,ME} from "../Controllers/user.controller.js";
import  protect from "../Middlewares/auth.middleware.js";
const router = express.Router();

router.post("/login", Login)
router.post("/logout", Logout)
router.get("/me", protect, ME)

export default router;