import express from "express";
import { register,Login, logout } from "../controller/authController.js";

const router = express.Router();

router.post("/signup", register);
router.post("/login", Login);
router.post("/logout", logout);

export default router;