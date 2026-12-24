import { CONDITIONS, COUNTRIES, type MachineItem } from '../src/types';

export const text = (value: unknown, max: number): string =>
  typeof value === 'string' || typeof value === 'number' ? String(value).trim().slice(0, max) : '';

/** Persian and Arabic digits to ASCII. */
export const asciiDigits = (value: string): string =>
  value
    .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660));

/** Returns the phone in ASCII digits, or '' when it can't be a phone number. */
export function phone(value: unknown): string {
  const cleaned = asciiDigits(text(value, 40)).replace(/[^\d+]/g, '');
  return /^\+?\d{7,15}$/.test(cleaned) ? cleaned : '';
}

const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80';

/** Builds a machine from known fields only. Returns an error message for bad input. */
export function machine(body: any): Omit<MachineItem, 'id'> | string {
  const title = text(body?.title, 200);
  const model = text(body?.model, 200);
  const category = text(body?.category, 100);
  if (!title || !model || !category) return 'عنوان، مدل و دسته‌بندی دستگاه الزامی است.';

  const thisYear = new Date().getFullYear();
  const year = Number(body.year) || thisYear;
  if (year < 1950 || year > thisYear + 1) return 'سال ساخت معتبر نیست.';

  const image = text(body.image, 1000) || DEFAULT_IMAGE;
  if (!/^(https:\/\/|\/)/.test(image)) return 'آدرس تصویر باید با https:// شروع شود.';

  const specs = Object.fromEntries(
    Object.entries(body.specs && typeof body.specs === 'object' ? body.specs : {})
      .slice(0, 40)
      .map(([k, v]) => [text(k, 100), text(v, 300)])
      .filter(([k, v]) => k && v),
  );

  return {
    title,
    model,
    category,
    condition: CONDITIONS.find(c => c === body.condition) ?? CONDITIONS[2],
    country: COUNTRIES.find(c => c === body.country) ?? COUNTRIES[0],
    city: text(body.city, 100) || 'وین',
    year,
    price: text(body.price, 200) || 'استعلام قیمت (تحویل CFR)',
    image,
    specs,
    description: text(body.description, 3000) || 'دستگاه صنعتی آماده بارگیری و ارسال با شرایط تحویل CFR.',
    deliveryTerms: text(body.deliveryTerms, 500) || 'CFR بنادر ایران با اسناد کامل گمرکی و بازرسی',
    featured: Boolean(body.featured),
  };
}
