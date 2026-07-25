import express from "express";
import {
  createPage,
  createSection,
  deletePage,
  deleteSection,
  getAllPages,
  getPageBySlug,
  moveSection,
  toggleSection,
  updatePage,
  updateSection,
} from "../controllers/page.controller.js";
import { requireAdmin } from "../middlewares/requireAdmin.js";

const router = express.Router();

/* ================= ADMIN ROUTES FIRST ================= */

router.get("/admin", requireAdmin, getAllPages);
router.post("/", requireAdmin, createPage);
router.put("/:id", requireAdmin, updatePage);
router.delete("/:id", requireAdmin, deletePage);
router.post("/section", requireAdmin, createSection);
router.put("/section/:id", requireAdmin, updateSection);
router.delete("/section/:id", requireAdmin, deleteSection);
router.put("/section/:id/move", requireAdmin, moveSection);
router.patch("/section/:id/toggle", requireAdmin, toggleSection);

/* ================= PUBLIC ROUTE LAST ================= */

router.get("/:slug", getPageBySlug);

export default router;
