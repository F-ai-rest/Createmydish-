
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CommunityPage from './pages/CommunityPage';
import MembersPage from './pages/MembersPage';
import { Page } from './types';


const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);

  const renderPage = useCallback(() => {
    switch (currentPage) {
      case Page.Home:
        return <HomePage />;
      case Page.Community:
        return <CommunityPage />;
      case Page.Members:
        return <MembersPage />;
      default:
        return <HomePage />;
    }
  }, [currentPage]);

  return (
    <div className="min-h-screen flex flex-col font-sans text-brand-dark">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-grow container mx-auto px-4 py-8">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
