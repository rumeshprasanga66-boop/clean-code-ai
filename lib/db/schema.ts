import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core"

export const signups = pgTable("signups", {
  id: serial("id").primaryKey(),
  name: text("name"),
  email: text("email").notNull(),
  source: text("source").notNull().default("waitlist"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
})
