CREATE TABLE "orders" (
	"id" serial PRIMARY KEY NOT NULL,
	"location" text NOT NULL,
	"items" text NOT NULL,
	"total_cents" integer NOT NULL,
	"status" text DEFAULT 'Neu' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "staff" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"initials" text NOT NULL,
	"status" text DEFAULT 'Im Dienst' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "stock_items" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"quantity" integer NOT NULL,
	"unit" text NOT NULL,
	"max_quantity" integer NOT NULL,
	"min_quantity" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "tasks" (
	"id" serial PRIMARY KEY NOT NULL,
	"label" text NOT NULL,
	"due_time" time(0) NOT NULL,
	"done" boolean DEFAULT false NOT NULL
);
