export type CategoryId =
  | 'all'
  | 'cookware'
  | 'serving'
  | 'appliances'
  | 'utensils'
  | 'organizers';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام کالاهای منتخب خانه و آشپزخانه در فروشگاه اکسیر',
  },
  {
    id: 'cookware',
    title: 'ظروف پخت‌وپز',
    shortTitle: 'پخت‌وپز',
    description: 'سرویس قابلمه گرانیتی، تابه‌های نچسب و قابلمه‌های چدن لعاب‌دار',
  },
  {
    id: 'serving',
    title: 'ظروف پذیرایی',
    shortTitle: 'پذیرایی',
    description: 'سرویس غذاخوری سرامیکی، ظروف سرو و ست‌های چای و دمنوش',
  },
  {
    id: 'appliances',
    title: 'تجهیزات برقی آشپزخانه',
    shortTitle: 'تجهیزات برقی',
    description: 'کتری برقی، اسپرسوساز خانگی و تجهیزات کاربردی روی کابینت',
  },
  {
    id: 'utensils',
    title: 'ابزار آشپزی و آماده‌سازی',
    shortTitle: 'ابزار آشپزی',
    description: 'سرویس چاقو، کفگیر و ملاقه و تخته‌های برش چوبی و بهداشتی',
  },
  {
    id: 'organizers',
    title: 'لوازم نظم‌دهنده',
    shortTitle: 'نظم‌دهنده',
    description: 'بانکه‌های شیشه‌ای درپوش بامبو، استند ادویه و ظروف نگهداری',
  },
];
