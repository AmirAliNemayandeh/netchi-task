// src/components/common/Footer.tsx
import { Wifi, Facebook, Instagram, Twitter, Mail, Phone, MapPin, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 mt-16">
      {/* Main Footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-2.5 rounded-xl shadow-lg">
                <Wifi className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-gray-800">نت‌چی</span>
                <span className="text-sm text-gray-500 -mt-1">پلتفرم خدمات کافی‌نت</span>
              </div>
            </div>

            <p className="text-gray-600 mb-6 leading-relaxed">
              ارائه بهترین خدمات کافی‌نت با کیفیت بالا، سرعت عالی و قیمت مناسب در سراسر ایران
            </p>

            {/* Newsletter */}
            <div className="mb-6">
              <p className="text-gray-700 font-medium mb-3">عضویت در خبرنامه</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="ایمیل خود را وارد کنید"
                  className="flex-1 px-4 py-2.5 border border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
                <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-4 rounded-l-lg transition-colors">
                  <Send className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <p className="text-gray-700 font-medium mb-3">ما را دنبال کنید</p>
              <div className="flex gap-3">
                {[
                  { icon: Facebook, href: '#', color: 'hover:bg-blue-50 hover:text-blue-600' },
                  { icon: Instagram, href: '#', color: 'hover:bg-pink-50 hover:text-pink-600' },
                  { icon: Twitter, href: '#', color: 'hover:bg-sky-50 hover:text-sky-600' },
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className={`w-10 h-10 rounded-lg border border-gray-300 text-gray-600 flex items-center justify-center transition-all duration-300 ${social.color}`}
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-6 pb-3 border-b border-gray-100">لینک‌های سریع</h3>
            <ul className="space-y-3">
              {[
                { name: 'صفحه اصلی', path: '/' },
                { name: 'همه خدمات', path: '/services' },
                { name: 'درباره ما', path: '/about' },
                { name: 'وبلاگ', path: '/blog' },
                { name: 'قیمت‌ها', path: '/pricing' },
                { name: 'پرسش‌های متداول', path: '/faq' },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-gray-300 rounded-full group-hover:bg-blue-500 transition-colors"></span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-6 pb-3 border-b border-gray-100">خدمات ما</h3>
            <ul className="space-y-3">
              {[
                'اینترنت پرسرعت',
                'پرینت رنگی و سیاه‌سفید',
                'اسکن اسناد',
                'طراحی گرافیک',
                'ایستگاه گیمینگ',
                'تایپ و خدمات اداری',
                'کپی و فکس',
                'خدمات چاپ',
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#"
                    className="text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-gray-300 rounded-full group-hover:bg-green-500 transition-colors"></span>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-6 pb-3 border-b border-gray-100">تماس با ما</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="bg-gray-50 p-2.5 rounded-lg mt-1">
                  <MapPin className="h-5 w-5 text-gray-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-700">آدرس</p>
                  <p className="text-gray-600 text-sm mt-1">یزد بلوار شهید مطهری پارک علم و فناوری</p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="bg-gray-50 p-2.5 rounded-lg mt-1">
                  <Phone className="h-5 w-5 text-gray-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-700">تلفن</p>
                  <p className="text-gray-600 text-sm mt-1">۰۲۱-۱۲۳۴۵۶۷۸</p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="bg-gray-50 p-2.5 rounded-lg mt-1">
                  <Mail className="h-5 w-5 text-gray-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-700">ایمیل</p>
                  <p className="text-gray-600 text-sm mt-1">info@netchi.ir</p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="bg-gray-50 p-2.5 rounded-lg mt-1">
                  <div className="h-5 w-5 flex items-center justify-center text-gray-600">🕒</div>
                </div>
                <div>
                  <p className="font-medium text-gray-700">ساعات کاری</p>
                  <p className="text-gray-600 text-sm mt-1">۲۴ ساعته، ۷ روز هفته</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-8 md:my-12"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-gray-600">
              © {currentYear} نت‌چی. تمامی حقوق محفوظ است.
            </p>
          </div>

          {/* Legal Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
              حریم خصوصی
            </a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
              شرایط استفاده
            </a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
              قوانین و مقررات
            </a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
              نقشه سایت
            </a>
          </div>
        </div>
      </div>


    </footer>
  );
}