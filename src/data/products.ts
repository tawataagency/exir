import type { CategoryId } from './categories';

import cookwareImg from '../assets/images/product_cookware_set_1796139223677.jpg';
import kettleImg from '../assets/images/product_electric_kettle_1796139223987.jpg';
import dinnerwareImg from '../assets/images/product_dinnerware_set_1796139225263.jpg';
import knifeSetImg from '../assets/images/product_chef_knives_1796139225550.jpg';
import glassOrganizersImg from '../assets/images/product_glass_organizers_1796139226310.jpg';
import dutchOvenSvg from '../assets/images/product_cast_iron_dutch_oven.svg';
import espressoMakerSvg from '../assets/images/product_espresso_maker.svg';
import teaServingSvg from '../assets/images/product_tea_serving_set.svg';
import spiceRackSvg from '../assets/images/product_spice_rack.svg';
import cuttingBoardsSvg from '../assets/images/product_cutting_boards.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'exir-cookware-granite-6p',
    title: 'سرویس قابلمه و تابه گرانیتی اکسیر مدل Nord Cookware',
    englishModel: 'EXiR Nord Granite Set',
    brandName: 'EXiR',
    categoryId: 'cookware',
    categoryLabel: 'ظروف پخت‌وپز',
    image: cookwareImg,
    gallery: [cookwareImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'سرویس پخت‌وپز با پوشش گرانیتی نچسب، درپوش پیرکس سوپاپ‌دار و دسته‌های استیل ارگونومیک.',
    fullDescription:
      'این محصول نمونه برای نمایش انتخاب رنگ و تعداد پارچه سرویس قابلمه در فروشگاه اکسیر طراحی شده است. بدنه آلومینیوم دایکست با کف ضخیم القایی گرما را به‌صورت یکنواخت پخش می‌کند و برای آشپزی روزمره خانواده‌ها و چیدمان جهیزیه گزینه‌ای کاربردی است.',
    variants: [
      {
        id: 'nord-charcoal-6p',
        label: 'ذغالی مات · ۶ پارچه',
        colorName: 'ذغالی مات',
        colorHex: '#272a30',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: 'سرویس ۶ پارچه (۲ قابلمه + ۱ شیرجوش + تابه)',
        price: 7850000,
        originalPrice: 8900000,
        stock: 9,
        image: cookwareImg,
      },
      {
        id: 'nord-sand-6p',
        label: 'بژ شنی · ۶ پارچه',
        colorName: 'بژ شنی',
        colorHex: '#b89f82',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: 'سرویس ۶ پارچه (۲ قابلمه + ۱ شیرجوش + تابه)',
        price: 7950000,
        originalPrice: 8900000,
        stock: 6,
        image: cookwareImg,
      },
      {
        id: 'nord-charcoal-8p',
        label: 'ذغالی مات · ۸ پارچه جهیزیه',
        colorName: 'ذغالی مات',
        colorHex: '#1f2937',
        optionGroupLabel: 'تعداد پارچه',
        optionValue: 'سرویس ۸ پارچه کامل جهیزیه',
        price: 10400000,
        stock: 0,
        image: cookwareImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'آلومینیوم دایکست ضخیم با کف چدنی القایی' },
      { label: 'پوشش داخلی', value: 'گرانیتی چندلایه نچسب فاقد PFOA (نمونه)' },
      { label: 'درب ظروف', value: 'شیشه سکوریت شفاف با حاشیه استیل و دریچه بخار' },
      { label: 'سازگاری با اجاق', value: 'گازی، برقی، سرامیکی و اینداکشن' },
      { label: 'شستشو', value: 'شستشوی آسان دستی با اسفنج نرم' },
    ],
    faqs: [
      {
        question: 'آیا این سرویس برای اجاق‌های القایی (اینداکشن) مناسب است؟',
        answer: 'در مشخصات نمونه این مدل، کف ظروف دارای صفحه استیل مغناطیسی برای انتقال حرارت روی اجاق‌های گازی و القایی است.',
      },
      {
        question: 'تفاوت نسخه ۶ پارچه و ۸ پارچه در چیست؟',
        answer: 'نسخه ۸ پارچه علاوه بر دو قابلمه و شیرجوش، یک تابه دوطرفه/عمیق بزرگ‌تر مناسب مهمانی و چیدمان جهیزیه دارد.',
      },
    ],
  },
  {
    id: 'exir-kettle-temp-pro',
    title: 'کتری برقی استیل دیجیتال اکسیر مدل ThermoBrew',
    englishModel: 'EXiR ThermoBrew 1.7L',
    brandName: 'EXiR',
    categoryId: 'appliances',
    categoryLabel: 'تجهیزات برقی آشپزخانه',
    image: kettleImg,
    gallery: [kettleImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'کتری برقی بدنه استیل ۳۰۴ با پایه تنظیم دمای دیجیتال و قابلیت گرم‌نگهدارنده خودکار.',
    fullDescription:
      'ThermoBrew برای دم‌آوری دقیق انواع چای، دمنوش‌های گیاهی و قهوه طراحی شده است. نمایشگر دیجیتال روی پایه امکان تنظیم دمای دلخواه و حفظ گرمای آب را فراهم می‌کند.',
    variants: [
      {
        id: 'kettle-steel-17',
        label: 'استیل برس‌خورده · ۱.۷ لیتر',
        colorName: 'استیل برس‌خورده',
        colorHex: '#94a3b8',
        optionGroupLabel: 'ظرفیت',
        optionValue: '۱.۷ لیتر · ۲۲۰۰ وات',
        price: 3450000,
        originalPrice: 3980000,
        stock: 14,
        image: kettleImg,
      },
      {
        id: 'kettle-matte-15',
        label: 'مشکی و استیل · ۱.۵ لیتر',
        colorName: 'مشکی و استیل',
        colorHex: '#1e293b',
        optionGroupLabel: 'ظرفیت',
        optionValue: '۱.۵ لیتر · ۱۸۵۰ وات',
        price: 3150000,
        stock: 7,
        image: kettleImg,
      },
    ],
    specs: [
      { label: 'ظرفیت مخزن', value: '۱.۷ لیتر (یا ۱.۵ لیتر در نسخه جمع‌وجور)' },
      { label: 'جنس بدنه داخلی', value: 'استیل ضدزنگ گرید غذایی ۳۰۴' },
      { label: 'تنظیم دما', value: 'بازه ۶۰ تا ۱۰۰ درجه سانتی‌گراد با نمایشگر LED' },
      { label: 'ایمنی', value: 'قطع‌کن خودکار هنگام جوش آمدن و نبود آب' },
    ],
    faqs: [
      {
        question: 'چرا قابلیت تنظیم دما در کتری برقی مهم است؟',
        answer: 'دم‌آوری چای سبز یا دمنوش‌های ظریف در دمای ۸۰ تا ۸۵ درجه مانع تلخ شدن طعم نوشیدنی می‌شود.',
      },
    ],
  },
  {
    id: 'exir-stoneware-18p',
    title: 'سرویس غذاخوری و پذیرایی سرامیکی ۱۸ پارچه اکسیر',
    englishModel: 'EXiR Sage Stoneware 18P',
    brandName: 'EXiR',
    categoryId: 'serving',
    categoryLabel: 'ظروف پذیرایی',
    image: dinnerwareImg,
    gallery: [dinnerwareImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'سرویس ۶ نفره استون‌ور با لعاب مات طبیعی در دو رنگ سبز مریم‌گلی و عاجی کک‌مکی.',
    fullDescription:
      'سرویس غذاخوری اکسیر شامل بشقاب غذاخوری، بشقاب پیش‌دستی و کاسه‌های گود سرو است که هم برای استفاده روزمره خانواده و هم برای پذیرایی در مهمانی‌ها ظاهری آرام و منسجم می‌سازد.',
    variants: [
      {
        id: 'stone-sage-18p',
        label: 'سبز مریم‌گلی و عاجی · ۱۸ پارچه',
        colorName: 'سبز مریم‌گلی',
        colorHex: '#6f876f',
        optionGroupLabel: 'تعداد نفرات',
        optionValue: '۶ نفره (۱۸ پارچه)',
        price: 5600000,
        originalPrice: 6450000,
        stock: 11,
        image: dinnerwareImg,
      },
      {
        id: 'stone-ivory-36p',
        label: 'عاجی طبیعی · ۳۶ پارچه جهیزیه',
        colorName: 'عاجی طبیعی',
        colorHex: '#dcd3c0',
        optionGroupLabel: 'تعداد نفرات',
        optionValue: '۱۲ نفره کامل (۳۶ پارچه)',
        price: 10800000,
        stock: 4,
        image: dinnerwareImg,
      },
    ],
    specs: [
      { label: 'جنس ظروف', value: 'سرامیک استون‌ور پخته‌شده در دمای بالا' },
      { label: 'تعداد اقلام (نسخه ۶ نفره)', value: '۶ بشقاب پلوخوری، ۶ پیش‌دستی، ۶ کاسه' },
      { label: 'مایکروویو و ظرفشویی', value: 'مناسب گرم‌کردن در مایکروویو و شستشو با ماشین ظرفشویی' },
      { label: 'لعاب سطحی', value: 'مات مقاوم در برابر خط‌وخش کارد و چنگال' },
    ],
    faqs: [
      {
        question: 'آیا امکان تهیه دیس بیضی هماهنگ با این سرویس وجود دارد؟',
        answer: 'در نسخه ۳۶ پارچه کامل جهیزیه، دو عدد دیس بیضی سرو نیز همراه سرویس قرار می‌گیرد.',
      },
    ],
  },
  {
    id: 'exir-chef-knife-set',
    title: 'ست چاقوی سرآشپز و ابزار آماده‌سازی دسته گردو اکسیر',
    englishModel: 'EXiR Walnut Chef Set',
    brandName: 'EXiR',
    categoryId: 'utensils',
    categoryLabel: 'ابزار آشپزی و آماده‌سازی',
    image: knifeSetImg,
    gallery: [knifeSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'ست چاقوهای استیل فورج‌شده همراه با بلوک نگهداری چوب گردو و ابزار هم‌تراز سرو.',
    fullDescription:
      'برای آماده‌سازی سریع سبزیجات، گوشت و نان، این مجموعه چاقوهای متعادل با تیغه فولاد ضدزنگ و دسته‌های چوب گردوی پرچ‌شده را در کنار پایه رومیزی منظم ارائه می‌دهد.',
    variants: [
      {
        id: 'knife-walnut-6p',
        label: 'دسته گردو · ست ۶ پارچه با پایه',
        colorName: 'قهوه‌ای گردویی',
        colorHex: '#6b4423',
        optionGroupLabel: 'چیدمان ست',
        optionValue: '۵ چاقو + بلوک چوب گردو',
        price: 4200000,
        originalPrice: 4850000,
        stock: 15,
        image: knifeSetImg,
      },
      {
        id: 'knife-walnut-10p',
        label: 'ست کامل چاقو و کفگیرهای استیل',
        colorName: 'گردو و استیل',
        colorHex: '#475569',
        optionGroupLabel: 'چیدمان ست',
        optionValue: 'ست چاقو + ۴ ابزار آشپزی دسته گردو',
        price: 5950000,
        stock: 5,
        image: knifeSetImg,
      },
    ],
    specs: [
      { label: 'جنس تیغه', value: 'فولاد ضدزنگ فورج‌شده با لبه‌تیز ماندگار' },
      { label: 'جنس دسته و پایه', value: 'چوب گردوی فرآوری‌شده مقاوم در برابر رطوبت' },
      { label: 'اقلام چاقو', value: 'چاقوی سرآشپز، سانتوکو، برش نان، همه‌کاره و پوست‌کن' },
      { label: 'نحوه نگهداری', value: 'شستشوی دستی و خشک‌کردن بلافاصله بعد از استفاده' },
    ],
    faqs: [
      {
        question: 'آیا قرار دادن چاقوهای دسته چوبی در ماشین ظرفشویی توصیه می‌شود؟',
        answer: 'خیر، برای حفظ جلوه چوب طبیعی گردو و تیزی لبه تیغه‌ها، شستشوی دستی با آب ولرم پیشنهاد می‌شود.',
      },
    ],
  },
  {
    id: 'exir-glass-jars-set',
    title: 'ست بانکه‌های شیشه‌ای درپوش بامبو نظم‌دهنده اکسیر',
    englishModel: 'EXiR Pantry Clear 6-Set',
    brandName: 'EXiR',
    categoryId: 'organizers',
    categoryLabel: 'لوازم نظم‌دهنده',
    image: glassOrganizersImg,
    gallery: [glassOrganizersImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'ظروف شفاف بوروسیلیکات با درپوش چوب بامبو و واشر سیلیکونی هوابند برای حبوبات و خشکبار.',
    fullDescription:
      'با استفاده از بانکه‌های هم‌شکل و شفاف اکسیر، قفسه‌های کابینت و کشوهای خشکبار از شلوغی بسته‌بندی‌های متفرقه رها می‌شوند و طراوت مواد غذایی حفظ می‌گردد.',
    variants: [
      {
        id: 'jars-6p-bamboo',
        label: 'درپوش بامبو · ست ۶ عددی سایز متنوع',
        colorName: 'بامبوی طبیعی',
        colorHex: '#c69c6d',
        optionGroupLabel: 'تعداد ظرف',
        optionValue: '۶ عدد (۶۰۰ تا ۲۲۰۰ میلی‌لیتر)',
        price: 2150000,
        originalPrice: 2550000,
        stock: 18,
        image: glassOrganizersImg,
      },
      {
        id: 'jars-10p-pro',
        label: 'بامبو و ماژولار سفید · ست ۱۰ عددی',
        colorName: 'سفید و بامبو',
        colorHex: '#e2e8f0',
        optionGroupLabel: 'تعداد ظرف',
        optionValue: '۱۰ عدد کامل کابینت و پنتری',
        price: 3490000,
        stock: 9,
        image: glassOrganizersImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'شیشه بوروسیلیکات شفاف با دیواره ضخیم' },
      { label: 'درپوش', value: 'چوب بامبوی طبیعی با واشر سیلیکونی آب‌بند' },
      { label: 'کاربری', value: 'مناسب پاستا، برنج، حبوبات، قهوه، چای و تنقلات' },
      { label: 'ابعاد نمونه', value: 'قطر ۱۰ سانتی‌متر در ارتفاع‌های ۱۲ تا ۲۸ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا درپوش بامبو جلوی نفوذ رطوبت به قهوه و ادویه را می‌گیرد؟',
        answer: 'بله، حلقه سیلیکونی دور درپوش با فشار ملایم هوا را مسدود می‌کند تا تازگی مواد حفظ شود.',
      },
    ],
  },
  {
    id: 'exir-dutch-oven-24',
    title: 'قابلمه چدن لعاب‌دار سنگین اکسیر سایز ۲۴ سانتی‌متر',
    englishModel: 'EXiR Cast Iron 24cm',
    brandName: 'EXiR',
    categoryId: 'cookware',
    categoryLabel: 'ظروف پخت‌وپز',
    image: dutchOvenSvg,
    gallery: [dutchOvenSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'قابلمه چدنی با لعاب مات ضدخش، دستگیره برنجی درب و تحمل دمای بالا داخل فر.',
    fullDescription:
      'قابلمه چدن لعاب‌دار برای پخت آرام خورش‌ها، سوپ، نان خانگی و سرو مستقیم روی میز غذا طراحی شده و حرارت را به‌صورت یکنواخت در کل دیواره حفظ می‌کند.',
    variants: [
      {
        id: 'dutch-navy-24',
        label: 'سرمه‌ای عمیق · ۲۴ سانتی‌متر',
        colorName: 'سرمه‌ای عمیق',
        colorHex: '#0b213f',
        optionGroupLabel: 'سایز دهانه',
        optionValue: 'قطر ۲۴ سانتی‌متر · حجم ۴.۲ لیتر',
        price: 4950000,
        originalPrice: 5600000,
        stock: 7,
        image: dutchOvenSvg,
      },
      {
        id: 'dutch-emerald-26',
        label: 'سبز زمردی · ۲۶ سانتی‌متر',
        colorName: 'سبز زمردی',
        colorHex: '#0a7d56',
        optionGroupLabel: 'سایز دهانه',
        optionValue: 'قطر ۲۶ سانتی‌متر · حجم ۵.۴ لیتر',
        price: 5750000,
        stock: 4,
        image: dutchOvenSvg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'چدن ریخته‌گری سنگین با سه لایه لعاب شیشه‌ای' },
      { label: 'تحمل حرارتی', value: 'مناسب اجاق و فر تا دمای ۲۵۰ درجه سانتی‌گراد' },
      { label: 'دستگیره درب', value: 'استیل با روکش برنجی مقاوم حرارت' },
    ],
    faqs: [
      {
        question: 'آیا قبل از اولین استفاده نیاز به روغن‌کاری (سیزونینگ) دارد؟',
        answer: 'خیر، به دلیل پوشش لعاب کامل داخلی و خارجی، بلافاصله پس از شستشو قابل استفاده است.',
      },
    ],
  },
  {
    id: 'exir-espresso-compact',
    title: 'اسپرسوساز نیمه‌اتوماتیک خانگی اکسیر مدل Barista 15',
    englishModel: 'EXiR Barista 15 Bar',
    brandName: 'EXiR',
    categoryId: 'appliances',
    categoryLabel: 'تجهیزات برقی آشپزخانه',
    image: espressoMakerSvg,
    gallery: [espressoMakerSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'دستگاه اسپرسو جمع‌وجور بدنه استیل با گیج فشار، پورتافیلتر ۵۸ میلی‌متری و نازل بخار.',
    fullDescription:
      'Barista 15 فضای کمی روی کانتر اشغال می‌کند و امکان تهیه اسپرسو، کاپوچینو و لاته با فوم شیر یکدست را در خانه فراهم می‌سازد.',
    variants: [
      {
        id: 'espresso-steel-std',
        label: 'بدنه استیل و سرمه‌ای',
        colorName: 'استیل و سرمه‌ای',
        colorHex: '#0b213f',
        optionGroupLabel: 'مشخصات کلیدی',
        optionValue: 'فشار ۱۵ بار · مخزن ۱.۴ لیتر',
        price: 11900000,
        originalPrice: 13400000,
        stock: 10,
        image: espressoMakerSvg,
      },
    ],
    specs: [
      { label: 'توان گرمایشی', value: '۱۳۵۰ وات با سیستم ترموبلاک سریع' },
      { label: 'فشار پمپ', value: '۱۵ بار استاندارد با نمایشگر عقربه‌ای دما/فشار' },
      { label: 'لوازم همراه نمونه', value: 'پورتافیلتر دوجداره، بسکت تک و دوبل و تمپر' },
    ],
    faqs: [
      {
        question: 'سینی چکه گیر دستگاه قابل جدا شدن است؟',
        answer: 'بله، سینی استیل به‌راحتی برای شستشو و قرار دادن لیوان‌های بلندتر جدا می‌شود.',
      },
    ],
  },
  {
    id: 'exir-tea-serving-set',
    title: 'ست قوری، فنجان و سینی بامبو پذیرایی اکسیر',
    englishModel: 'EXiR Tea Tray Set',
    brandName: 'EXiR',
    categoryId: 'serving',
    categoryLabel: 'ظروف پذیرایی',
    image: teaServingSvg,
    gallery: [teaServingSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'ست سرو چای و دمنوش شامل قوری چینی با صافی استیل، دو فنجان و سینی مستطیلی بامبو.',
    fullDescription:
      'طراحی آرام و ترکیب سفیدی چینی با گرمای چوب بامبو، این ست را برای عصرانه‌های دونفره، پذیرایی جمع‌وجور و هدیه منزل نو ایده‌آل می‌کند.',
    variants: [
      {
        id: 'tea-set-std',
        label: 'سفید و بامبو با رگه سبز نعنایی',
        colorName: 'سفید و نعنایی',
        colorHex: '#0a7d56',
        optionGroupLabel: 'اقلام بسته',
        optionValue: 'قوری ۸۰۰ میلی‌لیتر + ۲ فنجان + سینی',
        price: 1890000,
        stock: 12,
        image: teaServingSvg,
      },
    ],
    specs: [
      { label: 'جنس قوری و فنجان', value: 'چینی لعاب‌دار مقاوم به حرارت' },
      { label: 'جنس سینی', value: 'چوب بامبو با لبه محافظ' },
      { label: 'صافی داخلی', value: 'توری استیل ضدزنگ قابل شستشو' },
    ],
    faqs: [
      {
        question: 'آیا سینی بامبو ضدآب است؟',
        answer: 'روکش محافظ دارد، اما برای دوام بیشتر بهتر است با دستمال مرطوب تمیز و خشک شود.',
      },
    ],
  },
  {
    id: 'exir-spice-rack-12',
    title: 'استند چرخان ادویه ۱۲ عددی اکسیر بدنه استیل و شیشه',
    englishModel: 'EXiR SpinSpice 12',
    brandName: 'EXiR',
    categoryId: 'organizers',
    categoryLabel: 'لوازم نظم‌دهنده',
    image: spiceRackSvg,
    gallery: [spiceRackSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'پایه چرخان ۳۶۰ درجه با ۱۲ شیشه ادویه درپوش‌دار و سوراخ‌های پاشش دوحالته.',
    fullDescription:
      'همه ادویه‌های پرمصرف آشپزی را در کمترین فضای کنار اجاق یا روی کانتر مرتب نگه دارید و تنها با یک چرخش ساده به ادویه مورد نظر برسید.',
    variants: [
      {
        id: 'spice-12-std',
        label: 'استند ۱۲ عددی سرمه‌ای و استیل',
        colorName: 'سرمه‌ای و استیل',
        colorHex: '#0b213f',
        optionGroupLabel: 'ظرفیت',
        optionValue: '۱۲ شیشه ۱۰۰ میلی‌لیتری',
        price: 1590000,
        originalPrice: 1850000,
        stock: 22,
        image: spiceRackSvg,
      },
    ],
    specs: [
      { label: 'تعداد ظروف', value: '۱۲ عدد بطری شیشه‌ای شفاف' },
      { label: 'مکانیزم پایه', value: 'چرخان ۳۶۰ درجه روان با کفی ضدلغزش' },
      { label: 'ارتفاع کلی', value: '۲۲ سانتی‌متر · قطر ۱۸ سانتی‌متر' },
    ],
    faqs: [
      {
        question: 'آیا شیشه‌ها قابل شستشو هستند؟',
        answer: 'بله، تمام بطری‌های شیشه‌ای از پایه جدا شده و به‌سادگی شسته می‌شوند.',
      },
    ],
  },
  {
    id: 'exir-cutting-board-3p',
    title: 'ست ۳ عددی تخته برش چوبی و بهداشتی همراه پایه اکسیر',
    englishModel: 'EXiR Trio Prep Boards',
    brandName: 'EXiR',
    categoryId: 'utensils',
    categoryLabel: 'ابزار آشپزی و آماده‌سازی',
    image: cuttingBoardsSvg,
    gallery: [cuttingBoardsSvg],
    hasVariants: false,
    shortDescription:
      'سه تخته مجزا برای گوشت، سبزیجات و نان به همراه پایه نگهدارنده عمودی ضدلغزش.',
    fullDescription:
      'تفکیک تخته برش گوشت و سبزیجات یکی از اصول مهم بهداشت آشپزخانه است. این مجموعه سه تخته هم‌اندازه را با پایه ایستاده باریک روی میز کار مرتب می‌کند.',
    variants: [
      {
        id: 'board-3p-std',
        label: 'گردو، بامبو و سبز جنگلی',
        colorName: 'ترکیب چوب و سبز',
        colorHex: '#0a7d56',
        optionGroupLabel: 'اقلام',
        optionValue: '۳ تخته برش + استند ایستاده',
        price: 1380000,
        stock: 16,
        image: cuttingBoardsSvg,
      },
    ],
    specs: [
      { label: 'جنس تخته‌ها', value: '۲ عدد چوب گردو و بامبو + ۱ عدد پلی‌اتیلن بهداشتی' },
      { label: 'ابعاد هر تخته', value: '۳۳ × ۲۳ سانتی‌متر' },
      { label: 'پایه نگهدارنده', value: 'دارای شیار تهویه هوا برای خشک‌شدن سریع' },
    ],
    faqs: [],
  },
  {
    id: 'exir-pantry-modular-8p',
    title: 'ست نظم‌دهنده ماژولار یخچال و کابینت اکسیر',
    englishModel: 'EXiR Fridge & Pantry Modular',
    brandName: 'EXiR',
    categoryId: 'organizers',
    categoryLabel: 'لوازم نظم‌دهنده',
    image: glassOrganizersImg,
    gallery: [glassOrganizersImg],
    hasVariants: true,
    shortDescription:
      'ظروف مستطیلی چیدمان‌پذیر روی هم با درپوش فشاری شفاف برای نگهداری منظم مواد غذایی.',
    fullDescription:
      'طراحی چهارگوش این نظم‌دهنده‌ها فضای خالی بین ظروف گرد را حذف می‌کند و برای چیدمان قفسه‌های یخچال، فریزر و کابینت‌های عمیق بسیار کاربردی است.',
    variants: [
      {
        id: 'modular-8p',
        label: 'سفید مات · ست ۸ پارچه',
        colorName: 'سفید مات',
        colorHex: '#e2e8f0',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: 'ست ۸ پارچه استاندارد',
        price: 1790000,
        originalPrice: 2100000,
        stock: 13,
        image: glassOrganizersImg,
      },
      {
        id: 'modular-12p',
        label: 'سبز نعنایی و شفاف · ست ۱۲ پارچه',
        colorName: 'نعنایی و شفاف',
        colorHex: '#aef2ce',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: 'ست ۱۲ پارچه کامل جهیزیه',
        price: 2590000,
        stock: 6,
        image: glassOrganizersImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه', value: 'پت شفاف گرید غذایی (BPA-Free)' },
      { label: 'چیدمان', value: 'طراحی پله‌ای روی هم بدون لغزش' },
      { label: 'کاربرد', value: 'مناسب یخچال، میوه و سبزی، حبوبات و کشو' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
