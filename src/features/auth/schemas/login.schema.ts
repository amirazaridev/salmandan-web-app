import { z } from "zod";

import { nationalCodeSchema } from "@/features/auth/schemas/national-code";

export const loginSchema = z.object({
  nationalCode: nationalCodeSchema,
  password: z.string().min(1, "رمز عبور را وارد کنید."),
});

export type LoginValues = z.infer<typeof loginSchema>;
