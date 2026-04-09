import dotenv from "dotenv";

dotenv.config();

// 🔥 helper (required env check)
const getEnv = (key: string, defaultValue?: string): string => {
  const value = process.env[key] || defaultValue;

  if (!value) {
    throw new Error(`❌ Missing environment variable: ${key}`);
  }

  return value;
};

export const env = {
  PORT: getEnv("PORT", "5000"),

  DATABASE_URL: getEnv("DATABASE_URL"),

  JWT_SECRET: getEnv("JWT_SECRET"),

  NODE_ENV: getEnv("NODE_ENV", "development"),
};