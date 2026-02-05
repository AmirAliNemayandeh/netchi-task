// src/components/services/ServiceCard.tsx
import { Star, Clock, Users, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Service } from '../../types';

interface ServiceCardProps {
  service: Service;
  viewMode: 'grid' | 'list';
}

export default function ServiceCard({ service, viewMode }: ServiceCardProps) {
  if (viewMode === 'list') {
    return (
      <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
        <div className="flex flex-col md:flex-row">
          {/* Image */}
          <div className="md:w-1/3 relative">
            <div className="h-64 md:h-full">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 text-gray-800 px-3 py-1.5 rounded-full text-sm font-bold shadow">
                  {service.category}
                </span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="md:w-2/3 p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {service.description}
                </p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">
                  {service.price.toLocaleString()}
                </div>
                <div className="text-sm text-gray-500">تومان</div>
              </div>
            </div>

            {/* Features */}
            <div className="mb-6">
              <h4 className="font-medium text-gray-700 mb-2">ویژگی‌ها:</h4>
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature, index) => (
                  <span
                    key={index}
                    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-sm"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats and Button */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6 text-gray-600">
                <div className="flex items-center gap-1.5">
                  <Star className="h-5 w-5 text-yellow-500 fill-current" />
                  <span className="font-medium">{service.rating}</span>
                  <span className="text-sm">(۵)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  <span>{service.duration}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="h-4 w-4" />
                  <span>{service.users.toLocaleString()} کاربر</span>
                </div>
              </div>

              <Link
                to={`/services/${service.id}`}
                className="block w-full text-center bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 rounded-lg transition-all duration-300 shadow hover:shadow-lg active:scale-[0.98]"
              >
                مشاهده جزئیات
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid View
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 h-full group">
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>

        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className="bg-white/95 text-gray-800 px-3 py-1.5 rounded-full text-xs font-bold shadow">
            {service.category}
          </span>
        </div>

        {/* Gradient Corner */}
        {/* <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${service.color} rounded-bl-2xl`}></div> */}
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

        {/* Features - Limited to 2 */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-1.5">
            {service.features.slice(0, 2).map((feature, index) => (
              <span
                key={index}
                className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
              >
                {feature}
              </span>
            ))}
            {service.features.length > 2 && (
              <span className="text-xs text-gray-500">
                +{service.features.length - 2} بیشتر
              </span>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-gray-600 text-sm mb-5">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 text-yellow-500 fill-current" />
              <span className="font-medium">{service.rating}</span>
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
          className="block w-full text-center bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 rounded-lg transition-all duration-300 shadow hover:shadow-lg active:scale-[0.98]"
        >
          انتخاب سرویس
        </Link>
      </div>
    </div>
  );
}