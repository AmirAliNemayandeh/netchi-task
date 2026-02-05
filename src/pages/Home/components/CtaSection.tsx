// src/pages/Home/components/CtaSection.tsx
import { Smartphone, Mail, MessageCircle, Send } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function CtaSection() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    
    setIsSubmitting(true);
    // شبیه‌سازی ارسال
    setTimeout(() => {
      alert(`ایمیل ${email} با موفقیت ثبت شد!`);
      setEmail('');
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl overflow-hidden shadow-2xl">
          <div className="px-6 md:px-12 lg:px-16 py-12 md:py-16">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-10 md:gap-16">
              {/* متن‌ها */}
              <div className="lg:w-1/2 text-white">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                  <Send className="h-4 w-4" />
                  <span className="text-sm font-medium">عضویت در خبرنامه</span>
                </div>
                
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                  به جامعه نت‌چی بپیوندید
                </h2>
                <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                  اولین نفری باشید که از جدیدترین خدمات و تخفیف‌های ویژه با خبر می‌شوید
                </p>
                
                {/* ویژگی‌ها */}
                <div className="space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="bg-white/20 p-3 rounded-xl">
                      <Smartphone className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-lg">اپلیکیشن موبایل</p>
                      <p className="text-blue-100">نسخه Android و iOS</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="bg-white/20 p-3 rounded-xl">
                      <Mail className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-lg">پشتیبانی ایمیلی</p>
                      <p className="text-blue-100">support@netchi.ir</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="bg-white/20 p-3 rounded-xl">
                      <MessageCircle className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-lg">چت آنلاین</p>
                      <p className="text-blue-100">۲۴ ساعته در خدمت شما</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* فرم */}
              <div className="lg:w-2/5 w-full">
                <div className="bg-white rounded-2xl p-6 md:p-8 shadow-2xl">
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 text-center">
                    عضویت رایگان
                  </h3>
                  <p className="text-gray-600 text-center mb-6">
                    برای دریافت تخفیف ۲۰٪ اولین خرید
                  </p>
                  
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <input
                        type="text"
                        placeholder="نام کامل"
                        className="w-full px-5 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg"
                      />
                    </div>
                    
                    <div>
                      <input
                        type="tel"
                        placeholder="شماره موبایل"
                        className="w-full px-5 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg"
                      />
                    </div>
                    
                    <div>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ایمیل (برای خبرنامه)"
                        className="w-full px-5 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg"
                      />
                    </div>
                    
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 rounded-xl text-lg transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? 'در حال ثبت...' : 'ثبت‌نام و دریافت کد تخفیف'}
                    </button>
                  </form>
                  
                  <p className="text-sm text-gray-500 text-center mt-5">
                    با ثبت‌نام، با{' '}
                    <Link to="/login" className="text-blue-600 hover:underline font-medium">
                      شرایط استفاده
                    </Link>{' '}
                    موافقت می‌کنید
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}