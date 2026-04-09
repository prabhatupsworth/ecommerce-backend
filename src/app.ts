import express from "express";
import cors from "cors";
import morgan from "morgan";

import routes from "./routes";
import { env } from "./config/env";

const app = express();

// 🔥 Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());
app.use(morgan("dev"));

// ✅ Health check route
app.get("/", (_req, res) => {
  res.send("🚀 API is running...");
});

// 🔌 Main routes
app.use("/api", routes);

// ❌ 404 handler
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// ⚠️ Global error handler
app.use((err: any, _req: any, res: any, _next: any) => {
  console.error(err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

export default app;