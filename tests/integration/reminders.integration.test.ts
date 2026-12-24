import { afterEach, describe, expect, it } from "vitest";

import {
  createReminderSeries,
  deleteReminder,
  listRemindersForDate,
  updateReminder,
} from "@/features/reminders/server/reminder.repository";
import { prisma } from "@/server/db/prisma";

import { makeNationalCode, uniqueSlug } from "./helpers";

const createdUserIds: number[] = [];
const createdCategorySlugs: string[] = [];

async function createUser() {
  const user = await prisma.user.create({
    data: {
      fullName: "کاربر یادآور",
      nationalCode: makeNationalCode(),
      password: "not-used-in-integration-test",
    },
  });
  createdUserIds.push(user.id);
  return user;
}

async function createReminderCategory() {
  const slug = uniqueSlug("rem");
  createdCategorySlugs.push(slug);

  return prisma.reminderCategory.create({
    data: {
      slug,
      label: "آزمون",
      icon: "pill",
      tone: "blue",
    },
  });
}

afterEach(async () => {
  if (createdUserIds.length > 0) {
    await prisma.user.deleteMany({
      where: { id: { in: createdUserIds.splice(0) } },
    });
  }

  if (createdCategorySlugs.length > 0) {
    await prisma.reminderCategory.deleteMany({
      where: { slug: { in: createdCategorySlugs.splice(0) } },
    });
  }
});

describe("reminder repository integration", () => {
  it("creates, lists, updates, and deletes a reminder series", async () => {
    const user = await createUser();
    const category = await createReminderCategory();

    const created = await createReminderSeries(
      user.id,
      {
        category: category.slug,
        title: "قرص صبح",
        description: "بعد از صبحانه",
        date: "2026-12-10",
        time: "08:30",
        period: "morning",
      },
      ["2026-12-10", "2026-12-11"],
    );

    expect(created.ok).toBe(true);
    if (!created.ok) return;
    expect(created.items).toHaveLength(2);
    expect(created.items[0].reminder).toMatchObject({
      category: category.slug,
      title: "قرص صبح",
      description: "بعد از صبحانه",
      time: "08:30",
      done: false,
    });

    const dayItems = await listRemindersForDate(user.id, "2026-12-10");
    expect(dayItems).toHaveLength(1);
    const reminderId = dayItems[0].id;

    const updated = await updateReminder(user.id, reminderId, {
      title: "قرص شب",
      time: "21:00",
      done: true,
      description: "",
    });
    expect(updated.ok).toBe(true);
    if (updated.ok) {
      expect(updated.reminder).toMatchObject({
        id: reminderId,
        title: "قرص شب",
        time: "21:00",
        done: true,
        description: "",
      });
    }

    expect(await deleteReminder(user.id, reminderId)).toBe(true);
    expect(await deleteReminder(user.id, reminderId)).toBe(false);
    expect(await listRemindersForDate(user.id, "2026-12-10")).toEqual([]);
  });

  it("rejects a missing category", async () => {
    const user = await createUser();

    const created = await createReminderSeries(
      user.id,
      {
        category: "missing-category",
        title: "برنامه",
        date: "2026-12-10",
        time: "08:00",
        period: "morning",
      },
      ["2026-12-10"],
    );

    expect(created).toEqual({ ok: false, reason: "invalidCategory" });
  });

  it("prevents another user from updating or deleting a reminder", async () => {
    const owner = await createUser();
    const otherUser = await createUser();
    const category = await createReminderCategory();

    const created = await createReminderSeries(
      owner.id,
      {
        category: category.slug,
        title: "قرص صبح",
        date: "2026-12-12",
        time: "08:00",
        period: "morning",
      },
      ["2026-12-12"],
    );
    expect(created.ok).toBe(true);
    if (!created.ok) return;
    const reminderId = created.items[0].reminder.id;

    expect(
      await updateReminder(otherUser.id, reminderId, { title: "تغییر غیرمجاز" }),
    ).toEqual({ ok: false, reason: "notFound" });
    expect(await deleteReminder(otherUser.id, reminderId)).toBe(false);

    const stillThere = await listRemindersForDate(owner.id, "2026-12-12");
    expect(stillThere).toHaveLength(1);
    expect(stillThere[0].title).toBe("قرص صبح");
  });
});
