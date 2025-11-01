
import React from 'react';
import { Member } from '../types';
import MemberCard from '../components/MemberCard';

const members: Member[] = [
  { id: 1, name: "Alice", avatarUrl: "https://picsum.photos/seed/alice/100/100", dishesCreated: 12, bio: "Loves Italian food and experimenting with new pasta sauces." },
  { id: 2, name: "Bob", avatarUrl: "https://picsum.photos/seed/bob/100/100", dishesCreated: 8, bio: "A health enthusiast who enjoys creating nutritious and tasty salads." },
  { id: 3, name: "Charlie", avatarUrl: "https://picsum.photos/seed/charlie/100/100", dishesCreated: 25, bio: "Master of comfort food. Believes risotto can solve any problem." },
  { id: 4, name: "Diana", avatarUrl: "https://picsum.photos/seed/diana/100/100", dishesCreated: 5, bio: "Breakfast is the most important meal of the day! Smoothie bowl queen." },
  { id: 5, name: "Eve", avatarUrl: "https://picsum.photos/seed/eve/100/100", dishesCreated: 18, bio: "Expert in roasting and grilling. Sunday family dinners are her specialty." },
  { id: 6, name: "Frank", avatarUrl: "https://picsum.photos/seed/frank/100/100", dishesCreated: 3, bio: "New to cooking but passionate about Asian-inspired quick meals." },
];

const MembersPage: React.FC = () => {
  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif font-bold text-brand-dark">Our Talented Members</h1>
        <p className="mt-2 text-lg text-gray-600">Meet the amazing home chefs behind the delicious dishes.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {members.map(member => (
          <MemberCard key={member.id} member={member} />
        ))}
      </div>
    </div>
  );
};

export default MembersPage;
