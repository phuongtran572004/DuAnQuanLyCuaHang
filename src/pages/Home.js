import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Truck, Shield, RotateCcw } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: Truck,
      title: 'Giao miễn phí',
      description: 'Đối với đơn hàng trên 100.000VND'
    },
    {
      icon: Shield,
      title: 'Bảo hành 1 năm',
      description: 'Chất lượng đảm bảo'
    },
    {
      icon: RotateCcw,
      title: 'Trả lại dễ dàng',
      description: 'Chính sách đổi trả trong 30 ngày'
    }
  ];

  const categories = [
    { name: 'Thức ăn', image: '🍖', color: 'from-orange-400 to-red-400' },
    { name: 'Đồ chơi', image: '🎾', color: 'from-blue-400 to-purple-400' },
    { name: 'Phụ kiện', image: '🎀', color: 'from-pink-400 to-purple-400' },
    { name: 'Dụng cụ', image: '🧰', color: 'from-green-400 to-teal-400' }
  ];

  const featuredProducts = [
    {
      id: 1,
      name: 'Premium Dog Food 5kg',
      price: 350000,
      rating: 4.8,
      image: '🐕',
      category: 'Thức ăn'
    },
    {
      id: 2,
      name: 'Cat Scratching Post',
      price: 450000,
      rating: 4.5,
      image: '🐱',
      category: 'Đồ chơi'
    },
    {
      id: 3,
      name: 'Pet Carrier Bag',
      price: 680000,
      rating: 4.6,
      image: '👜',
      category: 'Phụ kiện'
    },
    {
      id: 4,
      name: 'Interactive Toy Set',
      price: 280000,
      rating: 4.9,
      image: '🎮',
      category: 'Đồ chơi'
    }
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-100 via-pink-50 to-purple-50 rounded-3xl overflow-hidden">
        <div className="grid md:grid-cols-2 gap-8 items-center p-8 md:p-12">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Những thứ cần thiết cho{' '}
              <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                thú cưng cao cấp
              </span>
            </h1>
            <p className="text-lg text-gray-600">
              Khám phá bộ sưu tập sản phẩm chất lượng cao được tuyển chọn của chúng tôi 
              dành cho những người bạn đồng hành thân yêu của bạn
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/shop"
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all text-center"
              >
                Mua sắm ngay
              </Link>
              <Link
                to="/appointments"
                className="px-8 py-4 bg-white text-purple-600 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all border-2 border-purple-200 text-center"
              >
                Đặt dịch vụ
              </Link>
            </div>
          </div>
          <div className="flex justify-center items-center">
            <div className="text-9xl">🐾</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div
              key={index}
              className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Categories */}
      <section>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Danh mục sản phẩm</h2>
          <Link
            to="/shop"
            className="text-purple-600 hover:text-purple-700 font-medium flex items-center space-x-1"
          >
            <span>Xem tất cả</span>
            <span>→</span>
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category, index) => (
            <Link
              key={index}
              to={`/shop?category=${category.name}`}
              className="group"
            >
              <div className={`relative bg-gradient-to-br ${category.color} rounded-2xl p-8 aspect-square flex flex-col items-center justify-center space-y-3 hover:shadow-xl transition-all transform hover:scale-105`}>
                <div className="text-6xl">{category.image}</div>
                <h3 className="text-white font-semibold text-lg">{category.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Sản phẩm nổi bật</h2>
          <Link
            to="/shop"
            className="text-purple-600 hover:text-purple-700 font-medium flex items-center space-x-1"
          >
            <span>Xem tất cả</span>
            <span>→</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
            >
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
                  </div>
                </div>
                <h3 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-purple-600">
                    {product.price.toLocaleString('vi-VN')} ₫
                  </span>
                  <button className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center hover:bg-purple-600 hover:text-white transition-colors">
                    <ShoppingBag className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-3xl p-8 md:p-12 text-white">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">
            Bắt đầu hành trình chăm sóc thú cưng ngay hôm nay
          </h2>
          <p className="text-lg opacity-90">
            Đăng ký tài khoản để nhận ưu đãi đặc biệt và truy cập đầy đủ các dịch vụ chăm sóc thú cưng
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="px-8 py-4 bg-white text-purple-600 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all"
            >
              Tạo tài khoản ngay
            </Link>
            <Link
              to="/appointments"
              className="px-8 py-4 bg-purple-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all"
            >
              Đặt lịch chăm sóc
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
