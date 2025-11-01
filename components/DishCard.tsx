
import React from 'react';
import { CommunityDish } from '../types';

interface DishCardProps {
  dish: CommunityDish;
}

const DishCard: React.FC<DishCardProps> = ({ dish }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
      <img src={dish.imageUrl} alt={dish.title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-bold font-serif text-brand-dark">{dish.title}</h3>
        <div className="flex items-center mt-2">
          <img src={dish.authorAvatar} alt={dish.author} className="w-8 h-8 rounded-full mr-2" />
          <span className="text-sm text-gray-600">by {dish.author}</span>
        </div>
      </div>
    </div>
  );
};

export default DishCard;
