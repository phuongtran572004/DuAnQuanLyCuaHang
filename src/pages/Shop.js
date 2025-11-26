import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal, ShoppingBag } from 'lucide-react';

const Shop = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');

  const categories = ['Tất cả', 'Thức ăn', 'Đồ chơi', 'Phụ kiện', 'Dụng cụ'];
  const priceRanges = [
    { label: 'Tất cả', value: 'all' },
    { label: '0 - 200k', value: '0-200000' },
    { label: '200k - 500k', value: '200000-500000' },
    { label: 'Trên 500k', value: '500000+' }
  ];

  const products = [
    {
      id: 1,
      name: 'Premium Dog Food 5kg',
      price: 350000,
      rating: 4.8,
      reviews: 234,
      image: '🐕',
      category: 'Thức ăn',
      stock: 45
    },
    {
      id: 2,
      name: 'Cat Scratching Post',
      price: 450000,
      rating: 4.5,
      reviews: 156,
      image: '🐱',
      category: 'Đồ chơi',
      stock: 12
    },
    {
      id: 3,
      name: 'Pet Carrier Bag',
      price: 680000,
      rating: 4.6,
      reviews: 89,
      image: '👜',
      category: 'Phụ kiện',
      stock: 0
    },
    {
      id: 4,
      name: 'Interactive Toy Set',
      price: 280000,
      rating: 4.9,
      reviews: 312,
      image: '🎮',
      category: 'Đồ chơi',
      stock: 67
    },
    {
      id: 5,
      name: 'Dental Chew Treats',
      price: 120000,
      rating: 4.7,
      reviews: 445,
      image: '🦷',
      category: 'Thức ăn',
      stock: 28
    },
    {
      id: 6,
      name: 'Pet Grooming Kit',
      price: 590000,
      rating: 4.8,
      reviews: 178,
      image: '✂️',
      category: 'Dụng cụ',
      stock: 15
    },
    {
      id: 7,
      name: 'Cozy Pet Bed',
      price: 420000,
      rating: 4.9,
      reviews: 267,
      image: '🛏️',
      category: 'Phụ kiện',
      stock: 23
    },
    {
      id: 8,
      name: 'Organic Cat Food',
      price: 380000,
      rating: 4.6,
      reviews: 198,
      image: '🥘',
      category: 'Thức ăn',
      stock: 34
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Cửa hàng</h1>
          <p className="text-gray-600">8 sản phẩm</p>
        </div>

        {/* Search Bar */}
        <div className="w-full md:w-96">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm sản phẩm..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-100 transition-all"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="lg:w-64 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Bộ lọc</h3>
              <SlidersHorizontal className="w-5 h-5 text-gray-400" />
            </div>

            {/* Category Filter */}
            <div className="mb-6">
              <h4 className="text-sm font-medium text-gray-700 mb-3">Danh mục</h4>
              <div className="space-y-2">
                {categories.map((category) => (
                  <label key={category} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === category}
                      onChange={() => setSelectedCategory(category)}
                      className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-500"
                    />
                    <span className="text-sm text-gray-700">{category}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range Filter */}
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-3">Khoảng giá</h4>
              <div className="space-y-2">
                {priceRanges.map((range) => (
                  <label key={range.value} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="price"
                      checked={priceRange === range.value}
                      onChange={() => setPriceRange(range.value)}
                      className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-500"
                    />
                    <span className="text-sm text-gray-700">{range.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group"
              >
                <Link to={`/product/${product.id}`}>
                  <div className="aspect-square bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center text-8xl">
                    {product.image}
                  </div>
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                        {product.category}
                      </span>
                      <div className="flex items-center space-x-1">
                        <span className="text-yellow-400">★</span>
                        <span className="text-sm font-medium text-gray-700">{product.rating}</span>
                        <span className="text-xs text-gray-500">({product.reviews})</span>
                      </div>
                    </div>
                    <h3 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-purple-600">
                        {product.price.toLocaleString('vi-VN')} ₫
                      </span>
                    </div>
                    {product.stock === 0 ? (
                      <span className="text-sm text-red-600 font-medium">Hết hàng</span>
                    ) : product.stock < 20 ? (
                      <span className="text-sm text-orange-600 font-medium">
                        Sắp hết ({product.stock} cái)
                      </span>
                    ) : (
                      <span className="text-sm text-green-600 font-medium">
                        Còn hàng ({product.stock} cái)
                      </span>
                    )}
                  </div>
                </Link>
                <div className="px-5 pb-5">
                  <button
                    disabled={product.stock === 0}
                    className="w-full py-3 bg-purple-600 text-white rounded-xl font-medium hover:bg-purple-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    <span>{product.stock === 0 ? 'Hết hàng' : 'Thêm vào giỏ'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
