import { db } from "../../config/db";
import { users } from "../../db/schema";
import { eq } from "drizzle-orm";
import { hashPassword, comparePassword } from "../../utils/hash";
import { generateToken } from "../../utils/jwt";

export const register = async (data: any) => {
  const hashed = await hashPassword(data.password);

  const user = await db.insert(users).values({
    ...data,
    password: hashed,
  }).returning();

  return user[0];
};

export const login = async (email: string, password: string) => {
  const user = await db.select().from(users).where(eq(users.email, email));

  if (!user.length) throw new Error("User not found");

  const valid = await comparePassword(password, user[0].password!);
  if (!valid) throw new Error("Invalid password");

  const token = generateToken({ userId: user[0].id });

  return { token, user: user[0] };
};