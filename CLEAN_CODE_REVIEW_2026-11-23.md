# گزارش بررسی Clean Code — سامانه خودمراقبتی

**تاریخ:** ۲۳ نوامبر ۲۰۲۶  
**محدوده:** تمام فایلهای `src` (۱۲۶ فایل، حدود ۹٬۲۰۰ خط) + تنظیمات Next/TS/ESLint/Docker  
**روش:** بررسی خواندنی (read-only). هیچ خطی از کد تغییر نکردهام.  
`npx eslint . --quiet` و `npx tsc --noEmit --incremental false` هر دو بدون خطااند.

> **توجه:** فایل `PROJECT_REVIEW_FA.md` (۲۲ نوامبر) منسوخ است. از آن تاریخ بکاند واقعی، Server Actions و کوکی احراز هویت اضافه شدهاند. مشکلات قدیمی «ورود میانبر»، «ثبتنام بدون ارسال»، «علائم ذخیره نشده» و «متغیر رنگ نمودار» برطرف شدهاند. این گزارش وضعیت کد فعلی را توصیف میکند.

---

## ✅ بهروزرسانی: رفع مشکلات (۲۳ نوامبر)

به درخواست شما موارد **همه P0، P1-1، P1-3، P1-5 و P1-6** رفع شدند. سایر موارد (P1-2، P1-4، P2 و P3) هنوز بازاند.

| مورد | وضعیت | تغییر اعمالشده |
|---|---|---|
| P0-1 | ✅ رفع شد | `takeId` حالا همان `id` برگشتی API است؛ Action مقدار را اعتبارسنجی و encode میکند. |
| P0-2 | ✅ رفع شد | `loginSchema` و `signupSchema` در Server Actionها اجرا میشوند؛ checksum کد ملی اضافه شد. |
| P0-3 | ✅ رفع شد | شماره پرستار از `NEXT_PUBLIC_NURSE_PHONE` خوانده میشود و در نبود مقدار، دکمه مخفی میشود. |
| P1-1 | ✅ رفع شد | `authenticate` و `toFieldErrors` به `shared/lib` منتقل و در سه Action مشترک شدند. |
| P1-3 | ✅ رفع شد | پروفایل فقط هنگام تغییر واقعی داده سرور، state خود را بازنشانی میکند. |
| P1-5 | ✅ رفع شد | کلاسهای grid صفحه خانه و skeleton از یک ثابت مشترک خوانده میشوند. |
| P1-6 | ✅ رفع شد | `title.template` در root layout و عنوان «خانه» فقط در صفحه خانه؛ پسوند تکراری حذف شد. |

**اعتبارسنجی:** `tsc --noEmit`، `eslint` و `npm run build` هر سه پاکاند.

> نکته: چون checksum کد ملی اضافه شد، کد آزمایشی نمایشدادهشده در فرم ورود از `1234567891` به `1234567890` تغییر یافت (تنها کد معتبر الگوریتمی). در صورتی که داده seed بکاند متفاوت است، آن راهنما را متناسب کنید.

---

## ۱. خلاصه

| شاخص                | وضعیت                           |
| ------------------- | ------------------------------- |
| ESLint / TypeScript | پاک (بدون خطا)                  |
| تستها               | وجود ندارد                      |
| CI / GitHub Actions | وجود ندارد                      |
| بکاند و احراز هویت  | متصل                            |
| الگوی معماری        | feature-based منظم              |
| مشکل غالب           | تکرار منطق و چند نقطه خطای داده |

**جمع بندی:** پروژه از یک نمونه رابط به اپلیکیشن متصل به API تبدیل شده و ساختارش قابل دفاع است. آنچه باقی مانده، عمدتاً تکرار کد (DRY)، شخصیتهای زمانی/شناسههای ساختگی و نبود تست است. سه مورد P0 میتوانند منجر به ثبت اشتباه وضعیت دارو، ارسال داده پزشکی بدون اعتبارسنجی سرور و تماس با شماره ساختگی شوند.

