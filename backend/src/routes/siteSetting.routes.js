import express from "express";

import {
  getSetting,
  saveSetting,
} from "../controllers/siteSetting.controller.js";

const router = express.Router();

router.get(
  "/:key",

  getSetting,
);

router.put(
  "/:key",

  saveSetting,
);

export default router;
