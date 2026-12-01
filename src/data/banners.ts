import type { CategoryId } from './categories';

import heroKitchenImg from '../assets/images/hero_exir_kitchen_1796139223003.jpg';
import cookwareImg from '../assets/images/product_cookware_set_1796139223677.jpg';
import kettleImg from '../assets/images/product_electric_kettle_1796139223987.jpg';
import dinnerwareImg from '../assets/images/product_dinnerware_set_1796139225263.jpg';
import knifeSetImg from '../assets/images/product_chef_knives_1796139225550.jpg';
import glassOrganizersImg from '../assets/images/product_glass_organizers_1796139226310.jpg';
import dutchOvenSvg from '../assets/images/product_cast_iron_dutch_oven.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface ShowcaseCollectionItem {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-kitchen-core',
    eyebrow: 'مجموعه منتخب خانه و آشپزخانه اکسیر',
    title: 'آشپزخانه‌ای زیبا، مرتب و کاربردی',
    subtitle:
      'ظروف پخت‌وپز بادوام، سرویس‌های پذیرایی و لوازم نظم‌دهنده — زیبایی، نظم و کارایی در قلب آشپزخانه',
    ctaLabel: 'مشاهده سرویس قابلمه',
    targetProductId: 'exir-cookware-granite-6p',
    image: heroKitchenImg,
    gradientBg: 'from-[#0b213f] via-[#102d54] to-[#0a4c3a]',
  },
  {
    id: 'slide-dowry-table',
    eyebrow: 'چیدمان میز و جهیزیه',
    title: 'ظروف پذیرایی سرامیکی و استون‌ور',
    subtitle:
      'لعاب مات طبیعی، لبه ظریف و ترکیب رنگ آرامش‌بخش برای مهمانی‌های صمیمی و استفاده روزمره خانواده‌ها',
    ctaLabel: 'مشاهده ظروف پذیرایی',
    targetCategory: 'serving',
    image: dinnerwareImg,
    gradientBg: 'from-[#0b213f] via-[#12394a] to-[#0b213f]',
  },
  {
    id: 'slide-pantry-order',
    eyebrow: 'نظم‌دهی و تجهیزات کاربردی',
    title: 'نظم‌دهنده‌های شیشه‌ای و ابزار سرآشپز',
    subtitle:
      'بانکه‌های درپوش بامبو، استندهای ادویه و ست چاقوهای استیل برای آشپزی سریع و کابینت‌های مرتب',
    ctaLabel: 'مشاهده نظم‌دهنده‌ها',
    targetCategory: 'organizers',
    image: glassOrganizersImg,
    gradientBg: 'from-[#0b213f] via-[#0a523c] to-[#0b213f]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-cookware',
    tag: 'پخت‌وپز روزمره',
    title: 'سرویس قابلمه و تابه',
    subtitle: 'پوشش گرانیتی و چدن لعاب‌دار',
    categoryId: 'cookware',
    image: cookwareImg,
    surfaceGradient: 'from-[#0b213f] via-[#13325b] to-[#0e4d41]',
  },
  {
    id: 'quad-serving',
    tag: 'سرو و جهیزیه',
    title: 'ظروف پذیرایی سرامیکی',
    subtitle: 'طراحی مینیمال و لعاب مات',
    categoryId: 'serving',
    image: dinnerwareImg,
    surfaceGradient: 'from-[#0b213f] via-[#143d48] to-[#0a6347]',
  },
  {
    id: 'quad-appliances',
    tag: 'تجهیزات برقی',
    title: 'کتری و قهوه‌ساز خانگی',
    subtitle: 'کنترل دما و بدنه استیل',
    categoryId: 'appliances',
    image: kettleImg,
    surfaceGradient: 'from-[#08192e] via-[#112d52] to-[#1a436d]',
  },
  {
    id: 'quad-organizers',
    tag: 'نظم کابینت',
    title: 'بانکه و نظم‌دهنده‌ها',
    subtitle: 'شیشه بوروسیلیکات و بامبو',
    categoryId: 'organizers',
    image: glassOrganizersImg,
    surfaceGradient: 'from-[#0b213f] via-[#0d4638] to-[#0b213f]',
  },
];

export const SHOWCASE_COLLECTIONS_ROW_1: ShowcaseCollectionItem[] = [
  { id: 'c-granite', name: 'Granite Coat', subtitle: 'ظروف پخت نچسب چندلایه' },
  { id: 'c-castiron', name: 'Cast Iron', subtitle: 'چدن لعاب‌دار مقاوم حرارت' },
  { id: 'c-stoneware', name: 'Stoneware', subtitle: 'سرویس پذیرایی لعاب مات' },
  { id: 'c-borosilicate', name: 'Borosilicate', subtitle: 'بانکه‌های شیشه‌ای هوابند' },
  { id: 'c-bamboo', name: 'Natural Bamboo', subtitle: 'درپوش و تخته‌های چوب بامبو' },
  { id: 'c-forged', name: 'Forged Steel', subtitle: 'چاقوهای فولاد ضدزنگ ۱۸/۱۰' },
];

export const SHOWCASE_COLLECTIONS_ROW_2: ShowcaseCollectionItem[] = [
  { id: 'c-dowry', name: 'Dowry Edit', subtitle: 'چیدمان هماهنگ جهیزیه' },
  { id: 'c-barista', name: 'Home Barista', subtitle: 'کتری برقی و اسپرسو خانگی' },
  { id: 'c-pantry', name: 'Modular Pantry', subtitle: 'نظم‌دهی کشو و یخچال' },
  { id: 'c-walnut', name: 'Walnut Craft', subtitle: 'دسته و پایه چوب گردو' },
  { id: 'c-teatime', name: 'Tea Ceremony', subtitle: 'ظروف سرو چای و دمنوش' },
  { id: 'c-prep', name: 'Chef Prep', subtitle: 'ابزار کاربردی آماده‌سازی' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-cookware',
    title: 'ظروف پخت‌وپز و قابلمه چدن',
    subtitle: 'پخش یکنواخت حرارت برای آشپزی روزانه و مهمانی',
    categoryId: 'cookware',
    image: dutchOvenSvg,
  },
  {
    id: 'spot-utensils',
    title: 'ابزار آشپزی و سرویس چاقو',
    subtitle: 'آماده‌سازی دقیق با تیغه‌های استیل و دسته گردو',
    categoryId: 'utensils',
    image: knifeSetImg,
  },
];