### اولویت بندی

| لول    | معنی                                        | تعداد |
| ------ | ------------------------------------------- | ----- |
| **P0** | خطای واقعی/ایمنی؛ قبل از انتشار باید حل شود | ۳     |
| **P1** | کیفیت و نگهداری بالا؛ خطر رگرسیون           | ۶     |
| **P2** | تمیزی کد و بدهی فنی متوسط                   | ۸     |
| **P3** | جزئیات و پیشنهادات کم اهمیت                 | ۴     |

---

## ۲. P0 — بحرانی

### P0-1. ✅ رفع شد — شناسه دارو ساختگی: تغییر وضعیت دارو اشتباه

**محل:** `src/features/reminders/lib/api.ts:38-49` + `actions/toggle-medication.ts:10-21`

```ts
takeId: index + 1,   // src/features/reminders/lib/api.ts:40
```

API در پاسخ خود `id: string` واقعی میدهد (`ApiMedicationItem.id`)، ولی کد آن را دور میاندازد و شماره ردیف آرایه را به عنوان شناسه میسازد. سپس `reminders-planner.tsx:73` همان عدد را به `/medications/{id}/taken` میفرستد. هرگونه تغییر ترتیب، فیلتر یا صفحهبندی در سمت سرور باعث میشود وضعیت **داروی دیگری** تغییر کند. در سامانه سلامت این یک خطای داده بالقوه خطرناک است.

**پیشنهاد:** فیلد `id` سرور را (`number` یا رشته معتبر) مستقیم به `takeId` منتقل کنید و تایپ Action را با آن هماهنگ نمایید.

---

### P0-2. ✅ رفع شد — اعتبارسنجی سمت سرور برای داده حساس وجود نداشت

**محل:** `src/features/auth/actions/register.ts:12-26`، `actions/login.ts:18-23`

`registerAction` تنها تطابق رمزها را بررسی میکند و بقیه فیلدها (کد ملی، سن، جنسیت، نوع سرطان، مرحله درمان) فقط توسط `signupSchema` در مرورگر (`signup-form.tsx:92`) اعتبارسنجی میشوند. Server Action بهصورت مستقیم قابل فراخوانی است و تمام قواعد کلاینت قابل دور زدناند. ورود هم فقط «غیرخالی بودن» را چک میکند؛ regex کد ملی فقط در کلاینت است (`login-form.tsx:35-42`).

**پیشنهاد:** همان Schemaها را در ابتدای Action با `safeParse` اجرا کنید و در صورت شکست، خطاهای فیلد را برگردانید. الگوریتم checksum کد ملی ایرانی را به schema اضافه نمایید.

---

### P0-3. ✅ رفع شد — شماره پرستار اضطراری ساختگی

**محل:** `src/app/dashboard/(secondary)/emergency/page.tsx:19,54`

```ts
const NURSE_PHONE = "tel:+980000000000";
```

در صفحه «کمک فوری» کاربر شمارهای با صفرهای ساختگی را شمارهگیری میکند. در لحظه اضطرار این میتواند موجب اتلاف وقت شود.

**پیشنهاد:** مقدار را از `NEXT_PUBLIC_NURSE_PHONE` بخوانید و در صورت نبودن، دکمه را غیرفعال/مخفی کنید (fail-closed)، نه اینکه عدد آزمایشی نشان دهید.

---

## ۳. P1 — بالا

### P1-1. ✅ رفع شد — تکرار تقریباً کامل Actionهای ورود و ثبتنام

**محل:** `features/auth/actions/login.ts:25-69` و `register.ts:22-73`

هر دو نوع payload یکسان را تعریف میکنند، همان `fetch` را میسازند، همان حلقه تبدیل `errors` را اجرا میکنند، توکن را میگیرند و کوکی را مینویسند. حلقه سوم هم در `profile/actions/update-profile.ts:45-48` تکرار شده است. نتیجه: هر تغییری (مثلاً naming خطاها) باید در سه جا اعمال شود؛ register قبلاً دچار چنین انحرافی هم هست (`password_confirmation` → `passwordConfirmation`).

