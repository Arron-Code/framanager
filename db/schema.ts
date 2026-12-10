import {
  boolean,
  integer,
  pgTable,
  serial,
  text,
  time,
  timestamp,
} from "drizzle-orm/pg-core";

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  location: text("location").notNull(),
  items: text("items").notNull(),
  totalCents: integer("total_cents").notNull(),
  status: text("status").notNull().default("Neu"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const stockItems = pgTable("stock_items", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  quantity: integer("quantity").notNull(),
  unit: text("unit").notNull(),
  maxQuantity: integer("max_quantity").notNull(),
  minQuantity: integer("min_quantity").notNull(),
});

export const staff = pgTable("staff", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  initials: text("initials").notNull(),
  status: text("status").notNull().default("Im Dienst"),
});

export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  label: text("label").notNull(),
  dueTime: time("due_time", { precision: 0 }).notNull(),
  done: boolean("done").notNull().default(false),
});
