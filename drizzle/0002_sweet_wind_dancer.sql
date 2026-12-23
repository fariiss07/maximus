CREATE TYPE "public"."uloga" AS ENUM('clan', 'admin');--> statement-breakpoint
ALTER TYPE "public"."status_koda" ADD VALUE 'ponisten';--> statement-breakpoint
CREATE TABLE "poruka" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "poruka_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"ime" text NOT NULL,
	"email" text NOT NULL,
	"telefon" text,
	"tekst" text NOT NULL,
	"kreirana" timestamp with time zone DEFAULT now() NOT NULL,
	"procitana" boolean DEFAULT false NOT NULL
);
--> statement-breakpoint
ALTER TABLE "clanarina" ALTER COLUMN "kod_id" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "proizvod" ADD COLUMN "sakriven" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "user" ADD COLUMN "uloga" "uloga" DEFAULT 'clan' NOT NULL;