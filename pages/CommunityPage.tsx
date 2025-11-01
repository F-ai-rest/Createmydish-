
import React from 'react';
import { CommunityDish } from '../types';
import DishCard from '../components/DishCard';

const communityDishes: CommunityDish[] = [
  { id: 1, title: "Spicy Tomato & Basil Pasta", imageUrl: "https://picsum.photos/seed/pasta/400/300", author: "Alice", authorAvatar: "https://picsum.photos/seed/alice/40/40" },
  { id: 2, title: "Avocado Chicken Salad", imageUrl: "https://picsum.photos/seed/salad/400/300", author: "Bob", authorAvatar: "https://picsum.photos/seed/bob/40/40" },
  { id: 3, title: "Mushroom Risotto", imageUrl: "https://picsum.photos/seed/risotto/400/300", author: "Charlie", authorAvatar: "https://picsum.photos/seed/charlie/40/40" },
  { id: 4, title: "Berry Smoothie Bowl", imageUrl: "https://picsum.photos/seed/smoothie/400/300", author: "Diana", authorAvatar: "https://picsum.photos/seed/diana/40/40" },
  { id: 5, title: "Lemon Herb Roasted Chicken", imageUrl: "https://picsum.photos/seed/chicken/400/300", author: "Eve", authorAvatar: "https://picsum.photos/seed/eve/40/40" },
  { id: 6, title: "Quinoa Veggie Stir-fry", imageUrl: "https://picsum.photos/seed/stirfry/400/300", author: "Frank", authorAvatar: "https://picsum.photos/seed/frank/40/40" },
];

const CommunityPage: React.FC = () => {
  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif font-bold text-brand-dark">Community Dishes</h1>
        <p className="mt-2 text-lg text-gray-600">Get inspired by creations from our community of food lovers.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {communityDishes.map(dish => (
          <DishCard key={dish.id} dish={dish} />
        ))}
      </div>
    </div>
  );
};

export default CommunityPage;
