import {
  BookOpen01Icon,
  Home01Icon,
  Notification03Icon,
  Pulse01Icon,
  UserCircleIcon,
} from "@hugeicons/core-free-icons";

import { ROUTES } from "@/shared/constants/routes";

export const navItems = [
  { label: "حال امروز", href: ROUTES.symptoms, icon: Pulse01Icon },
  { label: "آموزش‌ها", href: ROUTES.education, icon: BookOpen01Icon },
  { label: "خانه", href: ROUTES.home, icon: Home01Icon },
  {
    label: "برنامه من",
    href: ROUTES.reminders,
    icon: Notification03Icon,
  },
  { label: "پروفایل", href: ROUTES.profile, icon: UserCircleIcon },
] as const;
