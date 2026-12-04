-- CreateTable
CREATE TABLE "article_categories" (
    "id" SERIAL NOT NULL,
    "slug" VARCHAR(20) NOT NULL,
    "label" VARCHAR(30) NOT NULL,
    "icon" VARCHAR(30) NOT NULL,
    "tone" VARCHAR(10) NOT NULL DEFAULT 'blue',
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "article_categories_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "article_categories_slug_key" ON "article_categories"("slug");

-- Seed the categories that existed as hardcoded strings before this migration.
INSERT INTO "article_categories" ("slug", "label", "icon", "tone", "sort_order", "created_at", "updated_at")
VALUES
    ('physical', 'بعد جسمی', 'muscle', 'green', 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('social', 'بعد اجتماعی', 'users', 'blue', 2, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('mental', 'بعد روانی', 'brain', 'purple', 3, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('spiritual', 'بعد معنوی', 'flower', 'info', 4, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT ("slug") DO NOTHING;

-- Keep any unknown legacy category values instead of losing data.
INSERT INTO "article_categories" ("slug", "label", "icon", "tone", "sort_order", "created_at", "updated_at")
SELECT DISTINCT "category", "category", 'default', 'blue', 0, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
FROM "articles"
ON CONFLICT ("slug") DO NOTHING;

-- AlterTable: add the icon name used by the UI.
ALTER TABLE "reminder_categories" ADD COLUMN "icon" VARCHAR(30) NOT NULL DEFAULT 'default';

UPDATE "reminder_categories"
SET "icon" = CASE "slug"
    WHEN 'pill' THEN 'pill'
    WHEN 'activity' THEN 'walking'
    WHEN 'nutrition' THEN 'water'
    ELSE 'default'
END;

-- AlterTable: replace the article category string with a relation.
ALTER TABLE "articles" ADD COLUMN "article_category_id" INTEGER;

UPDATE "articles"
SET "article_category_id" = (
    SELECT "id"
    FROM "article_categories"
    WHERE "article_categories"."slug" = "articles"."category"
);

ALTER TABLE "articles" ALTER COLUMN "article_category_id" SET NOT NULL;

DROP INDEX "articles_category_idx";
ALTER TABLE "articles" DROP COLUMN "category";

-- CreateIndex
CREATE INDEX "articles_article_category_id_idx" ON "articles"("article_category_id");

-- AddForeignKey
ALTER TABLE "articles" ADD CONSTRAINT "articles_article_category_id_fkey" FOREIGN KEY ("article_category_id") REFERENCES "article_categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