**پیشنهاد:** یک helper مشترک مثل `authenticate(path, body, fieldMap)` و `toFieldErrors(errors)` در `shared/lib` استخراج کنید.

---

### P1-2. هیچ تست و هیچ CI وجود ندارد

**محل:** `package.json:5-10` (فقط dev/build/start/lint)، عدم وجود `.github/`, `*.test.*`, `vitest.config.*`

توابع خالص حساسی چون `buildSteps`، `isSafetyAnswer`، `withRecordFlags`، `todayInTehran` و `pickSuggestedArticle` بدون پوششاند. خطا در منطق هشدار ایمنی یا_mapping شناسه دارو بهسادگی متوجه کسی نمیشود. Prettier نصب است ولی از طریق اسکریپت قابل اجرا نیست.

**پیشنهاد:** Vitest + Testing Library، اسکریپتهای `typecheck` / `test` / `format:check` و یک workflow ساده `lint → typecheck → test → build`.

---

### P1-3. ✅ رفع شد — وضعیت پروفایل با prop سرور همگام نمیشد

**محل:** `features/profile/components/profile-view.tsx:25-27,51`

```ts
const initial = toProfileValues(user);
const [values, setValues] = useState(initial);
```

`router.refresh()` در خط 51 prop تازه میآورد، ولی state هرگز از آن بهروز نمیشود. بعد از ذخیره یا ویرایش از تب دیگر، رابط کاربری مقادیر قدیمی نشان میدهد.

**پیشنهاد:\\** همگامسازی هنگام تغییر `user` (همان الگویی که remindersplaner استفاده میکند) یا کلیدگذاری مجدد کامپوننت.

---

### P1-4. هک `setTimeout(..., 0)` برای همگامسازی prop به state

**محل:** `features/reminders/components/reminders-planner.tsx:32-41`

`items` در خط 32 از `initial` مقداردهی میشود و بلافاصله در خط 36 با یک timer صفر دوباره همان کار را میکند. این یک راه حل موقتی است که جدایی واقعی state/prop را پنهان میکند. علاوه بر آن، منطق برگشت وضعیت در دو شاخه `if (!result.ok)` و `catch` (خطوط 75-88) کپی شده است.

**پیشنهاد:** لیست را از prop مشتق کنید و تنها تغییرات محلی را در یک نقشه override نگه دارید؛ `revertDone(item)` را استخراج نمایید.

---

### P1-5. ✅ رفع شد — عدم تطابق breakpoint و شبکه صفحه خانه و skeleton

**محل:** `app/dashboard/(main)/page.tsx:47-66` در برابر `shared/skeletons/dashboard-home-skeleton.tsx:16-94`

صفحه از `xl:grid lg:grid-cols-12` استفاده میکند (یعنی تا ۱۲۸۰px شبکه ایجاد نمیشود)، skeleton از `lg:grid lg:grid-cols-12` استفاده میکند. علاوه بر این، ستونبندیها متفاوتاند: صفحه `3/9/6/6` و skeleton `4/8/5/7`.

**پیشنهاد:** breakpointها و مقادیر col-span را در یک ثابت مشترک تعریف کنید و فقط همان را هم در صفحه و هم در skeleton بهکار ببرید.

---

### P1-6. ✅ رفع شد — عنوان «خانه» در سه لایه layout تکرار شده بود

**محل:** `app/dashboard/layout.tsx:5-8`، `(main)/layout.tsx:7-10`، `(secondary)/layout.tsx:5-8`

