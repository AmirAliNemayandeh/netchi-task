// src/pages/ServiceDetail/index.tsx
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  Star,
  Clock,
  Users,
  Check,
  ChevronLeft,
  ShoppingCart,
  Heart,
  Share2,
  Wifi,
  Printer,
  Scan,
  Palette,
  Gamepad2,
  FileText,
  Shield,
  Zap,
  Battery,
  Headphones,
  ArrowLeft,
} from "lucide-react";
import type { Service } from "../../types";
import { allServices } from "../../data/services";

// آیکون‌های دسته‌بندی
const categoryIcons: Record<string, React.ReactNode> = {
  گیمینگ: <Gamepad2 className="h-6 w-6" />,
  پرینت: <Printer className="h-6 w-6" />,
  اینترنت: <Wifi className="h-6 w-6" />,
  اسکن: <Scan className="h-6 w-6" />,
  گرافیک: <Palette className="h-6 w-6" />,
  "خدمات اداری": <FileText className="h-6 w-6" />,
};

export default function ServiceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const serviceId = parseInt(id || "0");

  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedTab, setSelectedTab] = useState<
    "details" | "features" | "reviews"
  >("details");

  // پیدا کردن سرویس بر اساس ID
  const service = allServices.find((s) => s.id === serviceId);

  if (!service) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center py-20">
          <div className="text-gray-400 mb-6">
            <div className="text-6xl">😕</div>
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            خدمت مورد نظر یافت نشد
          </h3>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            متأسفانه خدمتی با این شناسه وجود ندارد. ممکن است حذف شده یا آدرس
            اشتباه باشد.
          </p>
          <button
            onClick={() => navigate("/services")}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold px-6 py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl">
            <ArrowLeft className="h-5 w-5" />
            بازگشت به خدمات
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    // شبیه‌سازی اضافه کردن به سبد خرید
    alert(
      `سرویس "${service.title}" به تعداد ${quantity} به سبد خرید اضافه شد!`,
    );
    // در واقعیت: dispatch به cart store یا API call
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: service.title,
        text: service.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("لینک در کلیپ‌بورد کپی شد!");
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-600 mb-8">
        <button
          onClick={() => navigate("/services")}
          className="hover:text-blue-600 transition-colors flex items-center gap-1">
          <ChevronLeft className="h-4 w-4" />
          خدمات
        </button>
        <span>/</span>
        <span className="text-gray-800 font-medium">{service.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column - Image & Gallery */}
        <div>
          {/* Main Image */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-xl mb-6">
            <div className="relative h-96">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-4 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2">
                  {categoryIcons[service.category]}
                  {service.category}
                </span>
              </div>
              {/* <div
                className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color} rounded-bl-3xl`}></div> */}
            </div>
          </div>

          {/* Image Gallery */}
          <div className="grid grid-cols-4 gap-3 mb-8">
            {[1, 2, 3, 4].map((index) => (
              <button
                key={index}
                className="bg-gray-100 rounded-lg overflow-hidden hover:opacity-80 transition-opacity aspect-square">
                <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                  <span className="text-gray-500">+{index}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Stats Card */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 shadow-lg">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800 mb-1">
                  {service.rating}
                </div>
                <div className="text-gray-600 text-sm">امتیاز</div>
                <div className="flex justify-center mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < Math.floor(service.rating) ? "text-yellow-500 fill-current" : "text-gray-300"}`}
                    />
                  ))}
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800 mb-1">
                  {service.users.toLocaleString()}
                </div>
                <div className="text-gray-600 text-sm">کاربر</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800 mb-1">
                  {service.duration}
                </div>
                <div className="text-gray-600 text-sm">مدت زمان</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800 mb-1">
                  ۳۰ روز
                </div>
                <div className="text-gray-600 text-sm">گارانتی</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Details */}
        <div>
          {/* Header */}
          <div className="mb-8">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                  {service.title}
                </h1>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`p-3 rounded-xl transition-colors ${isFavorite ? "bg-red-50 text-red-600" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`}>
                  <Heart
                    className={`h-5 w-5 ${isFavorite ? "fill-current" : ""}`}
                  />
                </button>
                <button
                  onClick={handleShare}
                  className="p-3 bg-gray-100 text-gray-500 hover:bg-gray-200 rounded-xl transition-colors">
                  <Share2 className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <div className="text-4xl font-bold text-blue-600">
                  {service.price.toLocaleString()} تومان
                </div>
                <div className="text-gray-500">قیمت واحد</div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-gray-700 font-medium">تعداد:</div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-10 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    -
                  </button>
                  <span className="w-12 text-center font-bold text-lg">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-10 h-10 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Total Price */}
            <div className="bg-blue-50 rounded-2xl p-6 mb-8">
              <div className="flex items-center justify-between">
                <div className="text-gray-700 font-medium">قیمت کل:</div>
                <div className="text-3xl font-bold text-gray-800">
                  {(service.price * quantity).toLocaleString()} تومان
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
            <button
              onClick={handleAddToCart}
              className="flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl">
              <ShoppingCart className="h-5 w-5" />
              افزودن به سبد خرید
            </button>

            <button className="flex items-center justify-center gap-3 bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-bold py-4 rounded-xl transition-colors">
              خرید سریع
            </button>
          </div>

          {/* Tabs */}
          <div className="mb-8">
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => setSelectedTab("details")}
                className={`px-6 py-3 font-medium transition-colors ${selectedTab === "details" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600 hover:text-gray-800"}`}>
                جزئیات
              </button>
              <button
                onClick={() => setSelectedTab("features")}
                className={`px-6 py-3 font-medium transition-colors ${selectedTab === "features" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600 hover:text-gray-800"}`}>
                ویژگی‌ها
              </button>
              <button
                onClick={() => setSelectedTab("reviews")}
                className={`px-6 py-3 font-medium transition-colors ${selectedTab === "reviews" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600 hover:text-gray-800"}`}>
                نظرات ({service.users})
              </button>
            </div>

            {/* Tab Content */}
            <div className="pt-6">
              {selectedTab === "details" && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">
                    اطلاعات کامل خدمت
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-xl">
                      <div className="text-gray-500 text-sm mb-1">
                        زمان تحویل
                      </div>
                      <div className="font-medium">{service.duration}</div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-xl">
                      <div className="text-gray-500 text-sm mb-1">گارانتی</div>
                      <div className="font-medium">۳۰ روز بازگشت وجه</div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-xl">
                      <div className="text-gray-500 text-sm mb-1">پشتیبانی</div>
                      <div className="font-medium">۲۴/۷ از طریق چت و تلفن</div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-xl">
                      <div className="text-gray-500 text-sm mb-1">
                        روش پرداخت
                      </div>
                      <div className="font-medium">
                        آنلاین، نقدی، کارت به کارت
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {selectedTab === "features" && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">
                    ویژگی‌های خدمت
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {service.features.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl">
                        <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="h-3 w-3" />
                        </div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedTab === "reviews" && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-gray-800">
                      نظرات کاربران
                    </h3>
                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-yellow-500 fill-current" />
                      <span className="text-2xl font-bold">
                        {service.rating}
                      </span>
                      <span className="text-gray-500">از ۵</span>
                    </div>
                  </div>

                  {/* Sample Reviews */}
                  {[
                    {
                      name: "علی رضایی",
                      rating: 5,
                      comment: "خدمات عالی و پشتیبانی فوق‌العاده!",
                      date: "۲ روز پیش",
                    },
                    {
                      name: "فاطمه محمدی",
                      rating: 4,
                      comment: "کیفیت خوب ولی قیمت کمی بالاست.",
                      date: "۱ هفته پیش",
                    },
                    {
                      name: "محمد حسینی",
                      rating: 5,
                      comment: "بهترین تجربه کافی نت!",
                      date: "۲ هفته پیش",
                    },
                  ].map((review, index) => (
                    <div
                      key={index}
                      className="border-b border-gray-200 pb-6 last:border-0">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                          <div>
                            <div className="font-medium">{review.name}</div>
                            <div className="text-gray-500 text-sm">
                              {review.date}
                            </div>
                          </div>
                        </div>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${i < review.rating ? "text-yellow-500 fill-current" : "text-gray-300"}`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Service Benefits */}
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-6">
              مزایای استفاده از این خدمت
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Shield className="h-6 w-6" />
                </div>
                <div className="font-medium text-gray-800">امنیت کامل</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Zap className="h-6 w-6" />
                </div>
                <div className="font-medium text-gray-800">سرعت بالا</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Battery className="h-6 w-6" />
                </div>
                <div className="font-medium text-gray-800">پایداری</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Headphones className="h-6 w-6" />
                </div>
                <div className="font-medium text-gray-800">پشتیبانی</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Services */}
      <div className="mt-20">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800">خدمات مشابه</h2>
          <button
            onClick={() => navigate("/services")}
            className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-2">
            مشاهده همه
            <ChevronLeft className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {allServices
            .filter(
              (s) => s.category === service.category && s.id !== service.id,
            )
            .slice(0, 3)
            .map((relatedService) => (
              <div
                key={relatedService.id}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                onClick={() => navigate(`/services/${relatedService.id}`)}>
                <div className="h-48 overflow-hidden">
                  <img
                    src={relatedService.image}
                    alt={relatedService.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-800 mb-2">
                    {relatedService.title}
                  </h3>
                  <div className="flex justify-between items-center">
                    <span className="text-blue-600 font-bold">
                      {relatedService.price.toLocaleString()} تومان
                    </span>
                    <span className="text-gray-500 text-sm">
                      {relatedService.duration}
                    </span>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
