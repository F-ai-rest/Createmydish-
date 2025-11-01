
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-brand-light mt-12">
      <div className="container mx-auto px-4 py-6 text-center">
        <p>&copy; {new Date().getFullYear()} CreateMyDish AI. All rights reserved.</p>
        <p className="text-sm text-gray-400 mt-1">Powered by Gemini</p>
      </div>
    </footer>
  );
};

export default Footer;
