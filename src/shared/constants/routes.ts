export const ROUTES = {
  root: "/",
  home: "/dashboard",
  login: "/login",
  signup: "/signup",
  symptoms: "/dashboard/symptoms",
  reminders: "/dashboard/reminders",
  education: "/dashboard/education",
  profile: "/dashboard/profile",
  emergency: "/dashboard/emergency",
} as const;

export function articleHref(slug: string): string {
  return `${ROUTES.education}/${encodeURIComponent(slug)}`;
}
