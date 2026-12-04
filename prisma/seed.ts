import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { hash } from "bcryptjs";

import { isValidIranianNationalCode } from "../src/features/auth/schemas/national-code";
import { PrismaClient } from "../src/generated/prisma/client";
import { seedArticles } from "./seed-data/articles";

const DEMO_NATIONAL_CODE = "1330011104";
const DEMO_PASSWORD = "password";
const SALT_ROUNDS = 12;

const reminderCategories = [
  { slug: "pill", label: "دارو", icon: "pill", tone: "blue", sortOrder: 1 },
  {
    slug: "activity",
    label: "فعالیت",
    icon: "walking",
    tone: "green",
    sortOrder: 2,
  },
  {
    slug: "nutrition",
    label: "آب / تغذیه",
    icon: "water",
    tone: "orange",
    sortOrder: 3,
  },
];

const articleCategories = [
  {
    slug: "physical",
    label: "بعد جسمی",
    icon: "muscle",
    tone: "green",
    sortOrder: 1,
  },
  {
    slug: "social",
    label: "بعد اجتماعی",
    icon: "users",
    tone: "blue",
    sortOrder: 2,
  },
  {
    slug: "mental",
    label: "بعد روانی",
    icon: "brain",
    tone: "purple",
    sortOrder: 3,
  },
  {
    slug: "spiritual",
    label: "بعد معنوی",
    icon: "flower",
    tone: "info",
    sortOrder: 4,
  },
];

async function main() {
  if (!isValidIranianNationalCode(DEMO_NATIONAL_CODE)) {
    throw new Error("The demo national code is invalid.");
  }

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set. Add it to .env first.");
  }

  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString }),
  });

  try {
    await prisma.user.upsert({
      where: { nationalCode: DEMO_NATIONAL_CODE },
      update: {},
      create: {
        fullName: "سالمند نمونه",
        nationalCode: DEMO_NATIONAL_CODE,
        password: await hash(DEMO_PASSWORD, SALT_ROUNDS),
        age: 68,
        gender: "female",
        cancerType: "breast",
        treatmentStage: "active",
        phone: "09120000000",
        address: "تهران",
      },
    });

    for (const category of reminderCategories) {
      await prisma.reminderCategory.upsert({
        where: { slug: category.slug },
        update: category,
        create: category,
      });
    }

    for (const category of articleCategories) {
      await prisma.articleCategory.upsert({
        where: { slug: category.slug },
        update: category,
        create: category,
      });
    }

    for (const article of seedArticles) {
      const data = {
        title: article.title,
        excerpt: article.excerpt,
        category: { connect: { slug: article.category } },
        readMinutes: article.readMinutes,
        content: article.content,
        keyPoints: article.keyPoints,
        coverImage: article.coverImage,
        isPublished: true,
        sortOrder: article.sortOrder,
      };

      await prisma.article.upsert({
        where: { slug: article.slug },
        update: data,
        create: { slug: article.slug, ...data },
      });
    }

    console.log(`Demo user ready: ${DEMO_NATIONAL_CODE} / ${DEMO_PASSWORD}`);
    console.log(
      `Seeded ${reminderCategories.length} reminder categories, ${articleCategories.length} article categories and ${seedArticles.length} articles.`,
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
