// src/pages/Contact/index.tsx
import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, MessageSquare, User } from 'lucide-react';
import { useForm } from 'react-hook-form';

interface ContactFormData {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
}

export default function ContactPage() {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>();

    const onSubmit = async (data: ContactFormData) => {
        setIsLoading(true);
        // شبیه‌سازی ارسال فرم
        setTimeout(() => {
            console.log('Form data:', data);
            setIsLoading(false);
            setIsSubmitted(true);
            reset();

            // Reset success message after 5 seconds
            setTimeout(() => {
                setIsSubmitted(false);
            }, 5000);
        }, 1500);
    };

    const contactInfo = [
        {
            icon: <Phone className="h-6 w-6" />,
            title: 'تلفن تماس',
            details: ['۰۲۱-۱۲۳۴۵۶۷۸', '۰۹۱۲۳۴۵۶۷۸۹'],
            description: 'پاسخگویی ۲۴ ساعته',
            color: 'text-blue-600 bg-blue-100',
        },
        {
            icon: <Mail className="h-6 w-6" />,
            title: 'ایمیل',
            details: ['info@netchi.ir', 'support@netchi.ir'],
            description: 'ظرف ۲۴ ساعت پاسخ می‌دهیم',
            color: 'text-green-600 bg-green-100',
        },
        {
            icon: <MapPin className="h-6 w-6" />,
            title: 'آدرس دفتر مرکزی',
            details: ['یزد, خیابان مطهری', 'پارک علم و فناوری'],
            description: 'ساعات کاری: ۸ صبح تا ۸ شب',
            color: 'text-purple-600 bg-purple-100',
        },
        {
            icon: <Clock className="h-6 w-6" />,
            title: 'ساعات کاری',
            details: ['شنبه تا پنجشنبه: ۸:۰۰ تا ۲۰:۰۰', 'جمعه‌ها: ۱۰:۰۰ تا ۱۸:۰۰'],
            description: 'پشتیبانی تلفنی ۲۴ ساعته',
            color: 'text-orange-600 bg-orange-100',
        },
    ];

    const faqs = [
        {
            question: 'چگونه می‌توانم از خدمات نت‌چی استفاده کنم؟',
            answer: 'کافیست در سایت ثبت‌نام کنید، خدمت مورد نظر خود را انتخاب و پرداخت را انجام دهید. سپس می‌توانید از خدمت استفاده کنید.',
        },
        {
            question: 'آیا امکان کنسلی سرویس وجود دارد؟',
            answer: 'بله، تا ۲۴ ساعت پس از خرید امکان کنسلی با بازگشت کامل وجه وجود دارد.',
        },
        {
            question: 'چطور می‌توانم وضعیت سفارش خود را پیگیری کنم؟',
            answer: 'پس از ورود به حساب کاربری، در بخش "سفارشات من" می‌توانید وضعیت تمام سفارشات خود را مشاهده کنید.',
        },
        {
            question: 'آیا خدمات در تمام شهرها ارائه می‌شود؟',
            answer: 'در حال حاضر در تهران و شهرهای بزرگ فعال هستیم. به زودی خدمات را به سایر شهرها گسترش می‌دهیم.',
        },
    ];

    return (
        <div className="space-y-16 md:space-y-20">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
                    <div className="text-center text-white max-w-3xl mx-auto">
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                            تماس با <span className="text-blue-200">نت‌چی</span>
                        </h1>
                        <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                            ما اینجا هستیم تا به سوالات شما پاسخ دهیم و بهترین خدمات را ارائه کنیم
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <a
                                href="#contact-form"
                                className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300"
                            >
                                ارسال پیام
                            </a>
                            <a
                                href="tel:+982112345678"
                                className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-3 rounded-xl font-bold transition-all duration-300"
                            >
                                تماس تلفنی
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Info */}
            <section>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {contactInfo.map((info, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
                            >
                                <div className={`${info.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-4`}>
                                    {info.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-3">{info.title}</h3>
                                <div className="space-y-2 mb-3">
                                    {info.details.map((detail, idx) => (
                                        <p key={idx} className="text-gray-700 font-medium">
                                            {detail}
                                        </p>
                                    ))}
                                </div>
                                <p className="text-gray-500 text-sm">{info.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form & Map */}
            <section>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div id="contact-form">
                            <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="bg-blue-100 text-blue-600 p-3 rounded-2xl">
                                        <MessageSquare className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                                            پیام بفرستید
                                        </h2>
                                        <p className="text-gray-600">ما در کوتاه‌ترین زمان پاسخ می‌دهیم</p>
                                    </div>
                                </div>

                                {/* Success Message */}
                                {isSubmitted && (
                                    <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                                        <div className="flex items-center gap-3">
                                            <CheckCircle className="h-5 w-5 text-green-600" />
                                            <div>
                                                <p className="font-medium text-green-800">پیام شما با موفقیت ارسال شد!</p>
                                                <p className="text-green-600 text-sm mt-1">ظرف ۲۴ ساعت کاری پاسخ خواهید گرفت</p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                نام کامل *
                                            </label>
                                            <div className="relative">
                                                <User className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                                                <input
                                                    type="text"
                                                    {...register('name', { required: 'نام الزامی است' })}
                                                    className="w-full px-12 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                                    placeholder="نام و نام خانوادگی"
                                                />
                                            </div>
                                            {errors.name && (
                                                <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                شماره تماس *
                                            </label>
                                            <div className="relative">
                                                <Phone className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                                                <input
                                                    type="tel"
                                                    {...register('phone', {
                                                        required: 'شماره تماس الزامی است',
                                                        pattern: {
                                                            value: /^09\d{9}$/,
                                                            message: 'شماره موبایل معتبر وارد کنید'
                                                        }
                                                    })}
                                                    className="w-full px-12 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                                    placeholder="09123456789"
                                                />
                                            </div>
                                            {errors.phone && (
                                                <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            ایمیل *
                                        </label>
                                        <div className="relative">
                                            <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                                            <input
                                                type="email"
                                                {...register('email', {
                                                    required: 'ایمیل الزامی است',
                                                    pattern: {
                                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                                        message: 'ایمیل معتبر وارد کنید'
                                                    }
                                                })}
                                                className="w-full px-12 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                                placeholder="example@email.com"
                                            />
                                        </div>
                                        {errors.email && (
                                            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            موضوع *
                                        </label>
                                        <select
                                            {...register('subject', { required: 'موضوع الزامی است' })}
                                            className="w-full px-4 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none"
                                        >
                                            <option value="">انتخاب موضوع</option>
                                            <option value="support">پشتیبانی فنی</option>
                                            <option value="sales">فروش و خدمات</option>
                                            <option value="partnership">همکاری و مشارکت</option>
                                            <option value="suggestion">پیشنهادات و انتقادات</option>
                                            <option value="other">سایر</option>
                                        </select>
                                        {errors.subject && (
                                            <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            پیام شما *
                                        </label>
                                        <textarea
                                            {...register('message', {
                                                required: 'پیام الزامی است',
                                                minLength: {
                                                    value: 10,
                                                    message: 'پیام باید حداقل ۱۰ کاراکتر باشد'
                                                }
                                            })}
                                            rows={5}
                                            className="w-full px-4 py-3.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                            placeholder="پیام خود را بنویسید..."
                                        />
                                        {errors.message && (
                                            <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                                        )}
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isLoading ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                در حال ارسال...
                                            </>
                                        ) : (
                                            <>
                                                <Send className="h-5 w-5" />
                                                ارسال پیام
                                            </>
                                        )}
                                    </button>
                                </form>
                            </div>
                        </div>

                        {/* Map & FAQ */}
                        <div className="space-y-8">
                            {/* Map */}
                            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-gray-800 mb-4">موقعیت روی نقشه</h3>
                                    <div className="h-80 bg-gray-200 rounded-xl overflow-hidden relative">
                                        {/* Placeholder for Map */}
                                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200">
                                            <div className="text-center">
                                                <MapPin className="h-12 w-12 text-blue-600 mx-auto mb-3" />
                                                <p className="text-gray-700 font-medium">یزد, خیابان مطهری</p>
                                                <p className="text-gray-500 text-sm">پلاک ۱۲۳، طبقه اول</p>
                                            </div>
                                        </div>

                                        {/* Map Legend */}
                                        <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-3">
                                            <div className="flex items-center gap-2">
                                                <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                                                <span className="text-sm text-gray-700">دفتر مرکزی نت‌چی</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-4 text-sm text-gray-600">
                                        <p>📍 دسترسی آسان با اتوبوس</p>
                                        <p className="mt-1">🅿️ پارکینگ اختصاصی برای مراجعه‌کنندگان</p>
                                    </div>
                                </div>
                            </div>

                            {/* FAQ */}
                            <div className="bg-white rounded-2xl shadow-xl p-6">
                                <h3 className="text-xl font-bold text-gray-800 mb-6">پرسش‌های متداول</h3>
                                <div className="space-y-4">
                                    {faqs.map((faq, index) => (
                                        <div
                                            key={index}
                                            className="border-b border-gray-100 last:border-0 pb-4 last:pb-0"
                                        >
                                            <h4 className="font-medium text-gray-800 mb-2 flex items-start gap-2">
                                                <span className="text-blue-600">{index + 1}.</span>
                                                {faq.question}
                                            </h4>
                                            <p className="text-gray-600 text-sm leading-relaxed">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-6 pt-6 border-t border-gray-100">
                                    <p className="text-gray-600 text-sm">
                                        پاسخ پرسش خود را پیدا نکردید؟{' '}
                                        <a href="#contact-form" className="text-blue-600 hover:text-blue-700 font-medium">
                                            از طریق فرم تماس با ما بپرسید
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Contact */}
            <section className="bg-gradient-to-r from-blue-50 to-cyan-50 py-12 rounded-3xl">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                            راه‌های سریع ارتباط
                        </h2>
                        <p className="text-gray-600 mb-8">
                            برای پاسخ سریع‌تر از راه‌های زیر استفاده کنید
                        </p>

                        <div className="flex flex-wrap justify-center gap-4">
                            <a
                                href="https://t.me/netchi_support"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 bg-[#0088cc] hover:bg-[#0077b3] text-white px-6 py-3 rounded-xl font-medium transition-colors shadow-lg hover:shadow-xl"
                            >
                                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.06-.2-.07-.06-.17-.04-.24-.02-.1.02-1.79 1.14-5.06 3.34-.48.33-.91.49-1.3.48-.43-.01-1.26-.24-1.88-.44-.75-.24-1.35-.37-1.3-.78.03-.2.23-.41.63-.62 2.47-1.08 4.12-1.8 4.95-2.15 4.14-1.76 5-2.1 5.56-2.1.12 0 .43.03.62.19.16.13.2.3.22.47.02.15.04.43.02.66z" />
                                </svg>
                                تلگرام پشتیبانی
                            </a>

                            <a
                                href="https://wa.me/989123456789"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#1da851] text-white px-6 py-3 rounded-xl font-medium transition-colors shadow-lg hover:shadow-xl"
                            >
                                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.76.982.998-3.675-.236-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.897 6.994c-.004 5.45-4.438 9.88-9.888 9.88m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.333.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.333 11.893-11.893 0-3.18-1.24-6.162-3.495-8.411" />
                                </svg>
                                واتساپ پشتیبانی
                            </a>

                            <a
                                href="mailto:support@netchi.ir"
                                className="inline-flex items-center gap-3 bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-xl font-medium transition-colors shadow-lg hover:shadow-xl"
                            >
                                <Mail className="h-5 w-5" />
                                ایمیل پشتیبانی
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}