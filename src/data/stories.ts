import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'flame'
  | 'utensils'
  | 'coffee'
  | 'chef'
  | 'package'
  | 'sparkles'
  | 'cup'
  | 'layers';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-cookware',
    title: 'پخت‌وپز روزانه',
    icon: 'flame',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'سرویس قابلمه گرانیتی ۶ پارچه اکسیر',
        caption: 'پخش یکنواخت حرارت، درپوش شیشه‌ای مقاوم و دسته‌های استیل مناسب آشپزی روزمره و جهیزیه.',
        accentLabel: 'ظروف پخت‌وپز',
        targetProductId: 'exir-cookware-granite-6p',
        gradientClass: 'from-[#0b213f] via-[#12355b] to-[#08192e]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب رنگ متناسب با دکور آشپزخانه',
        caption: 'امکان بررسی دو رنگ ذغالی مات و بژ شنی و مقایسه موجودی هر نسخه در صفحه محصول.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'exir-cookware-granite-6p',
        gradientClass: 'from-[#0b213f] via-[#0a5740] to-[#08192e]',
      },
    ],
  },
  {
    id: 'story-dinnerware',
    title: 'سرو و پذیرایی',
    icon: 'utensils',
    badge: 'جهیزیه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'سرویس غذاخوری سرامیکی مریم‌گلی و عاجی',
        caption: 'لعاب مات دست‌ساز، لبه ظریف و چیدمان هماهنگ برای میز ناهارخوری و مهمانی‌های خانوادگی.',
        accentLabel: 'ظروف پذیرایی',
        targetProductId: 'exir-stoneware-18p',
        gradientClass: 'from-[#0b213f] via-[#134e4a] to-[#0b213f]',
      },
    ],
  },
  {
    id: 'story-kettle',
    title: 'چای و دمنوش',
    icon: 'coffee',
    slides: [
      {
        id: 'st-3-1',
        headline: 'کتری برقی استیل با کنترل دمای دیجیتال',
        caption: 'تنظیم دقیق دما از ۶۰ تا ۱۰۰ درجه برای دم‌آوری چای، دمنوش و قهوه با بدنه استیل ضدزنگ.',
        accentLabel: 'تجهیزات برقی',
        targetProductId: 'exir-kettle-temp-pro',
        gradientClass: 'from-[#0b213f] via-[#1e3a5f] to-[#09182c]',
      },
    ],
  },
  {
    id: 'story-knives',
    title: 'ابزار سرآشپز',
    icon: 'chef',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-4-1',
        headline: 'ست چاقوی آشپزی با پایه چوب گردو',
        caption: 'تیغه‌های فورج‌شده فولاد ضدزنگ و دسته چوبی خوش‌دست برای برش دقیق و سریع مواد غذایی.',
        accentLabel: 'ابزار آشپزی',
        targetProductId: 'exir-chef-knife-set',
        gradientClass: 'from-[#0b213f] via-[#183446] to-[#09182c]',
      },
    ],
  },
  {
    id: 'story-organizers',
    title: 'نظم کابینت',
    icon: 'package',
    slides: [
      {
        id: 'st-5-1',
        headline: 'ست بانکه‌های شیشه‌ای درپوش بامبو',
        caption: 'نگهداری حبوبات، پاستا، قهوه و خشکبار با واشر سیلیکونی هوابند و چیدمان یکدست در کابینت.',
        accentLabel: 'نظم‌دهنده‌ها',
        targetProductId: 'exir-glass-jars-set',
        gradientClass: 'from-[#0b213f] via-[#0a5740] to-[#08192e]',
      },
    ],
  },
  {
    id: 'story-dutch-oven',
    title: 'قابلمه چدن',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-6-1',
        headline: 'قابلمه چدن لعاب‌دار برای پخت آرام',
        caption: 'حفظ رطوبت و طعم اصیل خورش‌ها و غذاهای تنوری با درب سنگین چدنی و دستگیره برنجی.',
        accentLabel: 'پخت‌وپز حرفه‌ای',
        targetProductId: 'exir-dutch-oven-24',
        gradientClass: 'from-[#0b213f] via-[#1b3152] to-[#08192e]',
      },
    ],
  },
  {
    id: 'story-espresso',
    title: 'اسپرسو خانگی',
    icon: 'cup',
    slides: [
      {
        id: 'st-7-1',
        headline: 'اسپرسوساز نیمه‌اتوماتیک استیل اکسیر',
        caption: 'فشار عصاره‌گیری یکنواخت، نازل بخار برای کف شیر و طراحی جمع‌وجور روی کانتر آشپزخانه.',
        accentLabel: 'کافه‌بار خانگی',
        targetProductId: 'exir-espresso-compact',
        gradientClass: 'from-[#0b213f] via-[#1e293b] to-[#08192e]',
      },
    ],
  },
  {
    id: 'story-spice',
    title: 'استند ادویه',
    icon: 'layers',
    slides: [
      {
        id: 'st-8-1',
        headline: 'استند چرخان ادویه ۱۲ عددی',
        caption: 'دسترسی سریع به ادویه‌ها هنگام آشپزی با شیشه‌های شفاف و درپوش استیل ضدزنگ.',
        accentLabel: 'نظم‌دهی',
        targetProductId: 'exir-spice-rack-12',
        gradientClass: 'from-[#0b213f] via-[#0a6347] to-[#08192e]',
      },
    ],
  },
];
