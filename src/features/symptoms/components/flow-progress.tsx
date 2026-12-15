type FlowProgressProps = {
  questionNumber: number;
  totalQuestions: number;
  percent: number;
};

export function FlowProgress({
  questionNumber,
  totalQuestions,
  percent,
}: FlowProgressProps) {
  const label = `سؤال ${questionNumber} از ${totalQuestions}`;

  return (
    <div className="px-1">
      <div className="text-primary-700 mb-1.5 flex items-center justify-between text-xs font-semibold">
        <span>{label}</span>
        <span>{percent}٪</span>
      </div>

      <div
        role="progressbar"
        aria-label="پیشرفت ثبت علائم"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-valuetext={label}
        className="bg-primary-100/70 rounded-pill h-2 overflow-hidden"
      >
        <div
          className="bg-primary-600 rounded-pill h-full transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>

      <p className="text-subtle-foreground mt-1.5 text-center text-[11px]">
        پاسخ‌هایتان تا ثبت نهایی در همین دستگاه ذخیره می‌شود.
      </p>
    </div>
  );
}
