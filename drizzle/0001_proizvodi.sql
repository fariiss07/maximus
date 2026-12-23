CREATE TYPE "public"."kategorija" AS ENUM('snaga', 'zdravlje', 'hrana', 'oprema');--> statement-breakpoint
CREATE TYPE "public"."oblik" AS ENUM('tegla', 'bocica', 'kesica', 'boca', 'sejker', 'rukavice');--> statement-breakpoint
CREATE TABLE "proizvod" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "proizvod_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"naziv" text NOT NULL,
	"kategorija" "kategorija" NOT NULL,
	"kolicina" text NOT NULL,
	"opis" text NOT NULL,
	"cijena" integer NOT NULL,
	"ocjena" integer NOT NULL,
	"broj_ocjena" integer NOT NULL,
	"oblik" "oblik" NOT NULL,
	"slika" text,
	CONSTRAINT "proizvod_naziv_unique" UNIQUE("naziv")
);
