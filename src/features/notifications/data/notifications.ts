import type { ComponentProps } from "react";
import type { HugeiconsIcon } from "@hugeicons/react";
import {
  BellRingIcon,
  CalendarCheckIcon,
  CheckmarkCircle01Icon,
  GlassWaterIcon,
  PillIcon,
  WalkingIcon,
} from "@hugeicons/core-free-icons";

type Icon = ComponentProps<typeof HugeiconsIcon>["icon"];

export type NotificationTone = "blue" | "green" | "orange" | "purple";

export type NotificationItem = {
  id: string;
  title: string;
  lead: string;
  body: string;
  detail: string;
  time: string;
  read: boolean;
  icon: Icon;
  tone: NotificationTone;
};

export const initialNotifications: NotificationItem[] = [
  {
    id: "pill-evening",
    title: "یادآوری دارو",
    lead: "۳۰ دقیقه تا مصرف دارو",
    body: "قرص شیمیدرمانی - ۱عدد · ساعت ۱۷:۰۰",
    detail:
      "نیم ساعت تا زمان مصرف دارو باقی مانده است. دارو را با آب کافی و طبق توصیه پزشک مصرف کنید.",
    time: "۳۰ دقیقه پیش",
    read: false,
    icon: PillIcon,
    tone: "blue",
  },
  {
    id: "activity-walk",
    title: "یادآوری فعالیت",
    lead: "۲۰ دقیقه تا پیادهروی روزانه",
    body: "پیادهروی ۳۰ دقیقهای · ساعت ۱۱:۰۰",
    detail:
      "برای حفظ انرژی و بهبود خواب، پیادهروی ملایم امروز را فراموش نکنید. در صورت خستگی، مدت آن را کوتاهتر کنید.",
    time: "۱ ساعت پیش",
    read: false,
    icon: WalkingIcon,
    tone: "green",
  },
  {
    id: "nutrition-water",
    title: "یادآوری تغذیه",
    lead: "نوشیدن آب را فراموش نکنید",
    body: "هدف امروز: ۸ لیوان مایعات",
    detail:
      "نوشیدن مایعات به کاهش خستگی و تهوع کمک میکند. سعی کنید در طول روز به تدریج آب بنوشید.",
    time: "۲ ساعت پیش",
    read: false,
    icon: GlassWaterIcon,
    tone: "orange",
  },
  {
    id: "symptom-checkin",
    title: "ثبت علائم امروز",
    lead: "زمان ثبت وضعیت روزانه فرا رسید",
    body: "چند دقیقه زمان برای ثبت حال عمومی و علائم",
    detail:
      "ثبت روزانه علائم به پزشک کمک میکند تغییرات وضعیت شما را بهتر بررسی کند. این کار فقط چند دقیقه طول میکشد.",
    time: "۴ ساعت پیش",
    read: true,
    icon: CheckmarkCircle01Icon,
    tone: "purple",
  },
  {
    id: "visit-reminder",
    title: "ویزیت پیش رو",
    lead: "جلسه پیگیری نزدیک است",
    body: "تاریخ ویزیت را با همراه خود هماهنگ کنید",
    detail:
      "فراموش نکنید لیست داروها و پرسشهای خود را قبل از ویزیت یادداشت کنید تا در جلسه مطرح نمایید.",
    time: "دیروز",
    read: true,
    icon: CalendarCheckIcon,
    tone: "blue",
  },
  {
    id: "pill-morning-done",
    title: "مصرف دارو تکمیل شد",
    lead: "داروی صبحگاهی ثبت شد",
    body: "قرص مکمل · ساعت ۸:۰۰ صبح",
    detail:
      "مصرف داروی صبحگاهی در برنامه امروز علامت خورده است. در صورت بروز هرگونه عارضه با پرستار تماس بگیرید.",
    time: "دیروز",
    read: true,
    icon: PillIcon,
    tone: "green",
  },
  {
    id: "breathing-tip",
    title: "پیام مراقبتی",
    lead: "تمرین تنفسی امشب را انجام دهید",
    body: "۱۰ دقیقه تنفس آرام · ساعت ۲۰:۰۰",
    detail:
      "تنفس آرام و منظم میتواند به کاهش اضطراب و بهتر خوابیدن کمک کند. در جای راحتی بنشینید و به آرامی تنفس کنید.",
    time: "دیروز",
    read: true,
    icon: BellRingIcon,
    tone: "orange",
  },
];
