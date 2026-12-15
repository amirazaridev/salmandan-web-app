import type { Answers } from "@/features/symptoms/domain/questions";
import type { SymptomPoint } from "@/features/symptoms/domain/summary";

export type SymptomRecordDTO = {
  id: number;
  date: string;
  answers: Record<string, string>;
  pain: number | null;
  fatigue: number | null;
  nausea: number | null;
  safetyFlag: boolean;
};

export type TodaySymptoms = {
  record: SymptomRecordDTO | null;
  answers: Answers;
};

export type SymptomsSummary = {
  weekly: SymptomPoint[];
  monthly: SymptomPoint[];
  today: {
    recorded: boolean;
    progress: number;
    safetyFlag: boolean;
  };
};
