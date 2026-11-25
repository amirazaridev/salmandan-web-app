# گزارش بررسی جامع پروژه

**تاریخ:** ۲۴ نوامبر ۲۰۲۶  
**محدوده:** تمام فایلهای `src/`، تنظیمات ریشه، `Dockerfile`، `package.json` و مستندات  
**روش:** بررسی ایستا (Static Review) بههمراه اجرای `tsc --noEmit` و `eslint`  
**وضعیت کد:** هیچ فایل منبعی تغییر نکرده است. تنها همین فایل گزارش اضافه شده است.

---

## خلاصه اجرایی

معماری پروژه سالم است: لایه BFF، کوکی HttpOnly، جداسازی `features` / `shared`， پشتیبانی RTL، Skeleton برای تمام مسیرها و اعتبارسنجی Zod از نقاط قوتاند. `tsc` و `eslint` هر دو بدون خطا اجرا میشوند.

با این حال **سه مشکل بحرانی** وجود دارد که قبل از هر انتشار باید حل شوند:

1. **شماره پرستار در صفحه اضطراری آزمایشی است** — خطر جانی بالقوه.
2. **یادآورهای دارو فقط در حافظهاند** — هیچ تغییری ذخیره نمیشود.
3. **دکمه «خروج از حساب» در نوار کناری فقط به `/login` هدایت میشود** — کوکی توکن پاک نمیشود و کاربر عملاً خارج نمیشود.

پس از آن، مهمترین موارد عبارتاند از: اعتبارسنجینکردن ورودیها در Server Action ثبت علائم، الگوی نادرست hydration، بار جاوااسکریپت بالا در صفحه مخصوص سالمندان، و نبود تست خودکار.

| اولویت | تعداد | محور اصلی |
|---|---|---|
| P0 بحرانی | 3 | ایمنی جانی، از دست رفتن داده، احراز هویت |
| P1 بالا | 5 | امنیت ورودی، hydration، عملکرد |
| P2 متوسط | 12 | یکپارچگی، خطاهای لبه، دسترسپذیری |
| P3 پایین | 10 | کد مرده، ثابتهای جادویی، مستندات |

---

## P0 — بحرانی

### P0-1. شماره تماس پرستار جعلی در صفحه اضطراری
**فایل:** `src/app/dashboard/(secondary)/emergency/page.tsx:53`

```tsx
<a href="tel:09121234567">
```

عدد فوق placeholder بهنظر میرسد و مستقیماً تحت عنوان «تماس با پرستار» نمایش داده میشود. کاربر در لحظه اضطرار با شمارهای ناشناخته تماس میگیرد و هیچ تنظیم محیطی برای آن وجود ندارد (تنها `tel:115` معتبر است).

**پیشنهاد:** مقدار را از متغیر محیطی بگیرید، در صورت عدم تنظیم دکمه را مخفی یا پیام مناسب نشان دهید، و شماره نهایی توسط تیم پزشکی تأیید شود.

### P0-2. یادآورها بهطور کامل محلیاند
**فایلها:** `src/features/reminders/components/reminders-planner.tsx:97-162`، `src/features/reminders/actions/toggle-medication.ts:10`، `src/features/reminders/data/mock-reminders.ts:5`

تمام عملیات `handleToggle` / `handleSubmit` / `handleDelete` تنها state داخلی را بهروز میکنند. `toggleMedicationAction` در هیچ جای `src/` فراخوانی نمیشود. `getTodayMedications()` فقط در صفحه خانه مصرف میشود، نه در صفحه «برنامه من». پیام «تغییرات برنامه ذخیره شد» در حالی نمایش داده میشود که هیچ ذخیرهای رخ نداده و شناسه آیتمهای جدید (`local-...`) برای سرور معنایی ندارد.

**پیشنهاد:** قبل از اعمال تغییر اکشن مربوطه را فراخوانی کنید، `pending` را به `ReminderCard` بدهید، در شکست تغییر را برگردانید و پس از موفقیت `router.refresh()` بزنید. تا زمان عدم پشتیبانی API از سایر روزها، ماهیت موقتی دادهها را صادقانه به کاربر نشان دهید.

