
import React from 'react';
import { Member } from '../types';

interface MemberCardProps {
  member: Member;
}

const MemberCard: React.FC<MemberCardProps> = ({ member }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 text-center transform hover:scale-105 transition-transform duration-300">
      <img src={member.avatarUrl} alt={member.name} className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-brand-secondary" />
      <h3 className="text-xl font-bold font-serif text-brand-dark">{member.name}</h3>
      <p className="text-brand-primary font-semibold mt-1">{member.dishesCreated} Dishes Created</p>
      <p className="text-gray-600 mt-3 text-sm">{member.bio}</p>
    </div>
  );
};

export default MemberCard;
