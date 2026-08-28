CREATE TABLE "trades" (
	"id" SERIAL NOT NULL,
	"uid" INTEGER NOT NULL,
	"kid" INTEGER NOT NULL,
	"eid" SMALLINT NOT NULL,
	"symbol" TEXT NOT NULL,
	"category" TEXT NULL DEFAULT NULL,
	"description" TEXT NULL DEFAULT NULL,
	"tags" JSONB NULL DEFAULT NULL,
	"entry_time" BIGINT NOT NULL,
	"exit_time" BIGINT NOT NULL,
	"long" BOOLEAN NOT NULL,
	"leverage" REAL NULL DEFAULT NULL,
	"mfe" REAL NOT NULL,
	"mae" REAL NULL DEFAULT NULL,
	"duration" INTEGER NOT NULL,
	"entry_price" REAL NOT NULL,
	"exit_price" REAL NOT NULL,
	"price" REAL NOT NULL,
	"pnl" REAL NOT NULL,
	"profit" REAL NOT NULL,
	"percent" REAL NULL DEFAULT NULL,
	"vol" REAL NOT NULL,
	"volume" REAL NOT NULL,
	"qty" REAL NOT NULL,
	"turnover" REAL NOT NULL,
	"commission" REAL NOT NULL,
	"funding" REAL NULL DEFAULT NULL,
	"deposit" REAL NULL DEFAULT NULL,
	"archive" BOOLEAN NOT NULL DEFAULT false,
	CONSTRAINT "FK_trades_keys" FOREIGN KEY ("kid") REFERENCES "keys" ("id") ON UPDATE NO ACTION ON DELETE CASCADE
)
;
COMMENT ON COLUMN "trades"."id" IS '';
COMMENT ON COLUMN "trades"."uid" IS '';
COMMENT ON COLUMN "trades"."kid" IS '';
COMMENT ON COLUMN "trades"."eid" IS '';
COMMENT ON COLUMN "trades"."symbol" IS '';
COMMENT ON COLUMN "trades"."category" IS '';
COMMENT ON COLUMN "trades"."description" IS '';
COMMENT ON COLUMN "trades"."tags" IS '';
COMMENT ON COLUMN "trades"."entry_time" IS '';
COMMENT ON COLUMN "trades"."exit_time" IS '';
COMMENT ON COLUMN "trades"."long" IS '';
COMMENT ON COLUMN "trades"."leverage" IS '';
COMMENT ON COLUMN "trades"."mfe" IS '';
COMMENT ON COLUMN "trades"."mae" IS '';
COMMENT ON COLUMN "trades"."duration" IS '';
COMMENT ON COLUMN "trades"."entry_price" IS '';
COMMENT ON COLUMN "trades"."exit_price" IS '';
COMMENT ON COLUMN "trades"."price" IS '';
COMMENT ON COLUMN "trades"."pnl" IS '';
COMMENT ON COLUMN "trades"."profit" IS '';
COMMENT ON COLUMN "trades"."percent" IS '';
COMMENT ON COLUMN "trades"."vol" IS '';
COMMENT ON COLUMN "trades"."volume" IS '';
COMMENT ON COLUMN "trades"."qty" IS '';
COMMENT ON COLUMN "trades"."turnover" IS '';
COMMENT ON COLUMN "trades"."commission" IS '';
COMMENT ON COLUMN "trades"."funding" IS '';
COMMENT ON COLUMN "trades"."deposit" IS '';
COMMENT ON COLUMN "trades"."archive" IS '';
CREATE INDEX "trades_entry_time_idx" ON "trades" ("entry_time");


CREATE TABLE trades (
  	"id" SERIAL NOT NULL,
	"uid" INTEGER NOT NULL,
	"kid" INTEGER NOT NULL,
	"eid" SMALLINT NOT NULL,
	"symbol" TEXT NOT NULL,
	"category" TEXT NULL DEFAULT NULL,
	"description" TEXT NULL DEFAULT NULL,
	"tags" JSONB NULL DEFAULT NULL,
	"entry_time" BIGINT NOT NULL,
	"exit_time" BIGINT NOT NULL,
	"long" BOOLEAN NOT NULL,
	"leverage" REAL NULL DEFAULT NULL,
	"mfe" REAL NOT NULL,
	"mae" REAL NULL DEFAULT NULL,
	"duration" INTEGER NOT NULL,
	"entry_price" REAL NOT NULL,
	"exit_price" REAL NOT NULL,
	"price" REAL NOT NULL,
	"pnl" REAL NOT NULL,
	"profit" REAL NOT NULL,
	"percent" REAL NULL DEFAULT NULL,
	"vol" REAL NOT NULL,
	"volume" REAL NOT NULL,
	"qty" REAL NOT NULL,
	"turnover" REAL NOT NULL,
	"commission" REAL NOT NULL,
	"funding" REAL NULL DEFAULT NULL,
	"deposit" REAL NULL DEFAULT NULL,
	"archive" BOOLEAN NOT NULL DEFAULT false,
) WITH (
  tsdb.hypertable,
  tsdb.partition_column = 'entry_time'
);

CREATE TABLE keys (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
);