### P0-3. خروج از حساب در نوار کناری کار نمیکند
**فایل:** `src/shared/layout/dashboard-sidebar.tsx:79-93`

```tsx
<Button asChild variant="secondary">
  <Link href="/login">... خروج از حساب</Link>
</Button>
```

برخلاف `profile-view.tsx` که `logoutAction()` را فراخوانی میکند، این دکمه فقط مسیریابی میشود. کوکی `salmandan_token` پاک نمیشود، بنابراین `redirectIfAuthenticated()` در چیدمان auth کاربر را بلافاصله به `/dashboard` برمیگرداند. نتیجه: دکمه خروج عملاً بیاثر است و نشست کاربر روی دستگاه باقی میماند.

**پیشنهاد:** دکمه را به Server Action مربوطه متصل کنید (همان الگوی `profile-view.tsx`) و سپس `router.replace("/login")` + `router.refresh()` انجام دهید.

---

## P1 — بالا

### P1-1. نبود لیست سفید در Server Action ثبت علائم
**فایل:** `src/features/symptoms/actions/save-symptoms.ts:31-37`

```ts
for (const [key, value] of Object.entries(answers)) {
  if (typeof value === "string" && value.trim() !== "") clean[key] = value;
}
```

مسیر خواندن (`symptoms/lib/api.ts:11`) دارای لیست سفید `knownQuestionIds` است؛ مسیر نوشتن هیچ محدودیتی ندارد: هر کلید دلخواه، هر رشته و هر طولی پذیرفته میشود. `maxLength={500}` تنها سمت کلاینت است.

**پیشنهاد:** اسکیمای Zod مبتنی بر `baseQuestions` / `followUpIdsByBase` بسازید، کلیدهای ناشناخته را رد کنید، مقدار را با گزینههای مجاز بسنجید و طول را محدود کنید.

### P1-2. بهروزرسانی state در بدنه رندر
**فایل:** `src/features/symptoms/components/symptoms-flow.tsx:48-101`

`useSyncExternalStore` تنها برای تشخیص client بودن استفاده شده، سپس `loadDraft()` و پنج `setState` مستقیماً در بدنه کامپوننت اجرا میشوند. خواندن منبع خارجی و نوشتن state هنگام رندر، در Concurrent Rendering / StrictMode الگوی نادرستی است (خواندن تکراری، آپدیتهای دورریختهشده، فلش محتوا).

**پیشنهاد:** تمام بلوک را به `useEffect(..., [])` منتقل و `setHydrated(true)` را در انتها قرار دهید.

### P1-3. بار جاوااسکریپت Recharts در صفحه خانه
**فایلها:** `src/features/overview/components/symptoms-trend-card.tsx:1-14`، `src/shared/ui/chart.tsx:5`

کارت روند علائم با `"use client"` کل کتابخانه `recharts` را استاتیک وارد میکند و در صفحه اصلی dashboard قرار دارد. مخاطب سامانه سالمندان و دستگاههای ضعیفاند؛ این یک بار قابلتوجه است.

**پیشنهاد:** نمودار را با `dynamic(..., { ssr: false })` جدا بارگذاری و فقط Toggleها را بهعنوان جزیره سبک client نگه دارید؛ `import * as` را به named import تبدیل کنید.

### P1-4. ارسال متن کامل مقالات به کلاینت
**فایلها:** `src/app/dashboard/(main)/education/page.tsx:35`، `src/features/education/components/education-browser.tsx:14-18`

نوع `EducationArticle` شامل `content: string[]` و `keyPoints: string[]` است. صفحه لیست تمامarticleها را همراه متن کامل به کامپوننت کلاینت پاس میدهد، در حالی که فقط عنوان، خلاصه، دسته، پیشرفت و کاور رندر میشود.

**پیشنهاد:** نوع `ArticleSummary` بدون متن تعریف و نگاشت سمت سرور انجام دهید؛ محتوا فقط در صفحه جزئیات واکشی شود.

### P1-5. تصاویر بدون بهینهسازی
**فایلها:** `src/features/education/components/article-card.tsx:49`، `src/features/education/components/article-detail.tsx:174`، `src/app/(auth)/layout.tsx:18`

