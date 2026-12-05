import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckmarkCircle01Icon,
  Edit02Icon,
  Tick01Icon,
} from "@hugeicons/core-free-icons";

import { Button } from "@/shared/components/ui/button";
import { GlassCard } from "@/shared/components/ui/glass-card";
import { cn } from "@/shared/lib/utils";
import {
  getOptionLabel,
  type Answers,
  type Question,
} from "@/features/symptoms/domain/questions";
import { hasSafetyFlag } from "@/features/symptoms/domain/scoring";
import type { SymptomRecordDTO } from "@/features/symptoms/domain/types";
import { SafetyNotice } from "@/features/symptoms/components/safety-notice";

type SummaryScreenProps = {
  steps: Question[];
  answers: Answers;
  onEdit: () => void;
  onFinal: () => void;
  saving: boolean;
  editing?: boolean;
};

export function SummaryScreen({
  steps,
  answers,
  onEdit,
  onFinal,
  saving,
  editing = false,
}: SummaryScreenProps) {
  const answeredSteps = steps.filter((step) => answers[step.id] != null);
  const safety = hasSafetyFlag(answers);

  return (
    <div className="flex flex-col gap-4">
      <GlassCard glass="card" className="overflow-visible px-4 py-6 sm:px-5">
        <span className="bg-success -mt-11 mb-3 flex size-14 items-center justify-center rounded-full text-white shadow-md ring-4 ring-white/70">
          <HugeiconsIcon
            icon={CheckmarkCircle01Icon}
            className="size-8"
            strokeWidth={1.8}
          />
        </span>

        <h2 className="text-foreground-strong text-xl font-bold">
          {editing ? "ویرایش علائم امروز" : "خلاصه وضعیت امروز"}
        </h2>
        <p className="text-subtle-foreground mt-1 text-sm">
          {editing
            ? "پاسخهای قبلی امروز را میتوانید تغییر دهید:"
            : "پاسخهایی که ثبت کردید:"}
        </p>

        <div className="mt-4 overflow-hidden rounded-2xl border border-white/70 bg-white/60 text-right">
          {answeredSteps.map((step, index) => (
            <div
              key={step.id}
              className={cn(
                "flex items-center justify-between gap-3 px-3 py-2.5 text-sm",
                index > 0 && "border-primary-100/70 border-t",
              )}
            >
              <span className="text-foreground-strong font-semibold">
                {step.title}
              </span>
              <span className="text-primary-700 shrink-0">
                {getOptionLabel(step, answers[step.id])}
              </span>
            </div>
          ))}
        </div>

        <p className="bg-primary-50/85 text-primary-800 mt-4 rounded-2xl px-3 py-2.5 text-xs leading-relaxed">
          {safety
            ? "لطفاً به هشدار ایمنی زیر توجه کنید و در صورت نیاز تماس بگیرید."
            : "وضعیت کلی شما در این روز خوب به نظر میرسد. از ثبت علائم خود متشکریم."}
        </p>
      </GlassCard>

      {safety ? <SafetyNotice /> : null}

      <div className="grid grid-cols-2 gap-3">
        <Button
          type="button"
          variant="secondary"
          size="full"
          onClick={onEdit}
          disabled={saving}
          className="h-12 gap-1.5 text-sm"
        >
          <HugeiconsIcon icon={Edit02Icon} className="size-4" strokeWidth={2} />
          ویرایش پاسخها
        </Button>
        <Button
          type="button"
          variant="primary"
          size="full"
          onClick={onFinal}
          disabled={saving}
          className="h-12 gap-1.5 text-sm"
        >
          <HugeiconsIcon
            icon={Tick01Icon}
            className="size-4"
            strokeWidth={2.5}
          />
          {saving
            ? editing
              ? "در حال ذخیره..."
              : "در حال ثبت..."
            : editing
              ? "ذخیره تغییرات"
              : "ثبت نهایی"}
        </Button>
      </div>
    </div>
  );
}

export function SuccessScreen({
  record,
  editing = false,
}: {
  record: SymptomRecordDTO | null;
  editing?: boolean;
}) {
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
          : "پاسخهای امروز با موفقیت ثبت شد"}
      </h2>
      <p className="text-subtle-foreground mt-2 text-sm leading-relaxed">
        {record
          ? editing
            ? `تغییرات علائم تاریخ ${record.date} ذخیره شد.`
            : `علائم تاریخ ${record.date} در سامانه ذخیره شد.`
          : "از اینکه وضعیت خود را با ما در میان گذاشتید متشکریم."}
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
        <Link href="/dashboard">بازگشت به خانه</Link>
      </Button>
    </GlassCard>
  );
}
