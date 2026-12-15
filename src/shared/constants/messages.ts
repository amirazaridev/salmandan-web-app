export const COMMON_MESSAGES = {
  invalidInput: "ورودی‌های وارد شده معتبر نیستند.",
  invalidData: "اطلاعات وارد شده معتبر نیستند.",
  unexpectedError: "خطای غیرمنتظره‌ای رخ داد؛ لطفاً دوباره تلاش کنید.",
} as const;

export const AUTH_MESSAGES = {
  sessionExpired: "نشست شما منقضی شده است. لطفاً دوباره وارد شوید.",
  invalidCredentials: "کد ملی یا رمز عبور نادرست است.",
  loginUnavailable: "ورود در حال حاضر ممکن نیست؛ لطفاً دوباره تلاش کنید.",
  loginSuccess: "ورود با موفقیت انجام شد.",
  duplicateNationalCode: "این کد ملی قبلاً ثبت شده است.",
  passwordMismatch: "تأیید رمز عبور مطابقت ندارد.",
  registerSuccess: "ثبت‌نام با موفقیت انجام شد.",
  logoutFailed: "خروج از حساب انجام نشد.",
} as const;

export const REMINDER_MESSAGES = {
  invalidDate: "تاریخ نامعتبر است.",
  invalidTime: "ساعت معتبری وارد کنید.",
  invalidId: "شناسه برنامه معتبر نیست.",
  invalidForm: "ورودی‌های برنامه معتبر نیستند.",
  invalidCategory: "دسته‌بندی انتخابی معتبر نیست.",
  notFound: "برنامه موردنظر پیدا نشد.",
  nothingToSave: "تغییری برای ذخیره وجود ندارد.",
  created: "برنامه جدید افزوده شد.",
  updated: "تغییرات برنامه ذخیره شد.",
  deleted: "برنامه حذف شد.",
} as const;

export const REMINDER_COPY = {
  subtitle: "سلامت شما، اولویت ماست",
  todayTitle: "برنامه های امروز",
  backToToday: "بازگشت به امروز",
  progressToday: "پیشرفت امروز",
  progressDay: "پیشرفت این روز",
  progressSummary: (done: number, total: number) =>
    `${done} از ${total} برنامه انجام شد`,
  emptyDayTitle: "برنامه‌ای برای این روز ثبت نشده",
  emptyDayDescription:
    "با دکمه افزودن برنامه، اولین برنامه این روز را ثبت کنید.",
  emptyCategoryTitle: "برنامه‌ای در این دسته نیست",
  emptyCategoryDescription:
    "دسته دیگری را انتخاب کنید یا یک برنامه جدید اضافه کنید.",
  emptyPastDayDescription: "امکان افزودن برنامه برای روزهای گذشته وجود ندارد.",
  addReminder: "افزودن برنامه",
  showAllReminders: "نمایش همه برنامه‌ها",
  allCategories: "همه",
  categoryFiltersLabel: "فیلتر دسته‌های برنامه",
  datePickerLabel: "انتخاب روز برنامه",
  previousDay: "روز قبل",
  nextDay: "روز بعد",
  selectedDayLabel: (label: string) => `روز انتخابی: ${label}`,
  editReminder: "ویرایش برنامه",
  deleteReminder: "حذف برنامه",
  reminderOptions: "گزینه‌های برنامه",
  reminderOptionsLabel: (title: string) => `گزینه‌های ${title}`,
  markDone: "علامت انجام شد",
  unmarkDone: "لغو انجام شد",
  markDoneLabel: (title: string) => `علامت‌گذاری ${title} به عنوان انجام‌شده`,
  unmarkDoneLabel: (title: string) => `لغو انجام ${title}`,
  formCreateTitle: "افزودن برنامه",
  formEditTitle: "ویرایش برنامه",
  formCreateDateLabel: "برنامه برای ",
  formEditDateLabel: "تاریخ برنامه: ",
  titleField: "نام برنامه",
  titlePlaceholder: "مثلاً: قرص فشار خون",
  categoryField: "دسته‌بندی برنامه",
  timeField: "زمان انجام برنامه",
  hourField: "ساعت",
  minuteField: "دقیقه",
  timeHint: "ساعت ۰ تا ۲۳ و دقیقه ۰ تا ۵۹",
  rangeField: "بازه ثبت برنامه",
  rangeDay: "فقط امروز",
  rangeDayOther: "فقط همین روز",
  rangeWeek: "یک هفته آینده",
  rangeMonth: "یک ماه آینده",
  rangeHint: (days: number, endLabel: string) =>
    `برای ${days} روز ثبت می‌شود؛ تا ${endLabel}.`,
  descriptionField: "توضیحات",
  descriptionOptional: "(اختیاری)",
  descriptionPlaceholder: "مثلاً: یک قرص بعد از ناهار همراه با آب",
  cancel: "انصراف",
  saveChanges: "ذخیره تغییرات",
  submitReminder: "ثبت برنامه",
  deleteConfirmTitle: "حذف برنامه",
  deleteConfirmDescription: (title: string) =>
    `برنامه «${title}» حذف شود؟ این کار قابل بازگشت نیست.`,
  deleteConfirmAction: "حذف",
} as const;

export const SYMPTOM_MESSAGES = {
  invalidAnswers: "برخی پاسخ‌ها معتبر نیستند.",
  invalidAnswer: "پاسخ انتخاب‌شده معتبر نیست.",
  saved: "علائم امروز ثبت شد.",
  saveFailed: "ثبت علائم با خطا مواجه شد.",
} as const;

export const PROFILE_MESSAGES = {
  saveFailed: "ذخیره پروفایل با خطا مواجه شد.",
  saved: "پروفایل با موفقیت به‌روز شد.",
} as const;

export const EDUCATION_MESSAGES = {
  invalidArticle: "مقاله معتبر نیست.",
  invalidProgress: "پیشرفت باید عدد صحیحی بین ۰ تا ۱۰۰ باشد.",
  notFound: "مقاله موردنظر پیدا نشد.",
  progressSaved: "پیشرفت مطالعه به‌روز شد.",
  saveFailed: "ذخیره پیشرفت با خطا مواجه شد. لطفاً دوباره تلاش کنید.",
} as const;
