
import React from 'react';
// Corrected import path from '../constants' to './constants.tsx' or equivalent standard. 
// Assuming the file exists as constants.tsx in the parent directory based on the provided file list.
import { QUICK_LINKS } from '../constants.tsx';

const QuickLinksGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      {QUICK_LINKS.map((link) => (
        <div 
          key={link.id}
          className="flex flex-col gap-6 p-7 bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:shadow-primary/5 hover:border-primary/50 transition-all group cursor-pointer active:scale-[0.98]"
        >
          <div className="flex justify-between items-start">
            <div className={`w-14 h-14 ${link.color}/10 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform`}>
              <span className={`material-symbols-outlined text-3xl text-primary`}>
                {link.icon}
              </span>
            </div>
            <span className="material-symbols-outlined text-gray-300 dark:text-gray-700 group-hover:text-primary transition-colors">
              north_east
            </span>
          </div>
          <div>
            <h3 className="text-gray-900 dark:text-white text-xl font-black leading-normal mb-1">{link.title}</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium leading-relaxed">{link.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuickLinksGrid;