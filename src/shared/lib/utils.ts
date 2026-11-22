import { HOME_HREF } from "../constants/nav-items";

export { cn } from "cn";

export function isNavItemActive(href: string, pathname: string) {
  return href === HOME_HREF ? pathname === href : pathname.startsWith(href);
}
