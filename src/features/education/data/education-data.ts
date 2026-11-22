import type { ComponentProps } from "react";
import type { HugeiconsIcon } from "@hugeicons/react";
import {
  BodyPartMuscleIcon,
  BrainIcon,
  FlowerIcon,
  HeartCheckIcon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";

type IconData = ComponentProps<typeof HugeiconsIcon>["icon"];

export type ArticleCategoryId = "physical" | "social" | "mental" | "spiritual";
export type EducationCategoryId = "all" | ArticleCategoryId;

export type EducationCategory = {
  id: EducationCategoryId;
  label: string;
  icon: IconData;
};

export type ArticleCategory = EducationCategory & {
  badgeClassName: string;
  placeholderClassName: string;
};

export type EducationArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: ArticleCategoryId;
  readMinutes: number;
  progress: number;
  /** Absolute path from the API, e.g. /images/education/zisti.png */
  coverImage?: string;
  content: string[];
  keyPoints: string[];
};

export const educationCategories: EducationCategory[] = [
  { id: "all", label: "همه مقالات", icon: HeartCheckIcon },
  { id: "physical", label: "بعد جسمی", icon: BodyPartMuscleIcon },
  { id: "social", label: "بعد اجتماعی", icon: UserGroupIcon },
  { id: "mental", label: "بعد روانی", icon: BrainIcon },
  { id: "spiritual", label: "بعد معنوی", icon: FlowerIcon },
];

export const articleCategories: Record<ArticleCategoryId, ArticleCategory> = {
  physical: {
    id: "physical",
    label: "بعد جسمی",
    icon: BodyPartMuscleIcon,
    badgeClassName: "bg-success-soft text-success",
    placeholderClassName:
      "from-success-soft via-success/10 to-success/35 text-success",
  },
  social: {
    id: "social",
    label: "بعد اجتماعی",
    icon: UserGroupIcon,
    badgeClassName: "bg-primary-soft text-primary-800",
    placeholderClassName:
      "from-primary-50 via-primary-100 to-primary-300/80 text-primary-600",
  },
  mental: {
    id: "mental",
    label: "بعد روانی",
    icon: BrainIcon,
    badgeClassName: "bg-purple-soft text-purple",
    placeholderClassName:
      "from-purple-soft via-purple/10 to-purple/35 text-purple",
  },
  spiritual: {
    id: "spiritual",
    label: "بعد معنوی",
    icon: FlowerIcon,
    badgeClassName: "bg-info-soft text-info",
    placeholderClassName: "from-info-soft via-info/15 to-info/40 text-info",
  },
};

