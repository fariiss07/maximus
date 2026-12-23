CREATE TABLE "novosti" (
	"email" text PRIMARY KEY NOT NULL,
	"prijavljen" timestamp with time zone DEFAULT now() NOT NULL
);
