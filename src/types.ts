export const CONDITIONS = [
  'نو (New)',
  'استوک کارخانه‌ای (Factory Stock)',
  'دست‌دوم تمیز (Used/Inspected)',
] as const;

export const COUNTRIES = ['آلمان 🇩🇪', 'اتریش 🇦🇹', 'سوئیس 🇨🇭', 'ایتالیا 🇮🇹', 'آمریکا 🇺🇸'] as const;

export const INQUIRY_STATUSES = [
  'جدید',
  'در حال بررسی در اتریش',
  'استعلام قیمت ارسال شد',
  'تکمیل شده',
] as const;

export interface MachineItem {
  id: string;
  title: string;
  model: string;
  category: string;
  condition: (typeof CONDITIONS)[number];
  country: (typeof COUNTRIES)[number];
  city: string;
  year: number;
  price: string;
  image: string;
  specs: { [key: string]: string };
  description: string;
  deliveryTerms: string;
  featured?: boolean;
}

export interface InquiryItem {
  id: string;
  name: string;
  phone: string;
  whatsapp?: string;
  email?: string;
  company?: string;
  serviceType: string;
  category?: string;
  machineId?: string;
  machineTitle?: string;
  message: string;
  budget?: string;
  wantsCatalog?: boolean;
  status: (typeof INQUIRY_STATUSES)[number];
  createdAt: string;
}
