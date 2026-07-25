import express from "express";
import {
  getNavigation,
  createNavigation,
  updateNavigation,
  deleteNavigation,
  getAllNavigation,
  moveNavigation,
} from "../controllers/navigation.controller.js";
import { requireAdmin } from "../middlewares/requireAdmin.js";

const router = express.Router();

/* PUBLIC */
router.get("/", getNavigation);

/* ADMIN */
router.get("/admin", requireAdmin, getAllNavigation);
router.post("/", requireAdmin, createNavigation);
router.put("/:id", requireAdmin, updateNavigation);
router.delete("/:id", requireAdmin, deleteNavigation);
router.patch("/move/:id", moveNavigation);

export default router;
