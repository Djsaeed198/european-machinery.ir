import type { MachineItem } from '../src/types';

// Initial Seed Machines Database
export const seedMachines: MachineItem[] = [
  {
    id: 'em-101',
    title: 'دستگاه فرز ۵ محور سی‌ان‌سی پرسرعت',
    model: 'DMG MORI DMU 50 3rd Gen',
    category: 'تراش و فرز (CNC)',
    condition: 'دست‌دوم تمیز (Used/Inspected)',
    country: 'آلمان 🇩🇪',
    city: 'مونیخ',
    year: 2020,
    price: 'استعلام قیمت (تحویل CFR)',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    specs: {
      'کورس حرکتی': 'X: 650 mm / Y: 520 mm / Z: 475 mm',
      'سرعت اسپیندل': '15,000 RPM (Haimer)',
      'سیستم کنترل': 'Heidenhain TNC 640',
      'تعداد ابزار': '۳۰ عددی اتوماتیک (ATC)',
      'ساعت کارکرد': '۳,۴۰۰ ساعت واقعی'
    },
    description: 'دستگاه فوق‌العاده تمیز در کارگاه قالب‌سازی اتریش، بدون هیچ‌گونه ضربه یا لرزش، دارای گواهی سلامت فنی و هندسی TÜV.',
    deliveryTerms: 'CFR بندرعباس / بوشهر همراه با پکینگ لیست و اسناد ترخیص',
    featured: true
  },
  {
    id: 'em-102',
    title: 'پرس هیدرولیک کشش عمیق و قالب‌سازی ۶۳۰ تن',
    model: 'SCHULER SMG 630 Heavy Duty',
    category: 'پرس‌های هیدرولیک و مکانیکی',
    condition: 'استوک کارخانه‌ای (Factory Stock)',
    country: 'آلمان 🇩🇪',
    city: 'اشتوتگارت',
    year: 2018,
    price: 'استعلام قیمت (تحویل CFR)',
    image: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80',
    specs: {
      'ظرفیت اسمی': '۶۳۰ تن هیدرولیک',
      'ابعاد میز کار': '۲۵۰۰ × ۱۶۰۰ میلی‌متر',
      'کورس پیستون': '۸۰۰ میلی‌متر',
      'سرعت بازگشت': '۳۵۰ mm/s',
      'سیستم ایمنی': 'پرده نوری سنسوریک Sick آلمان'
    },
    description: 'مناسب قطعه‌سازی خودرو و فرم‌دهی ورق‌های فولادی ضخیم، بازرسی‌شده در فرانکفورت توسط مهندسین European Machinery.',
    deliveryTerms: 'CFR با حمل ویژه Flat Rack به همراه ترانزیت بیمه‌شده',
    featured: true
  },
  {
    id: 'em-103',
    title: 'دستگاه برش لیزر فایبر صنعتی ۱۲ کیلووات',
    model: 'TRUMPF TruLaser 5030 fiber (12kW)',
    category: 'برش لیزر و حکاکی',
    condition: 'دست‌دوم تمیز (Used/Inspected)',
    country: 'اتریش 🇦🇹',
    city: 'وین',
    year: 2021,
    price: 'استعلام قیمت (تحویل CFR)',
    image: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80',
    specs: {
      'توان سورس لیزر': '۱۲,۰۰۰ وات فایبر اصل ترومپف',
      'ابعاد میز برش': '۳۰۰۰ × ۱۵۰۰ میلی‌متر دوار تعویض اتوماتیک',
      'حداکثر ضخامت برش فولاد': '۳۵ میلی‌متر کربن استیل / ۳۰ میلی‌متر استیل',
      'شتاب حرکت': 'تا 2G با هد اتوفوکوس هوشمند'
    },
    description: 'کارکرد در کارخانه صنایع هوایی در اتریش با سابقه سرویس‌های دوره‌ای منظم، خنک‌کننده چیلر دوبل و نرم‌افزار اورجینال TruTops.',
    deliveryTerms: 'CFR کلیه بنادر جنوبی با گواهی مبدأ اتریشی',
    featured: true
  },
  {
    id: 'em-104',
    title: 'سلول رباتیک صنعتی ۶ محوره جوشکاری و جابجایی',
    model: 'KUKA KR 210 R2700 prime + Fronius Cold Metal',
    category: 'ربات‌های صنعتی و اتوماسیون',
    condition: 'استوک کارخانه‌ای (Factory Stock)',
    country: 'اتریش 🇦🇹',
    city: 'لینتس',
    year: 2022,
    price: 'استعلام قیمت (تحویل CFR)',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
    specs: {
      'حداکثر ظرفیت بار': '۲۱۰ کیلوگرم',
      'دسترسی بازو': '۲,۷۰۰ میلی‌متر شعاع کاری',
      'کنترلر': 'KR C4 با پنل تاچ هوشمند',
      'پکیج جوش': 'Fronius TPS 500i CMT فول اتوماتیک'
    },
    description: 'سیستم رباتیک کامل همراه با ریل و پوزیشنر دو محوره، تست عملکرد در کارخانه لینتس بدون خطای انحراف تکرارپذیری.',
    deliveryTerms: 'CFR بندرعباس آماده ارسال فوری کانتینری',
    featured: true
  },
  {
    id: 'em-105',
    title: 'خط کامل تولید کارتن و ورق فلوتینگ چندلایه',
    model: 'BHS Corrugated Line 2500mm',
    category: 'صنایع کارتن‌سازی و بسته‌بندی',
    condition: 'دست‌دوم تمیز (Used/Inspected)',
    country: 'آلمان 🇩🇪',
    city: 'هامبورگ',
    year: 2017,
    price: 'استعلام قیمت (تحویل CFR)',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    specs: {
      'عرض مفید کاری': '۲,۵۰۰ میلی‌متر',
      'سرعت تولید خط': '۳۰۰ متر بر دقیقه',
      'انواع فلوت': 'B-Flute, C-Flute, E-Flute سه و پنج لایه',
      'بخش برش و تا': 'اسلاتر اتوماتیک + برش روتاری ۴ رنگ'
    },
    description: 'خط صنعتی عظیم کارتن‌سازی در حال کار در آلمان. امکان بازدید حضوری یا ویدیوکال زنده فنی پیش از عقد قرارداد.',
    deliveryTerms: 'CFR با ۱۲ کانتینر ۴۰ فوت و نظارت تیم اروپایی بر دمونتاژ',
    featured: true
  },
  {
    id: 'em-106',
    title: 'دستگاه تزریق پلاستیک تمام الکتریک اروپایی',
    model: 'ENGEL e-motion 440/160 T (اتریش)',
    category: 'صنایع پلاستیک و چاپ',
    condition: 'نو (New)',
    country: 'اتریش 🇦🇹',
    city: 'شورتبرگ',
    year: 2024,
    price: 'استعلام قیمت ویژه کارخانه',
    image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=800&q=80',
    specs: {
      'نیروی گیره': '۱۶۰ تن سروو الکتریک',
      'قطر ماردون': '۴۵ میلی‌متر نیتراسیون سخت',
      'حجم تزریق': '۲۵۰ گرم پلی‌پروپیلن',
      'فاصله میله‌های راهنما': '۵۲۰ × ۵۲۰ میلی‌متر',
      'مصرف انرژی': 'کاهش ۶۰ درصدی مصرف نسبت به هیدرولیک'
    },
    description: 'تکنولوژی شماره یک اتریش در تزریق پلاستیک دقیق با دقت میکرونی، صفر کیلومتر با بسته‌بندی و پالت چوبی استاندارد صادراتی.',
    deliveryTerms: 'تحویل CFR بنادر ایران با گواهی تست کارخانه و وارانتی',
    featured: false
  },
  {
    id: 'em-107',
    title: 'خط کامل تولید و بسته‌بندی شیر خشک و فرآوری لبنیات',
    model: 'GEA Niro Spray Dryer & Evaporator Line',
    category: 'خطوط تولید و کارخانجات',
    condition: 'دست‌دوم تمیز (Used/Inspected)',
    country: 'سوئیس 🇨🇭',
    city: 'زوریخ',
    year: 2019,
    price: 'استعلام قیمت مهندسی',
    image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=800&q=80',
    specs: {
      'ظرفیت تبخیر آب': '۲,۰۰۰ کیلوگرم در ساعت',
      'جنس مخازن و مسیرها': 'استنلس استیل استریل 316L دارویی و غذایی',
      'سیستم شستشو': 'CIP تمام اتوماتیک با کنترل PLC زیمنس',
      'بسته‌بندی': 'سیستم پرکن کیسه ۲۵ کیلویی تحت گاز بی‌اثر'
    },
    description: 'یک خط فوق‌العاده استاندارد از کارخانه معتبر لبنیاتی سوئیس با تمامی پایپینگ‌ها، بویلر و چیلرهای کمکی استاندارد بهداشتی اتحادیه اروپا.',
    deliveryTerms: 'CFR همراه با نقشه کامل P&ID و داکیومنت فنی راه‌اندازی',
    featured: true
  },
  {
    id: 'em-108',
    title: 'کمپرسور اسکرو صنعتی فشار قوی اویل فری (Oil-Free)',
    model: 'ATLAS COPCO ZR 250 VSD+ (آلمان/بلژیک)',
    category: 'کمپرسورهای هوا و گاز',
    condition: 'استوک کارخانه‌ای (Factory Stock)',
    country: 'آلمان 🇩🇪',
    city: 'اسن',
    year: 2021,
    price: 'استعلام قیمت (تحویل CFR)',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    specs: {
      'دبی هوادهی': '۴۲ متر مکعب بر دقیقه (Free Air Delivery)',
      'فشار کاری': '۸.۶ بار پیوسته',
      'توان الکتروموتور': '۲۵۰ کیلووات دور متغیر (اینورتر)',
      'درایر مجتمع': 'MD ادسورپشن بدون افت نقطه شبنم (-40°C)'
    },
    description: 'هوای صددرصد عاری از روغن مطابق استاندارد ISO 8573-1 Class 0، کاملاً مناسب صنایع دارویی، پتروشیمی و غذایی.',
    deliveryTerms: 'CFR بنادر ایران همراه با پکینگ چوبی ضد رطوبت',
    featured: false
  },
  {
    id: 'em-109',
    title: 'دستگاه تراش سنگین CNC کلاچ‌دار ۴ متری',
    model: 'WEILER E90 Cycle Lathe (آلمان)',
    category: 'تراش و فرز (CNC)',
    condition: 'دست‌دوم تمیز (Used/Inspected)',
    country: 'آلمان 🇩🇪',
    city: 'نورنبرگ',
    year: 2019,
    price: 'استعلام قیمت (تحویل CFR)',
    image: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=800&q=80',
    specs: {
      'طول ماشینکاری بین مرغک‌ها': '۴,۰۰۰ میلی‌متر',
      'قطر چرخش روی بستر': '۹۰۰ میلی‌متر',
      'قطر گلویی اسپیندل': '۱۶۵ میلی‌متر سنگین',
      'کنترلر': 'Siemens Sinumerik 840D sl'
    },
    description: 'دستگاه تراش غول‌پیکر مخصوص لوله‌ها، شفت‌های نیروگاهی و صنایع نفت و گاز. بازرسی هندسی مرجع در آلمان انجام شده است.',
    deliveryTerms: 'CFR با مهاربندی تخصصی کانتینری و بیمه دریایی',
    featured: false
  },
  {
    id: 'em-110',
    title: 'خط کامل تولید تایر خودرو و قطعات لاستیکی',
    model: 'KRUPP / HF Tire Curing Press & Extrusion Line',
    category: 'خطوط تولید و کارخانجات',
    condition: 'دست‌دوم تمیز (Used/Inspected)',
    country: 'ایتالیا 🇮🇹',
    city: 'میلان',
    year: 2018,
    price: 'استعلام قیمت مهندسی',
    image: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=800&q=80',
    specs: {
      'ظرفیت تولید': '۱,۲۰۰ حلقه تایر سواری در روز',
      'تعداد پرس‌های پخت': '۱۲ ایستگاه هیدرولیک بخار داغ',
      'اکسترودر': 'اکسترودر پین‌دار سرد ۹۰ میلی‌متری',
      'سیستم تست نهایی': 'دستگاه تست بالانس و یکنواختی X-Ray'
    },
    description: 'خط صنعتی مکانیزه تولید تایر سواری با استانداردهای رادیال اروپایی، آماده دمونتاژ تحت نظارت مستقیم کارشناسان اروپایی.',
    deliveryTerms: 'CFR به همراه خدمات نقشه‌برداری، علامت‌گذاری کابل‌ها و اسناد EPL',
    featured: true
  }
];
