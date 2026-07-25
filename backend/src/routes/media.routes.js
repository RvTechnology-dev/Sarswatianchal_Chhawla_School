import express from "express";
import {
  deleteMedia,
  getMedia,
  getMediaById,
  getMediaUsage,
  uploadMedia,
} from "../controllers/media.controller.js";
import upload from "../middlewares/upload.js";
import { requireAdmin } from "../middlewares/requireAdmin.js";

const router = express.Router();
router.get("/", requireAdmin, getMedia);
router.get("/:id", requireAdmin, getMediaById);
router.get("/usage/:id", requireAdmin, getMediaUsage);
router.delete("/:id", requireAdmin, deleteMedia);
router.post("/upload", requireAdmin, upload.single("file"), uploadMedia);

export default router;