|                                                                     |                                                                                                                                                                                                                                    |
| ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| هر سه \`title: "خانه                                                | سامانه خودمراقبتی"\` دارند. چون metadata لایه داخلی، بیرونی را override میکند، صفحات «تماس اضطراری» و سایر مسیرهای secondary با عنوان خانه نمایش داده میشوند (با وجود اینکه صفحه emergency عنوان درستی دارد، لایه آن را میپوشاند). |
| **پیشنهاد:** در root layout یکبار \`title: { default, template: "%s | سامانه خودمراقبتی" }\` بگذارید و عنوان «خانه» را فقط در page مربوطه قرار دهید.                                                                                                                                                     |

---

## ۴. P2 — متوسط

**P2-1. تکرار دقیق `todayInTehran()`** — `features/overview/lib/api.ts:32-39` و `features/symptoms/lib/api.ts:36-43` کاملاً یکساناند. علاوه بر آن `symptoms/lib/draft.ts:15-22` از روز محلی مرورگر (`localDayKey`) استفاده میکند، نه Asia/Tehran. سه منبع زمانی برای همان «امروز». پیشنهاد: یک `shared/lib/date.ts`.

**P2-2. ثابتهای تکراری بجای مشتق شدن از داده** — `reminders/lib/api.ts:32-33` (`CATEGORY_IDS`, `PERIODS`)، `education/lib/api.ts:30` (`KNOWN_CATEGORIES`) و شمارش دستی در `reminders-planner.tsx:45-51`. اضافه کردن یک دسته تازه در فایل data، اعتبارسنجی و شمارشها را بههم میزند. پیشنهاد: مشتق از `categories` / `articleCategories`.

**P2-3. تکرار JSX نوار پیشرفت** — `article-detail.tsx:148-160`، `education/article-card.tsx:95-107` و `symptoms-flow.tsx:178-183` همان ساختار `role="progressbar"` را با کلاسهای کمی متفاوت تکرار میکنند. پیشنهاد: کامپوننت `<ProgressBar value label />`.

**P2-4. کد مرده و commentشده** — JSX کامنتشده در `login-form.tsx:170-175` و `signup-form.tsx:259-265`؛ فیلدهای بلااستفاده `token_type` و `user` در تایپ payload خطوط `login.ts:27` / `register.ts:24`؛ `catch { void 0; }` در `symptoms/lib/draft.ts:53,61`؛ کامپوننت `Separator` بدون هیچ مصرفی؛ `className=""` و `suppressHydrationWarning` در `app/layout.tsx:19`. پیشنهاد: حذف یا جایگزینی با کد صریح.

**P2-5. کلاسها و CSS نامعتبر** — `shared/ui/back-button.tsx:23` دارای `calc(var(--sidebar-width)+1.5rem)` است؛ عملگر `+` در CSS باید با فاصله احاطه شود وگرنه اعلامیه نامعتبر است. `shared/ui/logo.tsx:45,63` از `text-md` استفاده میکند که در `globals.css` تعریف نشده، و خط 33 از `==` بهجای `===` استفاده میکند.

**P2-6. دو سیستم توکن رنگ موازی** — `globals.css:5-40` پالت `--color-primary-600` و `--color-success` را تعریف میکند و خطوط 212-235 همان مقادیر را دوباره به عنوان `--primary` / `--chart-*` تعریف میکنند. خط 48 هم `background-color: #eff6ff` سختکد شده که توسط `--background` overriding میشود.

**P2-7. تکرار boilerplate در لایهها** — ده فایل `loading.tsx` تکخطی (`export default function Loading() { return <X Skeleton />; }`) و محافظ احراز هویت `if (!(await getToken())) redirect("/login")` در شش صفحه تکرار شده است. رفتار 401 هم ناهمگون است: برخی Actionها کوکی را پاک و redirect میکنند، `update-progress.ts:52-60` فقط `{ unauthorized: true }` برمیگرداند.

**P2-8. مسیرهای import ناهمگون** — ۱۳ فایل `cn` را مستقیم از `"cn"` میگیرند و بقیه از `@/shared/lib/utils`؛ `dashboard-sidebar.tsx:11-12` و `education-browser.tsx:12` از import نسبی در کنار importهای مطلق استفاده میکنند. علاوه بر آن فایل `README.md` منسوخ است و به `app/page.tsx` و فونت Geist اشاره میکند، در حالی که پروژه از `src/app/page.tsx` و فونت IRANSansX FaNum استفاده میکند.

