import express from "express";
import { signup } from "../controllers/signup.js";
import { login } from "../controllers/login.js";
import { googleSignupLogin } from "../controllers/googleAuth.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/google-auth", googleSignupLogin);

export default router;