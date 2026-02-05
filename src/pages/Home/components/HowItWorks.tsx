// src/pages/Home/components/HowItWorks.tsx
import { Search, CreditCard, Monitor, CheckCircle } from 'lucide-react';

const steps = [
  {
    number: '۱',
    icon: <Search className="h-7 w-7 md:h-8 md:w-8" />,
    title: 'جستجوی خدمت',
    description: 'خدمت مورد نظر خود را از بین صدها گزینه پیدا کنید',
    color: 'from-blue-500 to-blue-600',
  },
  {
    number: '۲',
    icon: <CreditCard className="h-7 w-7 md:h-8 md:w-8" />,
    title: 'پرداخت آنلاین',
    description: 'با درگاه امن بانکی، پرداخت را انجام دهید',
    color: 'from-green-500 to-green-600',
  },
  {
    number: '۳',
    icon: <Monitor className="h-7 w-7 md:h-8 md:w-8" />,
    title: 'استفاده از خدمت',
    description: 'بلافاصله به خدمت دسترسی پیدا کنید',
    color: 'from-purple-500 to-purple-600',
  },
  {
    number: '۴',
    icon: <CheckCircle className="h-7 w-7 md:h-8 md:w-8" />,
    title: 'تأیید نهایی',
    description: 'کارت را دریافت کرده و از خدمات استفاده کنید',
    color: 'from-orange-500 to-orange-600',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            چگونه کار می‌کند؟
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
            تنها در ۴ مرحله ساده، از خدمات نت‌چی استفاده کنید
          </p>
        </div>
        
        <div className="relative">
          {/* خط اتصال برای دسکتاپ */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-green-500 via-purple-500 to-orange-500 transform -translate-y-1/2"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* شماره مرحله */}
                <div className="absolute -top-4 right-1/2 translate-x-1/2 lg:right-4 lg:translate-x-0 z-10">
                  <div className="w-12 h-12 bg-gradient-to-br from-gray-800 to-gray-900 text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-lg">
                    {step.number}
                  </div>
                </div>
                
                {/* کارت */}
                <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 pt-12 lg:pt-6">
                  <div className={`bg-gradient-to-br ${step.color} w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center mb-5 md:mb-6 mx-auto`}>
                    <div className="text-white">
                      {step.icon}
                    </div>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-3 md:mb-4 text-center">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-center">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="text-center mt-12 md:mt-16">
          <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold px-8 py-4 rounded-xl text-lg md:text-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
            همین حالا شروع کنید
          </button>
        </div>
      </div>
    </section>
  );
}