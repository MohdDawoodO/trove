CREATE TABLE "item" (
	"id" serial NOT NULL,
	"userID" text NOT NULL,
	"name" text NOT NULL,
	"price" integer NOT NULL,
	"favorite" boolean DEFAULT false NOT NULL,
	"image" text NOT NULL,
	"imageID" text NOT NULL,
	"sourceLink" text NOT NULL
);
--> statement-breakpoint
ALTER TABLE "item" ADD CONSTRAINT "item_userID_user_id_fk" FOREIGN KEY ("userID") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;