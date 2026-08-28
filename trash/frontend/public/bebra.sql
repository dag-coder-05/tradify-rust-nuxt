CREATE TABLE "users" (
	"id" SERIAL NOT NULL,
	"name" TEXT NOT NULL,
	"email" TEXT NOT NULL,
	"public" TEXT NULL DEFAULT NULL,
	"password" TEXT NOT NULL,
	"created_at" TIMESTAMP NOT NULL DEFAULT now(),
	PRIMARY KEY ("id"),
	UNIQUE ("email"),
	UNIQUE ("public")
)
;
COMMENT ON COLUMN "users"."id" IS '';
COMMENT ON COLUMN "users"."name" IS '';
COMMENT ON COLUMN "users"."email" IS '';
COMMENT ON COLUMN "users"."public" IS '';
COMMENT ON COLUMN "users"."password" IS '';
COMMENT ON COLUMN "users"."created_at" IS '';

CREATE TABLE "keys" (
	"id" SERIAL NOT NULL,
	"uid" INTEGER NOT NULL,
	"eid" SMALLINT NOT NULL,
	"alias" TEXT NOT NULL,
	"title" TEXT NOT NULL,
	"public" TEXT NOT NULL,
	"secret" TEXT NOT NULL,
	"phrase" TEXT NULL DEFAULT NULL,
	"status" BOOLEAN NOT NULL DEFAULT false,
	"balance" NUMERIC(20,8) NOT NULL,
	"created_at" TIMESTAMP NOT NULL DEFAULT now(),
	PRIMARY KEY ("id")
)
;
COMMENT ON COLUMN "keys"."id" IS '';
COMMENT ON COLUMN "keys"."uid" IS '';
COMMENT ON COLUMN "keys"."eid" IS '';
COMMENT ON COLUMN "keys"."alias" IS '';
COMMENT ON COLUMN "keys"."title" IS '';
COMMENT ON COLUMN "keys"."public" IS '';
COMMENT ON COLUMN "keys"."secret" IS '';
COMMENT ON COLUMN "keys"."phrase" IS '';
COMMENT ON COLUMN "keys"."status" IS '';
COMMENT ON COLUMN "keys"."balance" IS '';
COMMENT ON COLUMN "keys"."created_at" IS '';

CREATE TABLE "trades" (
	"id" SERIAL NOT NULL,
	"uid" INTEGER NOT NULL,
	"kid" INTEGER NOT NULL,
	"eid" SMALLINT NOT NULL,
	"symbol" TEXT NOT NULL,
	"category" TEXT NULL DEFAULT NULL,
	"tags" JSONB NULL DEFAULT NULL,
	"entry_time" BIGINT NOT NULL,
	"exit_time" BIGINT NOT NULL,
	"long" BOOLEAN NOT NULL,
	"leverage" REAL NULL DEFAULT NULL,
	"mpu" REAL NULL DEFAULT NULL,
	"mpp" REAL NULL DEFAULT NULL,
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
	"created_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
	PRIMARY KEY ("id")
)
;
COMMENT ON COLUMN "trades"."id" IS '';
COMMENT ON COLUMN "trades"."uid" IS '';
COMMENT ON COLUMN "trades"."kid" IS '';
COMMENT ON COLUMN "trades"."eid" IS '';
COMMENT ON COLUMN "trades"."symbol" IS '';
COMMENT ON COLUMN "trades"."category" IS '';
COMMENT ON COLUMN "trades"."tags" IS '';
COMMENT ON COLUMN "trades"."entry_time" IS '';
COMMENT ON COLUMN "trades"."exit_time" IS '';
COMMENT ON COLUMN "trades"."long" IS '';
COMMENT ON COLUMN "trades"."leverage" IS '';
COMMENT ON COLUMN "trades"."mpu" IS '';
COMMENT ON COLUMN "trades"."mpp" IS '';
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
COMMENT ON COLUMN "trades"."created_at" IS '';

CREATE TABLE "orders" (
	"kid" INTEGER NOT NULL,
	"time" BIGINT NOT NULL,
	"income" REAL NOT NULL,
	"symbol" TEXT NOT NULL
)
;
COMMENT ON COLUMN "orders"."kid" IS '';
COMMENT ON COLUMN "orders"."time" IS '';
COMMENT ON COLUMN "orders"."income" IS '';
COMMENT ON COLUMN "orders"."symbol" IS '';
