CREATE TABLE "municipalidades" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"nombre" text NOT NULL,
	"comuna" text NOT NULL,
	"prefijo_folio" text NOT NULL,
	"centro" geography(Point, 4326),
	"activa" boolean DEFAULT true NOT NULL,
	"creado_en" timestamp (3) with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "municipalidades_slug_unique" UNIQUE("slug"),
	CONSTRAINT "municipalidades_nombre_unique" UNIQUE("nombre"),
	CONSTRAINT "municipalidades_prefijo_folio_unique" UNIQUE("prefijo_folio")
);
--> statement-breakpoint
ALTER TABLE "territorios" DROP CONSTRAINT "territorios_nombre_unique";--> statement-breakpoint
/* 
    Unfortunately in current drizzle-kit version we can't automatically get name for primary key.
    We are working on making it available!

    Meanwhile you can:
        1. Check pk name in your database, by running
            SELECT constraint_name FROM information_schema.table_constraints
            WHERE table_schema = 'public'
                AND table_name = 'folio_contadores'
                AND constraint_type = 'PRIMARY KEY';
        2. Uncomment code below and paste pk name manually
        
    Hope to release this update as soon as possible
*/

-- ALTER TABLE "folio_contadores" DROP CONSTRAINT "<constraint_name>";--> statement-breakpoint
ALTER TABLE "folio_contadores" ADD CONSTRAINT "folio_contadores_municipalidad_id_anio_pk" PRIMARY KEY("municipalidad_id","anio");--> statement-breakpoint
ALTER TABLE "folio_contadores" ADD COLUMN "municipalidad_id" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "reportes" ADD COLUMN "municipalidad_id" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "territorios" ADD COLUMN "municipalidad_id" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "usuarios" ADD COLUMN "municipalidad_id" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "folio_contadores" ADD CONSTRAINT "folio_contadores_municipalidad_id_municipalidades_id_fk" FOREIGN KEY ("municipalidad_id") REFERENCES "public"."municipalidades"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "reportes" ADD CONSTRAINT "reportes_municipalidad_id_municipalidades_id_fk" FOREIGN KEY ("municipalidad_id") REFERENCES "public"."municipalidades"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "territorios" ADD CONSTRAINT "territorios_municipalidad_id_municipalidades_id_fk" FOREIGN KEY ("municipalidad_id") REFERENCES "public"."municipalidades"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "usuarios" ADD CONSTRAINT "usuarios_municipalidad_id_municipalidades_id_fk" FOREIGN KEY ("municipalidad_id") REFERENCES "public"."municipalidades"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "reportes_muni_idx" ON "reportes" USING btree ("municipalidad_id");--> statement-breakpoint
CREATE INDEX "reportes_muni_estado_idx" ON "reportes" USING btree ("municipalidad_id","estado");--> statement-breakpoint
CREATE UNIQUE INDEX "territorios_muni_nombre_uidx" ON "territorios" USING btree ("municipalidad_id","nombre");--> statement-breakpoint
CREATE INDEX "territorios_muni_idx" ON "territorios" USING btree ("municipalidad_id");--> statement-breakpoint
CREATE INDEX "usuarios_muni_idx" ON "usuarios" USING btree ("municipalidad_id");