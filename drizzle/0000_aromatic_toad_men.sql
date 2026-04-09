CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar(100),
	"email" varchar(100),
	"password" text,
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
