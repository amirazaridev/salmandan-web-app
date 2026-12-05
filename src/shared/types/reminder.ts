export type CategoryId = string;

export type Period = "صبح" | "ظهر" | "عصر" | "شب";

export type Reminder = {
  id: string;
  category: CategoryId;
  title: string;
  description: string;
  time: string;
  period: Period;
  done: boolean;
};