---

## ۵. P3 — کم اهمیت

1. `next.config.ts:5` آدرسهای IP خصوصی را hardcode کرده و خط ۴ کامنت الگویی `// ... سایر تنظیمات فعلی شما` دارد.
2. `_` نامگذاری ناسازگار: `category-filter` در مقابل `category-filters`؛ غلط املایی رایج «برنامج» در `medication-reminder-card.tsx:69` (باید «برنامه»)؛ نبودن نیمفاصله در «آموزشها».
3. متن alt انگلیسی در سند فارسی: `alt="emergency"` و `alt="shield elderly"` در صفحات emergency و login.
4. `LoginForm` دارای cred آزمایشی `1234567891 / password` است (`login-form.tsx:189-193`)؛ گیت آن فقط با `NODE_ENV` است، پیشنهاد میشود با متغیر محیطی صریح active شود.

---

## ۶. نقاط قوت (حفظ شود)

- ساختار feature-based با جداسازی `data / components / actions / lib / schemas`.
- `apiFetch` / `ApiError` متمرکز با هدر احراز هویت و تایپهای مشخص (`shared/lib/api-server.ts`).
- کوکی `httpOnly` + `sameSite` + `secure` در production (`shared/lib/auth-cookie.ts`).
- محافظ SSRF با allowlist در proxy تصویر (`app/api/images/[...path]/route.ts`).


- `cache()` برای جلوگیری از `/me` تکراری (`shared/lib/current-user.ts`).
- اسکلتونها با `role="status"` / `aria-busy` / `aria-live` و progressbarهای دارای `aria-valuenow`.
- Zod schemaها و نتیجه Action یکدست `{ ok, message, errors }`.
- کامپوننتهای UI مبتنی بر cva با variant و size.

---

## ۷. نقشه اقدام پیشنهادی

| گام | اقدام | لول | وضعیت |
| --- | --- | --- | --- |
| ۱ | استفاده از `id` واقعی دارو بجای `index + 1` | P0 | ✅ انجام شد |
| ۲ | اعتبارسنجی سرور در `loginAction` / `registerAction` + checksum کد ملی | P0 | ✅ انجام شد |
| ۳ | خواندن شماره پرستار از env و رفتار fail-closed | P0 | ✅ انجام شد |
| ۴ | استخراج helper مشترک auth و `toFieldErrors` | P1 | ✅ انجام شد |
| ۵ | اضافه کردن Vitest و CI | P1 | ⬜ باقی مانده |
| ۶ | اصلاح همگامسازی state در پروفایل | P1 | ✅ انجام شد |
| ۷ | یکدستکردن breakpoint/grid صفحه خانه و skeleton | P1 | ✅ انجام شد |
| ۸ | تکمیل `title.template` و حذف metadata تکراری | P1 | ✅ انجام شد |
| ۹ | پاکسازی موارد P2 (تکرارها، کد مرده، CSS و importها) | P2 | ⬜ باقی مانده |
| ۱۰ | موارد P3 و بازنویسی README | P3 | ⬜ باقی مانده |

---

## ۸. وضعیت گیت هنگام بررسی

بررسی بر اساس **محتوای فعلی working tree** انجام شد. در مرحله بررسی (read-only) هیچ کدی تغییر نکردم و تنها فایلی که اضافه شد، همین گزارش بود. در مرحله دوم (پس از درخواست شما)، موارد P0 و P1-1/3/5/6 با حفظ سایر تغییرات ثبتنشده قبلی اعمال شدند. فایلهای جدید: `national-code.ts`، `login.schema.ts`، `form-errors.ts`، `auth-api.ts` و `constants/dashboard-home.ts`.

*پایان گزارش.*