`unoptimized` در کنار `sizes="112px"` باعث میشود `sizes` بیاثر شود و PNG کامل (~۱۰۲۴×۱۰۲۴) برای هر کارت دانلود گردد. تصویر پسزمینه صفحه ورود با `quality={100}` و `priority` بارگذاری میشود. ازآنجاکه `imageProxyUrl` مسیر same-origin میسازد، نیازی به `unoptimized` نیست.

**پیشنهاد:** `unoptimized` را حذف، کیفیت را ۷۵ کنید و `priority` فقط برای تصویر اصلی hero نگه دارید.

### P1-6. واکشی دوگانهarticle
**فایل:** `src/app/dashboard/(main)/education/[slug]/page.tsx:18,37`

`generateMetadata` و کامپوننت صفحه هر دو `/articles/{slug}` را فراخوانی میکنند؛ با `cache: "no-store"` و کوکیها، این دو درخواست اضافی به بکاند است.

**پیشنهاد:** تابع `getArticle(slug)` مشترک را با `cache()` ریاکت بپوشانید تا در یک رندر یکبار اجرا شود.

---

## P2 — متوسط

### P2-1. دسترسی به API خصوصی Zod
**فایل:** `src/features/auth/schemas/signup.schema.ts:35` — `stepTwoSchema._zod.def.shape`. با ارتقای Zod (`^4.6.7`) بهسادگی میشکند و ثبتنام مختل میشود. فیلدها را در `stepTwoFields` جدا تعریف و `.safeExtend(stepTwoFields.shape)` استفاده کنید.

### P2-2. cast دوگانه و تکرار نگاشت مراحل
**فایل:** `src/features/auth/components/signup-form.tsx:47-51, 84-103` — `as unknown as Resolver<SignupValues>` ایمنی تایپ را دور میزند؛ نگاشت field→step دستی تکرار شده و `getStepFields` اصلاً استفاده نمیشود.

### P2-3. خطا در انقضای پیشنویس علائم
**فایلها:** `draft.ts:25`، `symptoms-flow.tsx:108,116` — `savedAt` با `??=` فقط یکبار تنظیم و هرگز بهروز نمیشود؛ پیشنویسی که طولانی ویرایش شده حذف میشود و timestamp آینده هم فیلتر انقضا را دور میزند.

### P2-4. خالی شدن برنامه بعد از نیمهشب
**فایل:** `reminders-planner.tsx:58-68` — هنگام rollover فقط کلید روز تغییر میکند، ولی `itemsByDay` یکبار با روز اولیه مقداردهی شده؛ `itemsByDay[newKey]` برابر `undefined` است.

### P2-5. شناسه تکراری و علامت تکمیل اشتباه
**فایل:** `src/shared/ui/circle-progress.tsx:22,32` — `gradientId` ثابت است (چند نمونه → شناسه تکراری) و پیشفرض `showCheck = true` علامت سبز را حتی در ۰–۹۹٪ نشان میدهد.

