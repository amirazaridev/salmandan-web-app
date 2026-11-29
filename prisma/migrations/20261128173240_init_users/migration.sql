-- CreateTable
CREATE TABLE "users" (
    "id" SERIAL NOT NULL,
    "full_name" TEXT NOT NULL,
    "national_code" VARCHAR(10) NOT NULL,
    "email" TEXT,
    "password" TEXT NOT NULL,
    "age" INTEGER,
    "gender" VARCHAR(10),
    "cancer_type" VARCHAR(20),
    "treatment_stage" VARCHAR(20),
    "phone" VARCHAR(20),
    "address" VARCHAR(500),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_national_code_key" ON "users"("national_code");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");
