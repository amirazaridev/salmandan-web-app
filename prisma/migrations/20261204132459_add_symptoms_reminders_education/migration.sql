-- CreateTable
CREATE TABLE "symptom_records" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "record_date" DATE NOT NULL,
    "answers" JSONB NOT NULL,
    "pain" DECIMAL(4,1),
    "fatigue" DECIMAL(4,1),
    "nausea" DECIMAL(4,1),
    "safety_flag" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "symptom_records_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "reminder_categories" (
    "id" SERIAL NOT NULL,
    "slug" VARCHAR(20) NOT NULL,
    "label" VARCHAR(30) NOT NULL,
    "tone" VARCHAR(10) NOT NULL DEFAULT 'blue',
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "reminder_categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "reminders" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "reminder_category_id" INTEGER NOT NULL,
    "title" VARCHAR(60) NOT NULL,
    "description" VARCHAR(200),
    "remind_date" DATE NOT NULL,
    "time" VARCHAR(5) NOT NULL,
    "period" VARCHAR(10) NOT NULL,
    "is_done" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "reminders_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "articles" (
    "id" SERIAL NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "excerpt" TEXT NOT NULL,
    "category" VARCHAR(20) NOT NULL,
    "read_minutes" SMALLINT NOT NULL,
    "content" JSONB NOT NULL,
    "key_points" JSONB NOT NULL,
    "cover_image" TEXT,
    "is_published" BOOLEAN NOT NULL DEFAULT true,
    "sort_order" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "articles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "article_progress" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "article_id" INTEGER NOT NULL,
    "progress" SMALLINT NOT NULL DEFAULT 0,
    "completed_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "article_progress_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "symptom_records_user_id_record_date_key" ON "symptom_records"("user_id", "record_date");

-- CreateIndex
CREATE UNIQUE INDEX "reminder_categories_slug_key" ON "reminder_categories"("slug");

-- CreateIndex
CREATE INDEX "reminders_user_id_remind_date_idx" ON "reminders"("user_id", "remind_date");

-- CreateIndex
CREATE UNIQUE INDEX "articles_slug_key" ON "articles"("slug");

-- CreateIndex
CREATE INDEX "articles_category_idx" ON "articles"("category");

-- CreateIndex
CREATE UNIQUE INDEX "article_progress_user_id_article_id_key" ON "article_progress"("user_id", "article_id");

-- AddForeignKey
ALTER TABLE "symptom_records" ADD CONSTRAINT "symptom_records_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reminders" ADD CONSTRAINT "reminders_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reminders" ADD CONSTRAINT "reminders_reminder_category_id_fkey" FOREIGN KEY ("reminder_category_id") REFERENCES "reminder_categories"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "article_progress" ADD CONSTRAINT "article_progress_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "article_progress" ADD CONSTRAINT "article_progress_article_id_fkey" FOREIGN KEY ("article_id") REFERENCES "articles"("id") ON DELETE CASCADE ON UPDATE CASCADE;
