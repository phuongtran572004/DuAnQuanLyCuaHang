import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, Heart, Star, Truck, Shield, RotateCcw } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);

  const product = {
    id: id,
    name: 'Premium Dog Food 5kg',
    price: 350000,
    rating: 4.8,
    reviews: 234,
    image: '🐕',
    category: 'Thức ăn',
    stock: 45,
    description: 'Thức ăn cao cấp dành cho chó với đầy đủ dinh dưỡng cần thiết. Được chế biến từ các nguyên liệu tự nhiên, không chất bảo quản.'
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-600">
        <Link to="/" className="hover:text-purple-600">Trang chủ</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-purple-600">Cửa hàng</Link>
        <span>/</span>
        <span className="text-gray-900">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Image */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl aspect-square flex items-center justify-center text-9xl">
          {product.image}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <span className="text-sm font-medium text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
              {product.category}
            </span>
            <h1 className="text-3xl font-bold text-gray-900 mt-4">{product.name}</h1>
            <div className="flex items-center space-x-4 mt-3">
              <div className="flex items-center space-x-1">
                <Star className="w-5 h-5 text-yellow-400 fill-current" />
                <span className="font-medium">{product.rating}</span>
              </div>
              <span className="text-gray-500">({product.reviews} đánh giá)</span>
            </div>
          </div>

          <div className="text-4xl font-bold text-purple-600">
            {product.price.toLocaleString('vi-VN')} ₫
          </div>

          <p className="text-gray-600 leading-relaxed">{product.description}</p>

          {/* Quantity */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Số lượng</label>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 rounded-lg border-2 border-gray-200 hover:border-purple-500 flex items-center justify-center"
              >
                -
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 rounded-lg border-2 border-gray-200 hover:border-purple-500 flex items-center justify-center"
              >
                +
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <button className="flex-1 py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-xl font-semibold flex items-center justify-center space-x-2 hover:shadow-lg transition-all">
              <ShoppingBag className="w-5 h-5" />
              <span>Thêm vào giỏ</span>
            </button>
            <button className="w-14 h-14 border-2 border-gray-200 rounded-xl flex items-center justify-center hover:border-purple-500 hover:text-purple-600 transition-colors">
              <Heart className="w-6 h-6" />
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t">
            <div className="text-center space-y-2">
              <Truck className="w-6 h-6 mx-auto text-purple-600" />
              <p className="text-xs text-gray-600">Giao miễn phí</p>
            </div>
            <div className="text-center space-y-2">
              <Shield className="w-6 h-6 mx-auto text-purple-600" />
              <p className="text-xs text-gray-600">Bảo hành 1 năm</p>
            </div>
            <div className="text-center space-y-2">
              <RotateCcw className="w-6 h-6 mx-auto text-purple-600" />
              <p className="text-xs text-gray-600">Đổi trả dễ dàng</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
