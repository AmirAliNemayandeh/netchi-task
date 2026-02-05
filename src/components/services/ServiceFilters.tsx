import { X, Filter } from 'lucide-react';
import { useState } from 'react';

interface ServiceFiltersProps {
  priceRange: [number, number];
  onPriceChange: (range: [number, number]) => void;
  onClose: () => void;
}

export default function ServiceFilters({ priceRange, onPriceChange, onClose }: ServiceFiltersProps) {
  const [localPriceRange, setLocalPriceRange] = useState<[number, number]>(priceRange);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);

  const categories = [
    'اینترنت',
    'پرینت',
    'اسکن',
    'گرافیک',
    'گیمینگ',
    'خدمات اداری'
  ];

  const features = [
    'فوری',
    'پروژه‌ای',
    'پشتیبانی 24/7',
    'کیفیت بالا',
    'قیمت مناسب'
  ];

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleFeatureToggle = (feature: string) => {
    setSelectedFeatures(prev =>
      prev.includes(feature)
        ? prev.filter(f => f !== feature)
        : [...prev, feature]
    );
  };

  const handleApply = () => {
    onPriceChange(localPriceRange);
    onClose();
  };

  const handleReset = () => {
    setLocalPriceRange([0, 100000]);
    setSelectedCategories([]);
    setSelectedFeatures([]);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 mb-8">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5 text-blue-600" />
          <h3 className="text-lg font-bold text-gray-800">فیلترهای پیشرفته</h3>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X className="h-5 w-5 text-gray-500" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Price Range */}
        <div>
          <h4 className="font-medium text-gray-700 mb-4">محدوده قیمت</h4>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>از {localPriceRange[0].toLocaleString()} تومان</span>
                <span>تا {localPriceRange[1].toLocaleString()} تومان</span>
              </div>
              <input
                type="range"
                min="0"
                max="100000"
                step="1000"
                value={localPriceRange[0]}
                onChange={(e) => setLocalPriceRange([Number(e.target.value), localPriceRange[1]])}
                className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
              />
              <input
                type="range"
                min="0"
                max="100000"
                step="1000"
                value={localPriceRange[1]}
                onChange={(e) => setLocalPriceRange([localPriceRange[0], Number(e.target.value)])}
                className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer mt-2"
              />
            </div>
            <div className="flex gap-2">
              <input
                type="number"
                value={localPriceRange[0]}
                onChange={(e) => setLocalPriceRange([Number(e.target.value), localPriceRange[1]])}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="حداقل"
              />
              <input
                type="number"
                value={localPriceRange[1]}
                onChange={(e) => setLocalPriceRange([localPriceRange[0], Number(e.target.value)])}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="حداکثر"
              />
            </div>
          </div>
        </div>

        {/* Categories */}
        <div>
          <h4 className="font-medium text-gray-700 mb-4">دسته‌بندی</h4>
          <div className="space-y-2">
            {categories.map((category) => (
              <label
                key={category}
                className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => handleCategoryToggle(category)}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                <span className="text-gray-700">{category}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Features */}
        <div>
          <h4 className="font-medium text-gray-700 mb-4">ویژگی‌ها</h4>
          <div className="space-y-2">
            {features.map((feature) => (
              <label
                key={feature}
                className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedFeatures.includes(feature)}
                  onChange={() => handleFeatureToggle(feature)}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                <span className="text-gray-700">{feature}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-gray-100">
        <button
          onClick={handleReset}
          className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
        >
          بازنشانی فیلترها
        </button>
        <button
          onClick={handleApply}
          className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-colors font-medium shadow-lg hover:shadow-xl"
        >
          اعمال فیلترها
        </button>
      </div>
    </div>
  );
}