import type { MachineItem } from './types';

export const PHONE = { href: 'tel:+989231505100', label: '۰۹۲۳۱۵۰۵۱۰۰' };
export const PHONE_AT = { href: 'tel:+436889763257', label: '۰۰۴۳ ۶۸۸ ۹۷۶ ۳۲۵۷' };
export const EMAIL = 'Europa.Machinery@gmail.com';
export const whatsapp = (text = '') =>
  `https://wa.me/989231505100${text ? `?text=${encodeURIComponent(text)}` : ''}`;

/** Direction for mixed values such as «KR C4 با پنل تاچ»: any Persian letter makes them right-to-left. */
export const dirOf = (text: string) => (/[آ-ی]/.test(text) ? 'rtl' : 'ltr');

export const fa = (n: number) => n.toLocaleString('fa-IR');
export const faYear = (n: number) => n.toLocaleString('fa-IR', { useGrouping: false });

/** Catalog values are stored with flags and English notes; the page shows only the Persian part. */
export const short = (value: string) => value.replace(/\s*\(.*\)|[\u{1F1E6}-\u{1F1FF}]/gu, '').trim();

/** Model name without a Persian note such as «(آلمان)»; the location has its own field. */
export const modelName = (m: MachineItem) => m.model.replace(/\s*\([^)]*[\u0600-\u06FF][^)]*\)/g, '');

/** The catalog starts with generic stock pictures, which must not pass for the actual machine. */
export const isSamplePhoto = (m: MachineItem) => m.image.includes('images.unsplash.com');

/** An inquiry started from a machine, project or calculator; it pre-fills the contact form. */
export interface Draft {
  message: string;
  type?: string;
  machine?: MachineItem;
}
