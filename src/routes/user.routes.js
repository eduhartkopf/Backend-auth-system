import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { adminMiddleware } from "../middlewares/role.middleware.js";

const router = Router();

router.get("/profile", authMiddleware, (req, res) => {
  res.json({ user: req.user });
});

router.get("/admin", authMiddleware, adminMiddleware, (req, res) => {
  res.json({ message: "Bienvenido admin" });
});

router.get("/session", (req, res) => {
  res.json({
    session: req.session,
  });
});

export default router;
