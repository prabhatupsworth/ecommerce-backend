import { db } from "../../config/db";
import { categories } from "../../db/schema";
import { eq } from "drizzle-orm";

// CREATE
export const createCategory = async (data: any) => {
  return await db.insert(categories).values(data).returning();
};

// GET ALL
export const getCategories = async () => {
  return await db.select().from(categories);
};

// UPDATE
export const updateCategory = async (id: number, data: any) => {
  return await db
    .update(categories)
    .set(data)
    .where(eq(categories.id, id))
    .returning();
};

// DELETE
export const deleteCategory = async (id: number) => {
  return await db
    .delete(categories)
    .where(eq(categories.id, id));
};