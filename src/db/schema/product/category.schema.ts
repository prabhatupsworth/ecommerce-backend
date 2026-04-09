import { pgTable, serial, varchar, timestamp } from "drizzle-orm/pg-core";

export const categories = pgTable("categories", {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 100 }).notNull(),
    slug: varchar("slug", { length: 150 }).notNull().unique(),
    createdAt: timestamp("created_at").defaultNow(),
});