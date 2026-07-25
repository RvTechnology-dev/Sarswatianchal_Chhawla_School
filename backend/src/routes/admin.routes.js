import express from "express";
import { loginAdmin, logoutAdmin } from "../controllers/admin.controller.js";
import { requireAdmin } from "../middlewares/requireAdmin.js";

const router = express.Router();

router.post("/login", loginAdmin);
router.post("/logout", requireAdmin, logoutAdmin);
router.get("/me", requireAdmin, (req, res) => {
  res.json({ message: "Authenticated", admin: req.admin });
});

export default router;
