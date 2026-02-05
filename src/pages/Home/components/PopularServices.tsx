// src/pages/Home/components/PopularServices.tsx
import { useState, useEffect } from "react";
import { Star, Clock, Users, ChevronRight, ChevronLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { allServices } from "../../../data/services";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

const popularServices = allServices.slice(0, 6);

export default function PopularServices() {
  const [nextEl, setNextEl] = useState<HTMLButtonElement | null>(null);
  const [prevEl, setPrevEl] = useState<HTMLButtonElement | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8 md:mb-12">
          <div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
              خدمات <span className="text-blue-600">پرطرفدار</span>
            </h2>
            <p className="text-gray-600">محبوب‌ترین خدمات کافی نت</p>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-bold text-lg group mt-2 lg:mt-0">
            همه خدمات
            <ChevronLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Swiper Container with Overflow Hidden */}
        <div className="relative overflow-hidden rounded-xl">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
            }}
            navigation={{
              nextEl,
              prevEl,
              disabledClass: "opacity-30 cursor-not-allowed",
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: true,
            }}
            className="!overflow-visible">
            {popularServices.map((service) => (
              <SwiperSlide key={service.id}>
                <Link to={`services/${service.id}`}>
                  <div className="px-2">
                    <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 h-full group">
                      {/* Image Container */}
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>

                        {/* Category Badge */}
                        <div className="absolute top-3 left-3">
                          <span className="bg-white/95 text-gray-800 px-3 py-1.5 rounded-full text-xs font-bold shadow">
                            {service.category}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-5">
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="text-lg font-bold text-gray-800 leading-tight flex-1">
                            {service.title}
                          </h3>
                          <div className="flex flex-col items-end ml-3">
                            <span className="text-xl font-bold text-blue-600 whitespace-nowrap">
                              {service.price.toLocaleString()}
                            </span>
                            <span className="text-xs text-gray-500">تومان</span>
                          </div>
                        </div>

                        <p className="text-gray-600 text-sm mb-4 leading-relaxed line-clamp-2">
                          {service.description}
                        </p>

                        {/* Stats */}
                        <div className="flex items-center justify-between text-gray-600 text-sm mb-5">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 text-yellow-500 fill-current" />
                              <span className="font-medium">
                                {service.rating}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{service.duration}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            <span>{service.users.toLocaleString()}</span>
                          </div>
                        </div>

                        {/* Button */}
                        <Link
                          to={`/services/${service.id}`}
                          className="block w-full text-center bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 rounded-lg transition-all duration-300 shadow hover:shadow-lg active:scale-[0.98]">
                          انتخاب سرویس
                        </Link>
                      </div>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Buttons */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              ref={setPrevEl}
              className="w-12 h-12 rounded-full bg-white border border-gray-300 hover:border-blue-500 flex items-center justify-center text-gray-700 hover:text-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 group"
              aria-label="خدمت قبلی">
              <ChevronRight className="h-5 w-5 group-hover:-translate-x-0.5 transition-transform" />
            </button>

            <div className="text-gray-500 text-sm">مشاهده خدمات بیشتر</div>

            <button
              ref={setNextEl}
              className="w-12 h-12 rounded-full bg-white border border-gray-300 hover:border-blue-500 flex items-center justify-center text-gray-700 hover:text-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 group"
              aria-label="خدمت بعدی">
              <ChevronLeft className="h-5 w-5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Navigation */}
          {/* {isMobile && (
            <div className="flex justify-center gap-4 mt-6">
              <button
                ref={setPrevEl}
                className="w-10 h-10 rounded-full bg-white border border-gray-300 hover:border-blue-500 flex items-center justify-center text-gray-700 hover:text-blue-600 transition-all duration-300 shadow hover:shadow-md active:scale-95"
                aria-label="خدمت قبلی"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                ref={setNextEl}
                className="w-10 h-10 rounded-full bg-white border border-gray-300 hover:border-blue-500 flex items-center justify-center text-gray-700 hover:text-blue-600 transition-all duration-300 shadow hover:shadow-md active:scale-95"
                aria-label="خدمت بعدی"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            </div>
          )} */}
        </div>
      </div>

      {/* CSS to hide extra cards */}
      <style jsx global>{`
        /* Hide overflow for the entire section */
        section.bg-gradient-to-b {
          overflow: hidden !important;
        }

        /* Container overflow hidden */
        .container.mx-auto {
          overflow: hidden !important;
        }

        /* Swiper container - only show visible slides */
        .swiper {
          overflow: hidden !important;
          width: 100% !important;
        }

        /* Swiper wrapper - prevent extra width */
        .swiper-wrapper {
          width: fit-content !important;
        }

        /* Each slide - exact width calculation */
        .swiper-slide {
          width: calc(100vw - 2rem) !important;
        }

        @media (min-width: 640px) {
          .swiper-slide {
            width: calc((100vw - 4rem) / 2) !important;
          }
        }

        @media (min-width: 1024px) {
          .swiper-slide {
            width: calc((100vw - 6rem) / 3) !important;
          }
        }

        @media (min-width: 1280px) {
          .swiper-slide {
            width: calc((1200px - 6rem) / 3) !important;
          }
        }

        /* Hide navigation arrows when disabled */
        .swiper-button-disabled {
          opacity: 0.3 !important;
          cursor: not-allowed !important;
        }

        /* Line clamp for description */
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* Prevent horizontal scroll */
        body {
          overflow-x: hidden !important;
        }

        /* Ensure parent containers hide overflow */
        .relative.overflow-hidden {
          overflow: hidden !important;
        }
      `}</style>
    </section>
  );
}
