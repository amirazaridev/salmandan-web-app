import {
  BookOpen01Icon,
  Home01Icon,
  Notification03Icon,
  Pulse01Icon,
  UserCircleIcon,
} from "@hugeicons/core-free-icons";

export const navItems = [
  { label: "حال امروز", href: "/dashboard/symptoms", icon: Pulse01Icon },
  { label: "آموزشها", href: "/dashboard/education", icon: BookOpen01Icon },
  { label: "خانه", href: "/dashboard", icon: Home01Icon },
  {
    label: "برنامه من",
    href: "/dashboard/reminders",
    icon: Notification03Icon,
  },
  { label: "پروفایل", href: "/dashboard/profile", icon: UserCircleIcon },
] as const;

export const HOME_HREF = "/dashboard";

export const LOGIN_HREF = "/login";
