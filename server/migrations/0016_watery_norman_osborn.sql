CREATE TYPE "public"."currency" AS ENUM('usd', 'inr', 'eur', 'gbp');--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "currency" "currency" DEFAULT 'usd' NOT NULL;