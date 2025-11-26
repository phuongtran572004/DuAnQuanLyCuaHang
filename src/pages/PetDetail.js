import React from 'react';
import { useParams } from 'react-router-dom';

const PetDetail = () => {
  const { id } = useParams();
  const pet = { id, name: 'Max', species: 'Chó', breed: 'Golden Retriever', age: 3, weight: '32kg', height: '58cm', image: '🐕' };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Chi tiết thú cưng</h1>
      <div className="bg-white rounded-2xl p-8 shadow-sm">
        <div className="text-center text-9xl mb-6">{pet.image}</div>
        <h2 className="text-2xl font-bold text-center mb-6">{pet.name}</h2>
        <div className="grid grid-cols-2 gap-4 text-center">
          <div><span className="text-gray-600">Loài:</span> <span className="font-medium">{pet.species}</span></div>
          <div><span className="text-gray-600">Giống:</span> <span className="font-medium">{pet.breed}</span></div>
          <div><span className="text-gray-600">Tuổi:</span> <span className="font-medium">{pet.age} tuổi</span></div>
          <div><span className="text-gray-600">Cân nặng:</span> <span className="font-medium">{pet.weight}</span></div>
        </div>
      </div>
    </div>
  );
};

export default PetDetail;
