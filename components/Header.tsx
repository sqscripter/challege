
import React, { useState } from 'react';
import SearchAssistant from './SearchAssistant';

interface HeaderProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

const Header: React.FC<HeaderProps> = ({ darkMode, onToggleDarkMode }) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-[#0a0f14]/80 backdrop-blur-md px-4 md:px-10 lg:px-20 py-3">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between whitespace-nowrap">
        <div className="flex items-center gap-10">
          {/* Logo */}
          <div className="flex items-center gap-3 text-primary group cursor-pointer">
            <div className="size-8 transition-transform group-hover:scale-110">
              <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M36.7273 44C33.9891 44 31.6043 39.8386 30.3636 33.69C29.123 39.8386 26.7382 44 24 44C21.2618 44 18.877 39.8386 17.6364 33.69C16.3957 39.8386 14.0109 44 11.2727 44C7.25611 44 4 35.0457 4 24C4 12.9543 7.25611 4 11.2727 4C14.0109 4 16.3957 8.16144 17.6364 14.31C18.877 8.16144 21.2618 4 24 4C26.7382 4 29.123 8.16144 30.3636 14.31C31.6043 8.16144 33.9891 4 36.7273 4C40.7439 4 44 12.9543 44 24C44 35.0457 40.7439 44 36.7273 44Z"></path>
              </svg>
            </div>
            <h2 className="text-[#111418] dark:text-white text-2xl font-black leading-tight tracking-tighter">EduPortal</h2>
          </div>

          <SearchAssistant />
        </div>

        <div className="flex items-center gap-6">
          <nav className="hidden lg:flex items-center gap-8">
            <a className="text-primary text-sm font-bold" href="#">Dashboard</a>
            <a className="text-[#111418] dark:text-gray-300 text-sm font-medium hover:text-primary transition-colors" href="#">Courses</a>
            <a className="text-[#111418] dark:text-gray-300 text-sm font-medium hover:text-primary transition-colors" href="#">Library</a>
            <a className="text-[#111418] dark:text-gray-300 text-sm font-medium hover:text-primary transition-colors" href="#">Settings</a>
          </nav>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={onToggleDarkMode}
              className="flex items-center justify-center rounded-xl size-10 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-primary/10 hover:text-primary transition-all shadow-sm"
              title="Toggle theme"
            >
              <span className="material-symbols-outlined text-xl">
                {darkMode ? 'light_mode' : 'dark_mode'}
              </span>
            </button>
            
            <button className="relative flex items-center justify-center rounded-xl size-10 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-primary/10 hover:text-primary transition-all shadow-sm">
              <span className="material-symbols-outlined text-xl">notifications</span>
              <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-800"></span>
            </button>
            
            <div className="ml-2 bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-primary ring-4 ring-primary/5 cursor-pointer hover:scale-105 transition-transform" 
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBpz0Yzu2m_HEk2MHmlVkVr2MlYG8gnqF0dxHGYFREls0W2Ro6Kqu1ToA-DCdf8LjVHWYVibwuzGsGd3c_CH2FdR_Wg96QZR4MdHdi1swrYYPqJsLjrIhfYLVUWCcKkTcvdBJCCnEHzPT6xSrRvhfS1DxWWf351StFuCoiOj2u9KG-1_r2BokcbQ22f9qx_Npmsk4itL0WXV00W0eeFg0i-avknxAYHmKxUDRgK0JtZYziwsNNXWR83ISeWwAERJyquLiAHe3_b48o")' }}
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
