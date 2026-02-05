// src/pages/About/index.tsx
import { Target, Users, Award, Globe, Shield, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AboutPage() {
  const values = [
    {
      icon: <Target className="h-8 w-8" />,
      title: 'ماموریت ما',
      description: 'ارائه بهترین خدمات کافی نت با کیفیت عالی و قیمت مناسب',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'مشتری مداری',
      description: 'رضایت کاربران اولویت اول ماست',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: 'کیفیت بالا',
      description: 'استفاده از بهترین تجهیزات و تکنولوژی‌ها',
      color: 'from-purple-500 to-purple-600',
    },
  ];

  const stats = [
    { value: '۵۰۰۰+', label: 'کاربر فعال' },
    { value: '۹۸٪', label: 'رضایت کاربران' },
    { value: '۵۰+', label: 'خدمت متنوع' },
    { value: '۲۴/۷', label: 'پشتیبانی' },
  ];

  return (
    <div className="space-y-16 md:space-y-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
              درباره <span className="text-blue-600">نت‌چی</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8">
              پلتفرم جامع خدمات کافی نت که در سال ۱۴۰۲ با هدف ایجاد تحول در صنعت کافی نت ایران تأسیس شد.
              ما با بهره‌گیری از تکنولوژی‌های روز دنیا و تیمی متخصص، تجربه‌ای منحصر به فرد را برای شما فراهم می‌کنیم.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/services"
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                مشاهده خدمات
              </Link>
              <a
                href="#team"
                className="bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-xl font-bold transition-all duration-300"
              >
                تیم ما
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              ارزش‌های ما
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              چیزی که ما را از دیگران متمایز می‌کند
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className={`bg-gradient-to-br ${value.color} p-8 rounded-2xl text-white shadow-xl`}
              >
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gradient-to-r from-gray-50 to-gray-100 py-12 rounded-3xl">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
                چرا نت‌چی؟
              </h2>
              <div className="space-y-6">
                {[
                  {
                    icon: <Globe className="h-6 w-6 text-blue-600" />,
                    title: 'دسترسی آسان',
                    desc: 'از هر کجای ایران می‌توانید از خدمات ما استفاده کنید',
                  },
                  {
                    icon: <Shield className="h-6 w-6 text-green-600" />,
                    title: 'امنیت کامل',
                    desc: 'حفاظت از اطلاعات و پرداخت‌های امن',
                  },
                  {
                    icon: <Heart className="h-6 w-6 text-red-600" />,
                    title: 'تعهد به کیفیت',
                    desc: 'استفاده از بهترین سخت‌افزار و نرم‌افزار',
                  },
                ].map((feature, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="bg-gray-100 p-3 rounded-xl">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 mb-1">
                        {feature.title}
                      </h4>
                      <p className="text-gray-600">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">چشم‌انداز ما</h3>
              <p className="leading-relaxed mb-6">
                می‌خواهیم تا سال ۱۴۰۵، پیشروترین پلتفرم خدمات کافی نت در خاورمیانه باشیم
                و خدمات خود را به ۱۰۰ شهر ایران گسترش دهیم.
              </p>
              <div className="bg-white/20 backdrop-blur-sm p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <span>پیشرفت هدف</span>
                  <span className="font-bold">۷۵٪</span>
                </div>
                <div className="h-2 bg-white/30 rounded-full overflow-hidden">
                  <div className="h-full bg-white w-3/4"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              تیم ما
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              متخصصانی که پشت صحنه برای شما کار می‌کنند
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: 'امیرعلی نماینده',
                role: 'مدیر فنی',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
              },
              {
                name: 'امیرحسین خدادیان',
                role: 'طراح رابط کاربری',
                image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop',
              },
              {
                name: 'امیر عسکری',
                role: 'توسعه‌دهنده',
                image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop',
              },
              {
                name: 'سارا احمدی',
                role: 'پشتیبانی',
                image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
              },
            ].map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 text-center">
                  <h4 className="font-bold text-gray-800">{member.name}</h4>
                  <p className="text-gray-600 text-sm mt-1">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}