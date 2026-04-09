import app from "./app";
import { env } from "./config/env";
import { pool } from "./config/db";

// 🚀 Start server after DB connection
const startServer = async () => {
  try {
    // check DB connection
    await pool.query("SELECT 1");

    console.log("✅ Database connected");

    app.listen(env.PORT, () => {
      console.log(`🚀 Server running on port ${env.PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
};

startServer();