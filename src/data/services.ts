import type { Service } from "../types";

export const allServices: Service[] = [
  {
    id: 1,
    title: "پکیج گیمینگ 3 ساعته",
    category: "گیمینگ",
    price: 45000,
    duration: "3 ساعت",
    rating: 4.9,
    users: 1200,
    description:
      "ایستگاه گیمینگ حرفه‌ای با سیستم‌های قدرتمند RTX 4080، مناسب برای بازی‌های AAA با گرافیک بالا. شامل صندلی گیمینگ ارگونومیک، مانیتور 240Hz و اینترنت پرسرعت اختصاصی.",
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=500&fit=crop",
    features: [
      "سیستم گیمینگ RTX 4080",
      "مانیتور 240Hz IPS",
      "صندلی گیمینگ ارگونومیک",
      "اینترنت پرسرعت 1 گیگابیت",
      "هدست گیمینگ حرفه‌ای",
      "میزر RGB مکانیکی",
    ],
    color: "from-purple-600 to-pink-600",
  },
  {
    id: 2,
    title: "پرینت رنگی A4",
    category: "پرینت",
    price: 5000,
    duration: "فوری",
    rating: 4.7,
    users: 850,
    description:
      "پرینت با کیفیت عکس روی کاغذ گلاسه. خدمات پرینت سریع و باکیفیت برای اسناد اداری، عکس‌ها و بروشور‌ها.",
    image:
      "https://images.unsplash.com/photo-1594736797933-d0b8fcc2ac55?w=800&h=500&fit=crop",
    features: [
      "کاغذ گلاسه با کیفیت بالا",
      "رزولوشن 1200 DPI",
      "پرینت دوطرفه",
      "سرعت بالا",
      "رنگ‌های زنده",
    ],
    color: "from-blue-600 to-cyan-600",
  },
  {
    id: 3,
    title: "اینترنت پرسرعت روزانه",
    category: "اینترنت",
    price: 30000,
    duration: "24 ساعت",
    rating: 4.8,
    users: 950,
    description:
      "دسترسی نامحدود به اینترنت پرسرعت با اتصال پایدار و پشتیبانی فنی 24/7. مناسب برای کار، تماشای ویدئو و بازی آنلاین.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    features: [
      "سرعت 100 مگابیت بر ثانیه",
      "اتصال فیبر نوری",
      "اتصال پایدار 99.9%",
      "پشتیبانی فنی 24/7",
      "بدون محدودیت ترافیک",
    ],
    color: "from-green-600 to-emerald-600",
  },
  {
    id: 4,
    title: "اسکن اسناد اداری",
    category: "اسکن",
    price: 3000,
    duration: "سریع",
    rating: 4.6,
    users: 720,
    description:
      "اسکن با کیفیت بالا و ذخیره در فلش. خدمات تبدیل اسناد فیزیکی به دیجیتال با دقت بالا.",
    image:
      "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&h=500&fit=crop",
    features: [
      "اسکن رنگی و سیاه‌سفید",
      "ذخیره PDF و تصویر",
      "تکنولوژی OCR متن",
      "کیفیت 600 DPI",
      "ذخیره بر روی فلش",
    ],
    color: "from-orange-600 to-red-600",
  },
  {
    id: 5,
    title: "طراحی گرافیک",
    category: "گرافیک",
    price: 80000,
    duration: "پروژه",
    rating: 4.9,
    users: 350,
    description:
      "طراحی حرفه‌ای لوگو، بنر و کارت ویزیت توسط طراحان مجرب. ساخت هویت بصری منحصر به فرد برای کسب‌وکار شما.",
    image:
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=500&fit=crop",
    features: [
      "طراحی لوگو منحصر به فرد",
      "بنر تبلیغاتی برای شبکه‌های اجتماعی",
      "کارت ویزیت حرفه‌ای",
      "رنگ‌های منطبق با برند",
      "تحویل فایل‌های مختلف",
    ],
    color: "from-indigo-600 to-purple-600",
  },
  {
    id: 6,
    title: "کپی و فکس",
    category: "خدمات اداری",
    price: 2000,
    duration: "سریع",
    rating: 4.5,
    users: 1200,
    description:
      "خدمات کپی و فکس با کیفیت عالی. حل سریع و قابل‌اعتماد برای نیازهای اداری روزمره شما.",
    image:
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=500&fit=crop",
    features: [
      "کپی رنگی و سیاه‌سفید",
      "فکس دیجیتال",
      "سرویس سریع",
      "کیفیت عالی",
      "قیمت مناسب",
    ],
    color: "from-gray-600 to-gray-800",
  },
  {
    id: 7,
    title: "ویرایش ویدئو",
    category: "گرافیک",
    price: 60000,
    duration: "پروژه",
    rating: 4.8,
    users: 280,
    description:
      "ویرایش حرفه‌ای ویدئو و موشن گرافیک با استفاده از نرم‌افزار‌های صنعتی. تبدیل ایده‌های شما به محتوای بصری جذاب.",
    image:
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&h=500&fit=crop",
    features: [
      "ویرایش Premiere Pro",
      "موشن گرافیک حرفه‌ای",
      "افکت‌های حرفه‌ای",
      "انیمیشن 3D",
      "تحویل فرمت‌های مختلف",
    ],
    color: "from-pink-600 to-rose-600",
  },
  {
    id: 8,
    title: "شارژ موبایل سریع",
    category: "همه",
    price: 1000,
    duration: "فوری",
    rating: 4.4,
    users: 2100,
    description:
      "شارژ سریع موبایل با شارژر‌های سریع 65W. سریع‌ترین روش شارژ کردن گوشی شما.",
    image:
      "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&h=500&fit=crop",
    features: [
      "شارژر 65W سریع",
      "سازگار با تمام گوشی‌ها",
      "حفاظت از باتری",
      "کابل با کیفیت بالا",
      "شارژ کامل در 30 دقیقه",
    ],
    color: "from-yellow-600 to-orange-600",
  },
  {
    id: 9,
    title: "طراحی وب‌سایت",
    category: "وب",
    price: 150000,
    duration: "پروژه",
    rating: 4.9,
    users: 420,
    description:
      "طراحی و برنامه‌نویسی وب‌سایت مدرن و واکنش‌گرا. ساخت وب‌سایت‌های سریع، امن و قابل‌نگهداری.",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=500&fit=crop",
    features: [
      "طراحی واکنش‌گرا",
      "بهینه‌سازی SEO",
      "سرعت بالا",
      "امنیت SSL",
      "پشتیبانی پس از راه‌اندازی",
    ],
    color: "from-teal-600 to-cyan-600",
  },
  {
    id: 10,
    title: "مشاوره تکنولوژی",
    category: "خدمات اداری",
    price: 50000,
    duration: "ساعت",
    rating: 4.7,
    users: 180,
    description:
      "مشاوره تکنولوژی برای انتخاب بهترین راه‌حل‌های تکنولوژی برای کسب‌وکار شما.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop",
    features: [
      "تحلیل نیازهای فناوری",
      "ارائه راه‌حل‌های مناسب",
      "مشاوره رایگان اول",
      "پیگیری پروژه",
      "پشتیبانی مستمر",
    ],
    color: "from-violet-600 to-purple-600",
  },
];

export const getServiceById = (id: number): Service | undefined => {
  return allServices.find((service) => service.id === id);
};

export const getServicesByCategory = (category: string): Service[] => {
  return allServices.filter((service) => service.category === category);
};

export const getAllCategories = (): string[] => {
  return Array.from(new Set(allServices.map((service) => service.category)));
};