### P2-6. محافظت ناکافی در برابر open-redirect
**فایل:** `src/shared/ui/back-button.tsx:13-16` — شرط `startsWith("/") && !startsWith("//")` رشته `/\evil.com` را میپذیرد. وجود `\` را رد و origin را با `new URL(...)` بسنجید.

### P2-7. دو پیادهسازی متفاوت برای جابهجایی تاریخ
**فایلها:** `features/overview/lib/api.ts:33-38` در مقابل `shared/lib/date.ts:32-36` — `shiftDate` از UTC و `shiftDayKey` از منطق Tehran استفاده میکند؛ خطر انحراف یکروزه وجود دارد.

### P2-8. بررسینکردن شکل پاسخ API
**فایلها:** `features/symptoms/lib/api.ts:34-35`، `features/reminders/lib/api.ts:36-38` — `data.find(...)` / `data.items.map(...)` بدون `Array.isArray`؛ پاسخ نامعتبر باعث `TypeError` سرور میشود.

### P2-9. اعتبارسنجی ضعیف پروفایل
**فایل:** `src/features/profile/actions/update-profile.ts:20-31` — ورودی بهصورت `Record<string,string>` پذیرفته و مستقیم به API ارسال میشود؛ هیچ اسکیمای Zod یا محدودیت طول برای `fullName` / `phone` / `address` وجود ندارد.

### P2-10. مسائل دسترسپذیری
**فایلها:** `symptoms-trend-card.tsx:186-190` (`aria-label` روی div بدون `role="img"` و بدون جایگزین متنی)، `reminders-planner.tsx:184-196` (دکمه آیکونی بدون `aria-label`)، `reminder-form.tsx:280-357` (در RTL فیلدها به ترتیب دقیقه : ساعت نمایش داده میشوند).

### P2-11. نبود تست خودکار
**فایل:** `package.json` — نه فریمورک تستی و نه اسکریپت `test` وجود دارد. جریانهای بحرانی کد ملی، ذخیره علائم و هشدار ایمنی بدون پوششاند.

### P2-12. مستندات منسوخ
**فایل:** `README.md` — قالب پیشفرض create-next-app، صحبت از فونت Geist در حالی که پروژه IRANSansX دارد، و هیچ توضیحی درباره `INTERNAL_API_URL`، Docker یا قرارداد API.

---

## P3 — پایین

| # | فایل | موضوع |
|---|---|---|
| P3-1 | `signup-form.tsx:252-258`، `login-form.tsx:161-166` | بلوکهای کامنتشده مرده |
| P3-2 | `signup-steps.tsx:14,31,35,77` | اعداد جادویی `66.666` / `16.666` و `w-1/3` |
| P3-3 | `category-filter.tsx:24-32` | آرایه `items` در هر رندر بازسازی میشود |
| P3-4 | `reminders-planner.tsx:78-92` | شش بار `.filter()` در هر رندر |
| P3-5 | `chart.tsx:98` | `[data-chart=${id}]` بدون نقلقل و رنگ بدون اعتبارسنجی (در حال حاضر فقط ثابت محلی است) |
| P3-6 | `carousel.tsx`، `dialog.tsx` | برچسبهای انگلیسی `Previous slide` / `Next slide` / `Close` |
| P3-7 | `draft.ts:46,54` | `catch { void 0; }` عبارت بدوناثر |
| P3-8 | `app/layout.tsx:23`، `app/page.tsx:67` | `className=""` همره `suppressHydrationWarning`؛ کلاس نامعتبر `mb-` |
| P3-9 | `app/(auth)/layout.tsx:6` | `LayoutProps<"/">` برای چیدمان گروه مسیر اشتباه است |
| P3-10 | `feature-carousel.tsx:38-40` | عنوان «مطالعات مقالات» با توضیح «گزارش سلامت…» ناسازگار است |

کد مرده اضافی: `getStepFields`، `ChartLegend/ChartLegendContent`، `Toggle`، برخی صادرات `avatar.tsx`، `InputGroupTextarea`، `SelectGroup/SelectLabel` و عبارت `position === "popper" && ""` در `select.tsx`.

---

## نکات مثبت

- لایه BFF مناسب: تمام تماسها سمت سرور با توکن از کوکی HttpOnly + `sameSite=lax` + `secure` در production.
- جداسازی `feature` / `shared`، Skeleton برای تمام مسیرها، `Promise.all` در صفحه خانه، `cache()` ریاکت.
- اعتبارسنجی Zod و الگوریتم استاندارد کد ملی با نرمالسازی ارقام فارسی/عربی.
- پروکسی امن تصاویر با لیست سفید مسیر و `Cache-Control` مناسب.
- RTL صریح (`dir="rtl"`, `lang="fa"`) و فونت محلی با `display: swap`.
- Docker standalone با کاربر non-root و جداسازی لایهها.
- **وضعیت فعلی:** `tsc --noEmit --incremental false` و `eslint .` هر دو موفق (بدون خطا).

---

## ترتیب پیشنهادی اقدام

1. **فوراً:** شماره اضطراری، دکمه خروج، و تکلیف یادآورها.
2. **قبل از انتشار بعدی:** اعتبارسنجی سرور علائم، اصلاح hydration، کاهش بار صفحه خانه.
3. **اسپرینت بعد:** موارد P2 و افزودن تستهای واحد.
4. **پاکسازی:** موارد P3، ارتقای Zod و حذف کد مرده.
