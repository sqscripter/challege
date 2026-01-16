
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 mt-20 py-12 px-4 md:px-10 lg:px-20">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-3 text-primary">
          <span className="material-symbols-outlined text-3xl font-black">school</span>
          <span className="font-black text-2xl tracking-tighter text-[#111418] dark:text-white">EduPortal</span>
        </div>
        
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 text-sm text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest">
          <a className="hover:text-primary transition-colors" href="#">Help Center</a>
          <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
          <a className="hover:text-primary transition-colors" href="#">Contact Faculty</a>
          <a className="hover:text-primary transition-colors" href="#">System Status</a>
        </div>
        
        <div className="text-right">
          <p className="text-xs text-gray-400 font-medium">© 2023 Western Heights University.</p>
          <p className="text-[10px] text-gray-400 font-black uppercase tracking-tighter mt-1">LMS Version 4.2.0-stable</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
