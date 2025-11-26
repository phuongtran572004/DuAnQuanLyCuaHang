import React from 'react';
import { Calendar } from 'lucide-react';

const Appointments = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Đặt lịch dịch vụ</h1>
      <div className="bg-white rounded-2xl p-12 shadow-sm text-center">
        <Calendar className="w-24 h-24 mx-auto text-purple-600 mb-4" />
        <p className="text-xl text-gray-600">Chức năng đặt lịch đang được phát triển...</p>
      </div>
    </div>
  );
};

export default Appointments;
