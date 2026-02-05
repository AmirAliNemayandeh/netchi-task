// src/pages/Home/components/HeroSection.tsx
import { ArrowLeft, Wifi, Shield, Clock, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  const features = [
    {
      icon: <Wifi className="h-7 w-7" />,
      title: 'اینترنت پرسرعت',
      desc: 'سرعت تا 1 گیگابیت',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: <Shield className="h-7 w-7" />,
      title: 'امنیت تضمینی',
      desc: 'حفاظت از داده‌ها',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: <Clock className="h-7 w-7" />,
      title: 'پشتیبانی 24/7',
      desc: 'همیشه در دسترس',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: <Zap className="h-7 w-7" />,
      title: 'تخفیف ویژه',
      desc: 'اولین خرید',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="lg:w-1/2 text-white">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">اولین پلتفرم خدمات کافی‌نت</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              تجربه‌ای جدید از
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300 mt-2">
                خدمات کافی‌نت
              </span>
            </h1>

            <p className="text-xl text-blue-100 mb-10 leading-relaxed max-w-2xl">
              دسترسی آسان به بهترین خدمات اینترنت، پرینت، اسکن و گرافیک در یک پلتفرم هوشمند.
              بیش از ۱۰,۰۰۰ کاربر به ما اعتماد کرده‌اند.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/services"
                className="group bg-white text-blue-700 hover:bg-blue-50 px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                مشاهده خدمات
                <ArrowLeft className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/about"
                className="bg-transparent border-2 border-white/30 hover:border-white text-white hover:bg-white/10 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300"
              >
                درباره ما
              </Link>
            </div>
          </div>

          {/* Features Grid */}
          <div className="lg:w-1/2">
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`bg-gradient-to-br ${feature.color} p-5 md:p-6 rounded-2xl shadow-2xl transform hover:-translate-y-1 transition-all duration-300`}
                >
                  <div className="bg-white/20 backdrop-blur-sm w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center mb-3 md:mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-white text-lg md:text-xl font-bold mb-1 md:mb-2">{feature.title}</h3>
                  <p className="text-blue-100 text-sm md:text-base">{feature.desc}</p>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-6 md:mt-8 grid grid-cols-3 gap-3 md:gap-4">
              {[
                { value: '۱۰,۰۰۰+', label: 'کاربر فعال' },
                { value: '۹۸٪', label: 'رضایت کاربران' },
                { value: '۲۴/۷', label: 'پشتیبانی' },
              ].map((stat, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm p-3 md:p-4 rounded-xl text-center">
                  <div className="text-xl md:text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs md:text-sm text-blue-200 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full">
          <path fill="#f9fafb" fillOpacity="1" d="M0,64L80,58.7C160,53,320,43,480,48C640,53,800,75,960,74.7C1120,75,1280,53,1360,42.7L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>
    </section>
  );
}