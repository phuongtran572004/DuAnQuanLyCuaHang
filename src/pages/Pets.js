import React from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';

const Pets = () => {
  const pets = [
    { id: 1, name: 'Max', species: 'Chó', breed: 'Golden Retriever', age: 3, image: '🐕' },
    { id: 2, name: 'Luna', species: 'Mèo', breed: 'Persian', age: 2, image: '🐱' },
    { id: 3, name: 'Charlie', species: 'Chó', breed: 'Pembroke Corgi', age: 1, image: '🐶' }
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Thú cưng của tôi</h1>
          <p className="text-gray-600">{pets.length} Bạn đồng hành</p>
        </div>
        <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-xl font-semibold flex items-center space-x-2 hover:shadow-lg transition-all">
          <Plus className="w-5 h-5" />
          <span>Thêm thú cưng</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {pets.map((pet) => (
          <Link key={pet.id} to={`/pets/${pet.id}`} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all">
            <div className="aspect-square bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center text-8xl">
              {pet.image}
            </div>
            <div className="p-6 space-y-3">
              <h3 className="text-xl font-bold text-gray-900">{pet.name}</h3>
              <div className="space-y-1 text-sm text-gray-600">
                <p><span className="font-medium">Loài:</span> {pet.species}</p>
                <p><span className="font-medium">Giống:</span> {pet.breed}</p>
                <p><span className="font-medium">Tuổi:</span> {pet.age} tuổi</p>
              </div>
              <button className="w-full py-2 bg-purple-100 text-purple-600 rounded-lg font-medium hover:bg-purple-200 transition-colors">
                Xem chi tiết
              </button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Pets;
