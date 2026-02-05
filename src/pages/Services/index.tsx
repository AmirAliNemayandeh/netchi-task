// src/pages/Services/index.tsx
import { useState } from "react";
import { Search, Filter, ChevronDown, Grid, List } from "lucide-react";
import ServiceCard from "../../components/services/ServiceCard";
import ServiceFilters from "../../components/services/ServiceFilters";
import type { Service, ServiceCategory } from "../../types";
import { Link } from "react-router-dom";
import { allServices, getAllCategories } from "../../data/services";

const categories = [
  { id: "همه", name: "همه خدمات", count: 9 },
  { id: "اینترنت", name: "اینترنت", count: 1 },
  { id: "پرینت", name: "پرینت", count: 1 },
  { id: "اسکن", name: "اسکن", count: 1 },
  { id: "گرافیک", name: "گرافیک", count: 2 },
  { id: "گیمینگ", name: "گیمینگ", count: 2 },
  { id: "خدمات اداری", name: "خدمات اداری", count: 2 },
];

export default function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategory>("همه");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState<
    "popularity" | "price-low" | "price-high" | "rating"
  >("popularity");
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);

  // فیلتر کردن خدمات
  const filteredServices = allServices
    .filter((service) => {
      // فیلتر دسته‌بندی
      if (selectedCategory !== "همه" && service.category !== selectedCategory) {
        return false;
      }

      // فیلتر جستجو
      if (
        searchQuery &&
        !service.title.includes(searchQuery) &&
        !service.description.includes(searchQuery)
      ) {
        return false;
      }

      // فیلتر قیمت
      if (service.price < priceRange[0] || service.price > priceRange[1]) {
        return false;
      }

      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "popularity":
        default:
          return b.users - a.users;
      }
    });

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="text-center text-white max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              ویترین خدمات
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              انتخاب از بین بهترین خدمات کافی نت با قیمت‌های مناسب
            </p>

            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="جستجوی خدمات مورد نظر..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-12 py-4 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Controls */}
      <section>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() =>
                    setSelectedCategory(category.id as ServiceCategory)
                  }
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                    selectedCategory === category.id
                      ? "bg-blue-600 text-white shadow-lg"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}>
                  {category.name}
                  <span className="mr-2 text-sm opacity-75">
                    ({category.count})
                  </span>
                </button>
              ))}
            </div>

            {/* View Controls */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded transition-colors ${
                    viewMode === "grid"
                      ? "bg-white shadow"
                      : "hover:bg-gray-200"
                  }`}>
                  <Grid className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded transition-colors ${
                    viewMode === "list"
                      ? "bg-white shadow"
                      : "hover:bg-gray-200"
                  }`}>
                  <List className="h-5 w-5" />
                </button>
              </div>

              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="appearance-none bg-gray-100 border border-gray-300 rounded-lg px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="popularity">محبوب‌ترین</option>
                  <option value="rating">بالاترین امتیاز</option>
                  <option value="price-low">قیمت کم به زیاد</option>
                  <option value="price-high">قیمت زیاد به کم</option>
                </select>
                <ChevronDown className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
              </div>

              {/* Filter Button */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg transition-colors">
                <Filter className="h-5 w-5" />
                فیلتر
              </button>
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <ServiceFilters
              priceRange={priceRange}
              onPriceChange={setPriceRange}
              onClose={() => setShowFilters(false)}
            />
          )}

          {/* Results Info */}
          <div className="mb-6 p-4 bg-blue-50 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-blue-600">
                  {filteredServices.length}
                </span>
                <span className="text-gray-600"> خدمت یافت شد</span>
              </div>
              <div className="text-sm text-gray-500">
                {selectedCategory !== "همه" && (
                  <span className="ml-4">
                    دسته‌بندی:{" "}
                    {categories.find((c) => c.id === selectedCategory)?.name}
                  </span>
                )}
                {searchQuery && (
                  <span className="ml-4">جستجو: "{searchQuery}"</span>
                )}
              </div>
            </div>
          </div>

          {/* Services Grid/List */}
          {filteredServices.length > 0 ? (
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                  : "space-y-6"
              }>
              {filteredServices.map((service) => (
                <Link to={`${service.id}`}>
                  <ServiceCard
                    key={service.id}
                    service={service}
                    viewMode={viewMode}
                  />
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-gray-400 mb-4">
                <Search className="h-16 w-16 mx-auto" />
              </div>
              <h3 className="text-xl font-bold text-gray-700 mb-2">
                خدمتی یافت نشد
              </h3>
              <p className="text-gray-500">
                با تنظیمات فعلی هیچ خدمتی پیدا نشد. لطفاً فیلترها را تغییر دهید.
              </p>
            </div>
          )}

          {/* Pagination */}
          {filteredServices.length > 0 && (
            <div className="flex justify-center items-center gap-4 m-12 ">
              <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                قبلی
              </button>
              <div className="flex gap-2">
                {[1, 2, 3].map((page) => (
                  <button
                    key={page}
                    className={`w-10 h-10 rounded-lg transition-colors ${
                      page === 1
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 hover:bg-gray-200"
                    }`}>
                    {page}
                  </button>
                ))}
              </div>
              <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                بعدی
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
