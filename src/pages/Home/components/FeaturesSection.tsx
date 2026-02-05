// src/pages/Home/components/FeaturesSection.tsx
import { useState } from 'react';
import { Zap, Users, CreditCard, Headphones, Shield, Globe, Battery, Cloud } from 'lucide-react';

const allFeatures = [
  {
    icon: <Zap className="h-8 w-8" />,
    title: 'سرعت باورنکردنی',
    description: 'دسترسی به اینترنت با سرعت 1 گیگابیت در ثانیه',
    color: 'from-orange-500 to-orange-600',
    bgColor: 'bg-gradient-to-br from-orange-50 to-orange-100',
  },
  {
    icon: <Shield className="h-8 w-8" />,
    title: 'امنیت کامل',
    description: 'حفاظت کامل از داده‌ها و حریم خصوصی',
    color: 'from-green-500 to-green-600',
    bgColor: 'bg-gradient-to-br from-green-50 to-green-100',
  },
  {
    icon: <Users className="h-8 w-8" />,
    title: 'تجربه کاربری عالی',
    description: 'رابط کاربری ساده و روان برای همه سنین',
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-gradient-to-br from-blue-50 to-blue-100',
  },
  {
    icon: <CreditCard className="h-8 w-8" />,
    title: 'پرداخت امن',
    description: 'پرداخت آنلاین با درگاه‌های بانکی مطمئن',
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-gradient-to-br from-purple-50 to-purple-100',
  },
  {
    icon: <Headphones className="h-8 w-8" />,
    title: 'پشتیبانی 24/7',
    description: 'تیم پشتیبانی همیشه در دسترس شماست',
    color: 'from-pink-500 to-pink-600',
    bgColor: 'bg-gradient-to-br from-pink-50 to-pink-100',
  },
  {
    icon: <Globe className="h-8 w-8" />,
    title: 'دسترسی جهانی',
    description: 'ارتباط با سرورهای بین‌المللی پرسرعت',
    color: 'from-cyan-500 to-cyan-600',
    bgColor: 'bg-gradient-to-br from-cyan-50 to-cyan-100',
  },
  {
    icon: <Battery className="h-8 w-8" />,
    title: 'پایداری بالا',
    description: 'سیستم‌های پایدار با آپتایم 99.9%',
    color: 'from-red-500 to-red-600',
    bgColor: 'bg-gradient-to-br from-red-50 to-red-100',
  },
  {
    icon: <Cloud className="h-8 w-8" />,
    title: 'ذخیره ابری',
    description: 'فضای ذخیره‌سازی ابری رایگان',
    color: 'from-indigo-500 to-indigo-600',
    bgColor: 'bg-gradient-to-br from-indigo-50 to-indigo-100',
  },
];

export default function FeaturesSection() {
  const [activeTab, setActiveTab] = useState('همه');
  
  const categories = ['همه', 'امنیت', 'سرعت', 'پشتیبانی', 'سایر'];

  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full mb-4">
            <Zap className="h-4 w-4" />
            <span className="text-sm font-medium">ویژگی‌های منحصر به فرد</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            چرا <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">نت‌چی</span>؟
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
            هر آنچه برای یک تجربه عالی از کافی‌نت نیاز دارید
          </p>
        </div>
        
        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10 md:mb-14">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === category
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        
        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {allFeatures
            .filter(feature => 
              activeTab === 'همه' || 
              (activeTab === 'امنیت' && feature.title.includes('امنیت')) ||
              (activeTab === 'سرعت' && feature.title.includes('سرعت')) ||
              (activeTab === 'پشتیبانی' && feature.title.includes('پشتیبانی')) ||
              (activeTab === 'سایر' && !feature.title.includes('امنیت') && !feature.title.includes('سرعت') && !feature.title.includes('پشتیبانی'))
            )
            .map((feature, index) => (
              <div
                key={index}
                className={`${feature.bgColor} p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:-translate-y-2 group`}
              >
                {/* Icon */}
                <div className="relative mb-6">
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity`}></div>
                  <div className={`relative bg-gradient-to-br ${feature.color} w-16 h-16 rounded-2xl flex items-center justify-center`}>
                    <div className="text-white">
                      {feature.icon}
                    </div>
                  </div>
                </div>
                
                {/* Content */}
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-3 md:mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
                
                {/* Hover Line */}
                <div className="mt-6 h-1 w-0 group-hover:w-full bg-gradient-to-r from-blue-600 to-cyan-600 transition-all duration-500 rounded-full"></div>
              </div>
            ))}
        </div>
        
        {/* Stats Bar */}
        <div className="mt-16 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-6 md:p-8 shadow-lg">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { value: '۱۰,۰۰۰+', label: 'کاربر راضی', color: 'text-blue-600' },
              { value: '۹۹.۹٪', label: 'رضایت کاربران', color: 'text-green-600' },
              { value: '۲۴/۷', label: 'پشتیبانی', color: 'text-purple-600' },
              { value: '۵۰+', label: 'خدمات متنوع', color: 'text-orange-600' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`text-3xl md:text-4xl font-bold ${stat.color} mb-2`}>
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}