export const educationArticles: EducationArticle[] = [
  {
    slug: "role-of-spirituality",
    title: "نقش معنویت و آرامش در دوران سرطان",
    excerpt: "معنویت می‌تواند در روزهای سخت درمان، منبعی از امید و آرامش باشد.",
    category: "spiritual",
    readMinutes: 10,
    progress: 80,
    content: [
      "تجربه سرطان فقط جسمی نیست؛ می‌تواند احساسات و باورهای عمیق انسان را هم درگیر کند. بسیاری از بیماران در این مسیر به معنویت به‌عنوان منبعی از آرامش و امید پناه می‌برند.",
      "معنویت لزوماً به معنای انجام مناسک خاص نیست. می‌تواند در قالب دعا، تفکر، ارتباط با طبیعت، نوشتن تجربه‌ها یا گفت‌وگو با فردی مورد اعتماد شکل بگیرد. مهم این است که مسیری برای معنا دادن به این تجربه پیدا کنید.",
      "پژوهش‌ها نشان می‌دهد بیمارانی که احساس معنا و هدف دارند، اضطراب کمتری تجربه می‌کنند و بهتر می‌توانند با عوارض درمان کنار بیایند. این آرامش درونی به خواب بهتر، اشتها و روابط اجتماعی هم کمک می‌کند.",
      "اگر احساس می‌کنید در این مسیر تنها هستید، صحبت با مشاور یا همراهی گروه‌های حمایتی می‌تواند کمک‌کننده باشد. معنویت امری شخصی است؛ آنچه برای شما آرامش می‌آورد، مهم‌ترین است.",
    ],
    keyPoints: [
      "هر روز چند دقیقه برای دعا، تفکر یا تمرین ذهن‌آگاهی وقت بگذارید.",
      "احساسات خود را بنویسید یا با فردی مورد اعتماد در میان بگذارید.",
      "از همراهی گروه‌های حمایتی و مشاوران بهره بگیرید.",
    ],
  },
  {
    slug: "social-relationships",
    title: "تقویت روابط اجتماعی در دوران سالمندی",
    excerpt:
      "ارتباط با خانواده، دوستان و همسایه‌ها از انزوا و افت روحیه جلوگیری می‌کند.",
    category: "social",
    readMinutes: 12,
    progress: 70,
    content: [
      "دوران سالمندی می‌تواند با کاهش ارتباطات اجتماعی همراه شود؛ بازنشستگی، دور شدن فرزندان و محدودیت‌های جسمی از جمله عواملی هستند که خطر انزوا را افزایش می‌دهند.",
      "ارتباط اجتماعی سالم فقط به دیدارهای خانوادگی محدود نمی‌شود. گفت‌وگوی تلفنی کوتاه، حضور در کلاس‌های محلی، پیاده‌روی گروهی یا حتی هم‌صحبتی با همسایه می‌تواند حس تعلق را حفظ کند.",
      "در دوران بیماری، حفظ این ارتباط‌ها سخت‌تر می‌شود. برنامه‌ریزی ساده برای یک تماس هفتگی یا یک قرار کوتاه، بار احساسی بیماری را سبک‌تر می‌کند.",
      "اگر فردی در خانواده یا محله شما تنهاست، پیش‌قدم شدن برای یک احوال‌پرسی می‌تواند برای هر دو طرف ارزشمند باشد. روابط اجتماعی مانند عضله‌ای است که با تمرین کوچک و پیوسته قوی می‌ماند.",
    ],
    keyPoints: [
      "در تقویم خود یک تماس یا دیدار ثابت هفتگی بگذارید.",
      "به گروه‌ها یا کلاس‌های محلی نزدیک محل زندگی بپیوندید.",
      "در گفت‌وگوها از شنیدن فعال استفاده کنید و نگرانی‌ها را به اشتراک بگذارید.",
    ],
  },
  {
    slug: "stress-management",
    title: "مدیریت استرس و اضطراب در سالمندان",
    excerpt:
      "با تمرین‌های ساده تنفس و برنامه‌ریزی روزانه، اضطراب را قابل مدیریت کنید.",
    category: "mental",
    readMinutes: 15,
    progress: 50,
    content: [
      "اضطراب در سالمندان می‌تواند به شکل نگرانی مداوم، بی‌قراری، اختلال خواب یا خستگی ظاهر شود. گاهی این علائم با بیماری‌های جسمی اشتباه گرفته می‌شوند.",
      "یکی از مؤثرترین راه‌ها، تمرین تنفس آرام است: چهار ثانیه دم، شش ثانیه بازدم و تکرار به مدت پنج دقیقه. این تمرین سیستم عصبی را آرام و ضربان قلب را منظم‌تر می‌کند.",
      "نوشتن نگرانی‌ها روی کاغذ و تقسیم آن‌ها به «قابل حل» و «غیرقابل حل» کمک می‌کند ذهن از چرخه تکرار خارج شود. برای موارد قابل حل، یک قدم کوچک و مشخص بردارید.",
      "خواب منظم، فعالیت بدنی سبک و دوری از اخبار پرتنش در ساعات شب اثر چشمگیری در کاهش اضطراب دارند. اگر اضطراب بیش از دو هفته ادامه داشت، با پزشک یا روان‌شناس مشورت کنید.",
    ],
    keyPoints: [
      "روزی پنج دقیقه تمرین تنفس آرام انجام دهید.",
      "نگرانی‌ها را بنویسید و برای هر کدام یک قدم عملی تعیین کنید.",
      "خواب منظم و پیاده‌روی روزانه را در برنامه بگنجانید.",
    ],
  },
  {
    slug: "healthy-nutrition",
    title: "تغذیه سالم و اصول آن در دوران سرطان",
    excerpt:
      "انتخاب‌های غذایی ساده می‌تواند انرژی و مقاومت بدن را در طول درمان حفظ کند.",
    category: "physical",
    readMinutes: 14,
    progress: 75,
    content: [
      "در طول درمان سرطان، بدن به انرژی و مواد مغذی بیشتری نیاز دارد. کاهش اشتها، تهوع یا تغییر حس چشایی می‌تواند تغذیه را چالش‌برانگیز کند.",
      "تقسیم وعده‌های غذایی به چند وعده کوچک و کم‌حجم، بهتر از سه وعده سنگین تحمل می‌شود. پروتئین کافی در هر وعده به حفظ عضلات و ترمیم بافت‌ها کمک می‌کند.",
      "میوه‌ها و سبزیجات تازه، غلات کامل و منابع پروتئین کم‌چرب مانند مرغ، ماهی، حبوبات و لبنیات پایه یک رژیم متعادل هستند. مصرف آب کافی نیز در پیشگیری از خستگی مؤثر است.",
      "قبل از شروع هر مکمل یا رژیم خاص، با پزشک معالج یا متخصص تغذیه مشورت کنید؛ برخی مکمل‌ها می‌توانند با داروهای درمان تداخل داشته باشند.",
    ],
    keyPoints: [
      "وعده‌های کوچک و مکرر را جایگزین وعده‌های سنگین کنید.",
      "در هر وعده یک منبع پروتئین قرار دهید.",
      "مصرف آب را در طول روز پخش کنید و از مکمل خودسرانه پرهیز کنید.",
    ],
  },
];

export const readingSummary = {
  title: "پیشرفت مطالعه شما",
  percent: 60,
  readCount: 5,
  totalCount: 8,
  totalTime: "۲ ساعت و ۱۵ دقیقه",
};

export const studyTip =
  "با مطالعه این مقالات، قدمی بزرگ در مسیر سلامت و زندگی بهتر بردارید.";

export function getArticleBySlug(slug: string) {
  return educationArticles.find((article) => article.slug === slug);
}
