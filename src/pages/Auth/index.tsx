// src/pages/Auth/index.tsx
import { useState } from 'react';
import { Mail, Phone, Lock, Eye, EyeOff, User, Shield } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';

interface AuthFormData {
  email?: string;
  phone?: string;
  password: string;
  confirmPassword?: string;
  fullName?: string;
  otp?: string;
}

export default function AuthPage() {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialTab = queryParams.get('tab') === 'register' ? 'register' : 'login';
  
  const [activeTab, setActiveTab] = useState<'login' | 'register'>(initialTab);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loginMethod, setLoginMethod] = useState<'password' | 'otp'>('password');
  const [isLoading, setIsLoading] = useState(false);
  
  const { register, handleSubmit, formState: { errors }, watch } = useForm<AuthFormData>();

  const onSubmit = async (data: AuthFormData) => {
    setIsLoading(true);
    // شبیه‌سازی API call
    setTimeout(() => {
      console.log('Form submitted:', data);
      setIsLoading(false);
      alert(activeTab === 'login' ? 'ورود موفقیت‌آمیز بود!' : 'ثبت‌نام موفقیت‌آمیز بود!');
    }, 1500);
  };

  const sendOtp = () => {
    // شبیه‌سازی ارسال کد OTP
    alert('کد تأیید به شماره شما ارسال شد');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl shadow-lg mb-4">
              <Shield className="h-8 w-8" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800">
              {activeTab === 'login' ? 'ورود به حساب' : 'ایجاد حساب جدید'}
            </h1>
            <p className="text-gray-600 mt-2">
              {activeTab === 'login' 
                ? 'خوش آمدید! لطفاً وارد شوید' 
                : 'برای شروع از خدمات نت‌چی ثبت‌نام کنید'}
            </p>
          </div>

          {/* Tabs */}
          <div className="flex bg-gray-100 rounded-xl p-1 mb-8">
            <button
              onClick={() => setActiveTab('login')}
              className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-300 ${
                activeTab === 'login'
                  ? 'bg-white shadow-lg text-blue-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              ورود
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-300 ${
                activeTab === 'register'
                  ? 'bg-white shadow-lg text-blue-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              ثبت‌نام
            </button>
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Login Method Toggle */}
              {activeTab === 'login' && (
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button
                    type="button"
                    onClick={() => setLoginMethod('password')}
                    className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
                      loginMethod === 'password'
                        ? 'bg-white shadow text-blue-600'
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    رمز عبور
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoginMethod('otp')}
                    className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
                      loginMethod === 'otp'
                        ? 'bg-white shadow text-blue-600'
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    کد یکبار مصرف
                  </button>
                </div>
              )}

              {/* Full Name (Register only) */}
              {activeTab === 'register' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    نام کامل
                  </label>
                  <div className="relative">
                    <User className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input
                      type="text"
                      {...register('fullName', { 
                        required: activeTab === 'register' && 'نام کامل الزامی است'
                      })}
                      className="w-full px-12 py-3.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="نام و نام خانوادگی"
                    />
                  </div>
                  {errors.fullName && (
                    <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
                  )}
                </div>
              )}

              {/* Email or Phone */}
              {(activeTab === 'register' || loginMethod === 'password') && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ایمیل یا شماره موبایل
                  </label>
                  <div className="relative">
                    {watch('email')?.includes('@') ? (
                      <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    ) : (
                      <Phone className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    )}
                    <input
                      type="text"
                      {...register('email', { 
                        required: 'ایمیل یا شماره موبایل الزامی است',
                        pattern: {
                          value: /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$|^09\d{9}$/,
                          message: 'لطفاً ایمیل یا شماره موبایل معتبر وارد کنید'
                        }
                      })}
                      className="w-full px-12 py-3.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="example@email.com یا 09123456789"
                    />
                  </div>
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>
              )}

              {/* Phone for OTP */}
              {activeTab === 'login' && loginMethod === 'otp' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    شماره موبایل
                  </label>
                  <div className="relative">
                    <Phone className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input
                      type="tel"
                      {...register('phone', { 
                        required: 'شماره موبایل الزامی است',
                        pattern: {
                          value: /^09\d{9}$/,
                          message: 'لطفاً شماره موبایل معتبر وارد کنید'
                        }
                      })}
                      className="w-full px-12 py-3.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="09123456789"
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                  )}
                  <button
                    type="button"
                    onClick={sendOtp}
                    className="mt-2 text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    ارسال کد تأیید
                  </button>
                </div>
              )}

              {/* OTP Field */}
              {activeTab === 'login' && loginMethod === 'otp' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    کد تأیید
                  </label>
                  <input
                    type="text"
                    {...register('otp', { 
                      required: 'کد تأیید الزامی است',
                      pattern: {
                        value: /^\d{6}$/,
                        message: 'کد باید ۶ رقم باشد'
                      }
                    })}
                    className="w-full px-4 py-3.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-center text-2xl tracking-widest"
                    placeholder="123456"
                    maxLength={6}
                  />
                  {errors.otp && (
                    <p className="text-red-500 text-sm mt-1">{errors.otp.message}</p>
                  )}
                </div>
              )}

              {/* Password */}
              {((activeTab === 'login' && loginMethod === 'password') || activeTab === 'register') && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    رمز عبور
                  </label>
                  <div className="relative">
                    <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      {...register('password', { 
                        required: 'رمز عبور الزامی است',
                        minLength: {
                          value: 6,
                          message: 'رمز عبور باید حداقل ۶ کاراکتر باشد'
                        }
                      })}
                      className="w-full px-12 py-3.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all pr-12"
                      placeholder="رمز عبور خود را وارد کنید"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
                  )}
                </div>
              )}

              {/* Confirm Password (Register only) */}
              {activeTab === 'register' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    تأیید رمز عبور
                  </label>
                  <div className="relative">
                    <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      {...register('confirmPassword', { 
                        required: 'تأیید رمز عبور الزامی است',
                        validate: (value) => 
                          value === watch('password') || 'رمز عبورها مطابقت ندارند'
                      })}
                      className="w-full px-12 py-3.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all pr-12"
                      placeholder="رمز عبور را تکرار کنید"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>
                  )}
                </div>
              )}

              {/* Remember Me & Forgot Password */}
              {activeTab === 'login' && loginMethod === 'password' && (
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">مرا به خاطر بسپار</span>
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    فراموشی رمز عبور؟
                  </Link>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    در حال پردازش...
                  </span>
                ) : activeTab === 'login' ? (
                  'ورود به حساب'
                ) : (
                  'ایجاد حساب'
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">یا</span>
              </div>
            </div>

            {/* Social Login */}
            <div className="space-y-3">
              <button className="w-full flex items-center justify-center gap-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3.5 rounded-xl transition-colors">
                <div className="w-6 h-6 bg-[#4285F4] rounded-full flex items-center justify-center text-white">
                  G
                </div>
                ادامه با گوگل
              </button>
            </div>

            {/* Bottom Link */}
            <div className="text-center mt-8 pt-6 border-t border-gray-100">
              <p className="text-gray-600">
                {activeTab === 'login' ? 'حساب کاربری ندارید؟' : 'قبلاً حساب دارید؟'}{' '}
                <button
                  onClick={() => setActiveTab(activeTab === 'login' ? 'register' : 'login')}
                  className="text-blue-600 hover:text-blue-700 font-bold"
                >
                  {activeTab === 'login' ? 'ثبت‌نام کنید' : 'وارد شوید'}
                </button>
              </p>
            </div>
          </div>

          {/* Terms */}
          <p className="text-center text-gray-500 text-sm mt-6">
            با ورود یا ثبت‌نام، شما با{' '}
            <Link to="/terms" className="text-blue-600 hover:underline">
              شرایط استفاده
            </Link>{' '}
            و{' '}
            <Link to="/privacy" className="text-blue-600 hover:underline">
              حریم خصوصی
            </Link>{' '}
            موافقت می‌کنید.
          </p>
        </div>
      </div>
    </div>
  );
}