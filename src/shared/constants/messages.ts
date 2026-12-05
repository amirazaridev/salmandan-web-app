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
} as const;
