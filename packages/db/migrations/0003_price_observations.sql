-- Prices: official consumer prices (PBS weekly SPI first), one row per item, city and period.
-- New table only: safe on the live database.
CREATE TABLE "price_observations" (
	"dataset" text NOT NULL,
	"item" text NOT NULL,
	"city" text NOT NULL,
	"period" date NOT NULL,
	"min" numeric(14, 2),
	"avg" numeric(14, 2) NOT NULL,
	"max" numeric(14, 2),
	"source_url" text NOT NULL,
	"source_sha256" text NOT NULL,
	"fetched_at" timestamp with time zone NOT NULL,
	CONSTRAINT "price_observations_dataset_item_city_period_pk" PRIMARY KEY("dataset","item","city","period")
);
--> statement-breakpoint
CREATE INDEX "idx_price_observations_period" ON "price_observations" USING btree ("dataset","period");