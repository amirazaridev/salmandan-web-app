import { z } from "zod";

import { MAX_ANSWER_LENGTH } from "@/features/symptoms/domain/questions";

export const symptomAnswersSchema = z.record(
  z.string(),
  z.union([z.string().max(MAX_ANSWER_LENGTH), z.null()]),
);

export type SymptomAnswersInput = z.infer<typeof symptomAnswersSchema>;
