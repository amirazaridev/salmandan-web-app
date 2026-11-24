import type { Reminder } from "@/features/reminders/data/reminders";
import { formatTimeValue, periodFromHour } from "@/features/reminders/lib/time";
import { shiftDayKey } from "@/shared/lib/date";

// Temporary in-memory data for the «برنامه من» page. The real medications API
// only serves today's items, so other dates are mocked until it supports them.
type MockReminderSeed = {
  category: Reminder["category"];
  title: string;
  description: string;
  hour: number;
  minute: number;
  done?: boolean;
};

type MockReminderDay = {
  offset: number;
  items: MockReminderSeed[];
};

const MOCK_DAYS: MockReminderDay[] = [
  {
    offset: 0,
    items: [
      {
        category: "pill",
        title: "قرص فشار خون",
        description: "یک عدد همراه با آب، بعد از صبحانه",
        hour: 8,
        minute: 0,
        done: true,
      },
      {
        category: "nutrition",
        title: "نوشیدن آب",
        description: "یک لیوان آب ولرم",
        hour: 10,
        minute: 30,
      },
      {
        category: "activity",
        title: "پیاده‌روی سبک",
        description: "۱۵ دقیقه قدم زدن در حیاط یا پارک",
        hour: 17,
        minute: 30,
      },
      {
        category: "pill",
        title: "قرص ویتامین D",
        description: "یک عدد همراه با شام",
        hour: 21,
        minute: 0,
      },
    ],
  },
  {
    offset: -1,
    items: [
      {
        category: "pill",
        title: "قرص قند",
        description: "یک عدد قبل از صبحانه",
        hour: 7,
        minute: 30,
        done: true,
      },
      {
        category: "nutrition",
        title: "میوه صبحگاهی",
        description: "یک سیب یا پرتقال",
        hour: 11,
        minute: 0,
        done: true,
      },
      {
        category: "activity",
        title: "تمرین کشش گردن",
        description: "پنج حرکت آرام نشسته",
        hour: 16,
        minute: 0,
      },
    ],
  },
  {
    offset: -2,
    items: [
      {
        category: "pill",
        title: "قرص کلسترول",
        description: "یک عدد همراه با شام",
        hour: 21,
        minute: 30,
        done: true,
      },
      {
        category: "activity",
        title: "پیاده‌روی کوتاه",
        description: "۱۰ دقیقه راه رفتن آرام",
        hour: 18,
        minute: 0,
      },
    ],
  },
  {
    offset: 1,
    items: [
      {
        category: "pill",
        title: "قرص فشار خون",
        description: "یک عدد همراه با آب، بعد از صبحانه",
        hour: 8,
        minute: 0,
      },
      {
        category: "nutrition",
        title: "آب و میوه",
        description: "یک لیوان آب و یک میوه فصل",
        hour: 12,
        minute: 30,
      },
      {
        category: "activity",
        title: "حرکات کششی",
        description: "۱۰ دقیقه نرمش سبک در خانه",
        hour: 17,
        minute: 0,
      },
    ],
  },
  {
    offset: 3,
    items: [
      {
        category: "pill",
        title: "قطره ویتامین D",
        description: "ده قطره همراه با غذا",
        hour: 9,
        minute: 0,
      },
      {
        category: "nutrition",
        title: "سوپ سبک",
        description: "یک کاسه سوپ گرم و کم‌نمک",
        hour: 19,
        minute: 0,
      },
    ],
  },
  {
    offset: 7,
    items: [
      {
        category: "activity",
        title: "قدم زدن در پارک",
        description: "۲۰ دقیقه پیاده‌روی همراه با استراحت",
        hour: 10,
        minute: 0,
      },
    ],
  },
];

/** Builds a per-day reminder map around `todayKey` from the mock seeds. */
export function buildMockReminders(
  todayKey: string,
): Record<string, Reminder[]> {
  return MOCK_DAYS.reduce<Record<string, Reminder[]>>((result, day) => {
    const dayKey = shiftDayKey(todayKey, day.offset);

    result[dayKey] = day.items.map((seed, index) => {
      const id = `mock-${dayKey}-${index}`;

      return {
        id,
        takeId: id,
        category: seed.category,
        title: seed.title,
        description: seed.description,
        time: formatTimeValue(seed.hour, seed.minute),
        period: periodFromHour(seed.hour),
        done: seed.done ?? false,
      };
    });

    return result;
  }, {});
}
