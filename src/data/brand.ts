import exirLogoImg from '../assets/images/exir_logo.jpg';

export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  mint: string;
  mintSoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'exir',
  persianName: 'فروشگاه اکسیر',
  latinName: 'EXiR',
  domainTitle: 'لوازم خانه و آشپزخانه',
  slogan: 'زیبایی، نظم و کارایی در قلب آشپزخانه',
  description:
    'پیش‌نمایش فروشگاه اینترنتی اکسیر برای نمایش انواع لوازم آشپزخانه، ظروف پخت‌وپز، ظروف پذیرایی، ابزار آشپزی و نظم‌دهنده‌های کاربردی با هدف همراهی خانواده‌ها، زوج‌های جوان و خریداران جهیزیه.',
  previewNotice: 'پیشنمایش طراحی؛ محصولات، قیمتها، موجودی و شرایط خرید نمونهاند.',
  logoUrl: exirLogoImg,
  palette: {
    primary: '#0a7d56',
    primaryHover: '#086646',
    primarySoft: 'rgba(10, 125, 86, 0.11)',
    mint: '#aef2ce',
    mintSoft: 'rgba(174, 242, 206, 0.24)',
    secondary: '#0b213f',
    background: '#f7faf9',
    surface: '#ffffff',
    surfaceAlt: '#eef5f1',
    text: '#0b213f',
    muted: '#52637a',
    border: '#dce7e2',
    dark: '#0b213f',
    darkElevated: '#122d52',
  },
  searchKeywords: [
    'سرویس قابلمه',
    'کتری برقی',
    'ظروف پذیرایی',
    'نظم‌دهنده آشپزخانه',
    'سرویس چاقو',
    'قابلمه چدن',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-mint', palette.mint);
  root.style.setProperty('--brand-mint-soft', palette.mintSoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
