CREATE TYPE "public"."ikonica" AS ENUM('muska', 'zenska');--> statement-breakpoint
CREATE TYPE "public"."paket" AS ENUM('obicna', 'premium', '8treninga');--> statement-breakpoint
CREATE TYPE "public"."status_koda" AS ENUM('slobodan', 'iskoristen');--> statement-breakpoint
CREATE TABLE "account" (
	"id" text PRIMARY KEY NOT NULL,
	"account_id" text NOT NULL,
	"provider_id" text NOT NULL,
	"user_id" text NOT NULL,
	"access_token" text,
	"refresh_token" text,
	"id_token" text,
	"access_token_expires_at" timestamp with time zone,
	"refresh_token_expires_at" timestamp with time zone,
	"scope" text,
	"password" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "aktivacijski_kod" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "aktivacijski_kod_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"kod" text NOT NULL,
	"paket" "paket" NOT NULL,
	"status" "status_koda" DEFAULT 'slobodan' NOT NULL,
	"kreiran" timestamp with time zone DEFAULT now() NOT NULL,
	"iskoristio" text,
	"iskoristen_kada" timestamp with time zone,
	CONSTRAINT "aktivacijski_kod_kod_unique" UNIQUE("kod")
);
--> statement-breakpoint
CREATE TABLE "clanarina" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "clanarina_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"korisnik_id" text NOT NULL,
	"paket" "paket" NOT NULL,
	"pocetak" timestamp with time zone NOT NULL,
	"istek" timestamp with time zone NOT NULL,
	"kod_id" integer NOT NULL,
	CONSTRAINT "clanarina_kod_id_unique" UNIQUE("kod_id")
);
--> statement-breakpoint
CREATE TABLE "pokusaj_aktivacije" (
	"ip" text PRIMARY KEY NOT NULL,
	"broj" integer NOT NULL,
	"prvi" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "rate_limit" (
	"id" text PRIMARY KEY NOT NULL,
	"key" text NOT NULL,
	"count" integer NOT NULL,
	"last_request" bigint NOT NULL,
	CONSTRAINT "rate_limit_key_unique" UNIQUE("key")
);
--> statement-breakpoint
CREATE TABLE "session" (
	"id" text PRIMARY KEY NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"token" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"ip_address" text,
	"user_agent" text,
	"user_id" text NOT NULL,
	CONSTRAINT "session_token_unique" UNIQUE("token")
);
--> statement-breakpoint
CREATE TABLE "user" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"email_verified" boolean DEFAULT false NOT NULL,
	"image" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"ikonica" "ikonica" NOT NULL,
	CONSTRAINT "user_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "verification" (
	"id" text PRIMARY KEY NOT NULL,
	"identifier" text NOT NULL,
	"value" text NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "account" ADD CONSTRAINT "account_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "aktivacijski_kod" ADD CONSTRAINT "aktivacijski_kod_iskoristio_user_id_fk" FOREIGN KEY ("iskoristio") REFERENCES "public"."user"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "clanarina" ADD CONSTRAINT "clanarina_korisnik_id_user_id_fk" FOREIGN KEY ("korisnik_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "clanarina" ADD CONSTRAINT "clanarina_kod_id_aktivacijski_kod_id_fk" FOREIGN KEY ("kod_id") REFERENCES "public"."aktivacijski_kod"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "session" ADD CONSTRAINT "session_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "account_user_id_idx" ON "account" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "clanarina_korisnik_istek_idx" ON "clanarina" USING btree ("korisnik_id","istek");--> statement-breakpoint
CREATE INDEX "session_user_id_idx" ON "session" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "verification_identifier_idx" ON "verification" USING btree ("identifier");