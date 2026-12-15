import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { CheckmarkCircle01Icon } from "@hugeicons/core-free-icons";

import { Button } from "@/shared/components/ui/button";
import { GlassCard } from "@/shared/components/ui/glass-card";
import type { SymptomRecordDTO } from "@/features/symptoms/domain/types";
import { formatJalaliLong } from "@/shared/lib/date";

import { SafetyNotice } from "./safety-notice";
import { ROUTES } from "@/shared/constants/routes";

type SuccessScreenProps = {
  record: SymptomRecordDTO | null;
  editing?: boolean;
};

function successMessage(
  record: SymptomRecordDTO | null,
  editing: boolean,
): string {
  if (!record) return "از اینکه وضعیت خود را با ما در میان گذاشتید متشکریم.";

  const dateLabel = formatJalaliLong(record.date);

  return editing
    ? `تغییرات علائم تاریخ ${dateLabel} ذخیره شد.`
    : `علائم تاریخ ${dateLabel} در سامانه ذخیره شد.`;
}

export function SuccessScreen({ record, editing = false }: SuccessScreenProps) {
  return (
    <GlassCard glass="card" className="px-4 py-10 text-center">
      <span className="bg-success mx-auto flex size-16 items-center justify-center rounded-full text-white shadow-md ring-4 ring-white/70">
        <HugeiconsIcon
          icon={CheckmarkCircle01Icon}
          className="size-9"
          strokeWidth={1.8}
        />
      </span>

      <h2 className="text-foreground-strong mt-5 text-xl font-bold">
        {editing
          ? "تغییرات علائم امروز ذخیره شد"
          : "پاسخ‌های امروز با موفقیت ثبت شد"}
      </h2>

      <p className="text-subtle-foreground mt-2 text-sm leading-relaxed">
        {successMessage(record, editing)}
      </p>

      {record?.safetyFlag ? (
        <div className="mt-5 text-right">
          <SafetyNotice />
        </div>
      ) : null}

      <Button
        asChild
        variant="primary"
        size="full"
        className="mt-7 h-12 text-sm"
      >
        <Link href={ROUTES.home}>بازگشت به خانه</Link>
      </Button>
    </GlassCard>
  );
}
