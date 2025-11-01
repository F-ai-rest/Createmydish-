
import React from 'react';
import { Page } from '../types';

interface HeaderProps {
    currentPage: Page;
    setCurrentPage: (page: Page) => void;
}

const NavLink: React.FC<{
    page: Page;
    currentPage: Page;
    setCurrentPage: (page: Page) => void;
    children: React.ReactNode;
}> = ({ page, currentPage, setCurrentPage, children }) => {
    const isActive = currentPage === page;
    return (
        <button
            onClick={() => setCurrentPage(page)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
                isActive
                    ? 'bg-brand-primary text-white'
                    : 'text-brand-dark hover:bg-brand-secondary'
            }`}
        >
            {children}
        </button>
    );
};


const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
    return (
        <header className="bg-brand-light/80 backdrop-blur-sm sticky top-0 z-50 shadow-md">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center py-4">
                    <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setCurrentPage(Page.Home)}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-primary" viewBox="0 0 20 20" fill="currentColor">
                           <path d="M10 2a6 6 0 00-6 6c0 1.887.86 3.633 2.22 4.73l-2.53 3.8a.5.5 0 00.82.54l3.8-2.53A6 6 0 1010 2zm0 10a4 4 0 110-8 4 4 0 010 8z" />
                           <path d="M7 6a1 1 0 011-1h4a1 1 0 110 2H8a1 1 0 01-1-1z" />
                        </svg>
                        <h1 className="text-2xl font-serif text-brand-dark">CreateMyDish AI</h1>
                    </div>
                    <nav className="flex items-center space-x-2">
                        <NavLink page={Page.Home} currentPage={currentPage} setCurrentPage={setCurrentPage}>Home</NavLink>
                        <NavLink page={Page.Community} currentPage={currentPage} setCurrentPage={setCurrentPage}>Community</NavLink>
                        <NavLink page={Page.Members} currentPage={currentPage} setCurrentPage={setCurrentPage}>Members</NavLink>
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;
