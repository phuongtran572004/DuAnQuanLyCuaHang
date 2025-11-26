import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag } from 'lucide-react';

const Cart = () => {
  const cartItems = [
    { id: 1, name: 'Premium Dog Food 5kg', price: 350000, quantity: 1, image: '🐕' },
    { id: 2, name: 'Interactive Toy Set', price: 280000, quantity: 2, image: '🎮' }
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 15000;
  const tax = 4000;
  const total = subtotal + shipping + tax;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-gray-900">Giỏ hàng</h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-16">
          <ShoppingBag className="w-24 h-24 mx-auto text-gray-300 mb-4" />
          <p className="text-xl text-gray-600 mb-6">Giỏ hàng trống</p>
          <Link to="/shop" className="px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 inline-block">
            Tiếp tục mua sắm
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl p-6 flex items-center space-x-6 shadow-sm">
                <div className="w-24 h-24 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl flex items-center justify-center text-4xl">
                  {item.image}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">{item.name}</h3>
                  <p className="text-purple-600 font-medium">{item.price.toLocaleString('vi-VN')} ₫</p>
                </div>
                <div className="flex items-center space-x-4">
                  <button className="w-8 h-8 rounded-lg border-2 border-gray-200 flex items-center justify-center">-</button>
                  <span className="w-8 text-center font-medium">{item.quantity}</span>
                  <button className="w-8 h-8 rounded-lg border-2 border-gray-200 flex items-center justify-center">+</button>
                </div>
                <button className="text-red-500 hover:text-red-700">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm h-fit space-y-4">
            <h2 className="text-xl font-bold text-gray-900">Tóm tắt đơn hàng</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Tổng phụ</span>
                <span className="font-medium">{subtotal.toLocaleString('vi-VN')} ₫</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Vận chuyển</span>
                <span className="font-medium">{shipping.toLocaleString('vi-VN')} ₫</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Thuế</span>
                <span className="font-medium">{tax.toLocaleString('vi-VN')} ₫</span>
              </div>
            </div>
            <div className="border-t pt-4">
              <div className="flex justify-between text-lg font-bold">
                <span>Tổng cộng</span>
                <span className="text-purple-600">{total.toLocaleString('vi-VN')} ₫</span>
              </div>
            </div>
            <Link to="/checkout" className="block w-full py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-xl font-semibold text-center hover:shadow-lg transition-all">
              Tiến hành thanh toán
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
