import "./config/env.js";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import adminRoutes from "./routes/admin.routes.js";
import errorHandler from "./middlewares/errorHandler.js";
import navigationRoutes from "./routes/navigation.routes.js";
import pageRoutes from "./routes/page.routes.js";
import mediaRoutes from "./routes/media.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import siteSettingRoutes from "./routes/siteSetting.routes.js";
const app = express();

app.use(
  cors({
    origin: process.env.APP_URL,
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

app.use("/api/admin", adminRoutes);
app.use("/api/navigation", navigationRoutes);
app.use("/api/pages", pageRoutes);
app.use("/api/media", mediaRoutes);
app.use("/api/contact", contactRoutes);
app.use(
  "/api/settings",

  siteSettingRoutes,
);
app.use(errorHandler);

export default app;
