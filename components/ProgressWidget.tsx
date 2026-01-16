
import React from 'react';

const ProgressWidget: React.FC = () => {
  return (
    <section className="bg-primary/5 dark:bg-gray-900/50 rounded-3xl p-8 border border-primary/20 dark:border-primary/10 shadow-inner">
      <div className="flex items-center gap-2 mb-8">
        <span className="material-symbols-outlined text-primary">analytics</span>
        <h3 className="text-xl font-black tracking-tight">Semester Progress</h3>
      </div>
      
      <div className="flex flex-col gap-8">
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <div className="space-y-1">
              <span className="text-xs font-black uppercase tracking-widest text-gray-400">Current Phase</span>
              <p className="text-lg font-bold text-gray-900 dark:text-white">Curriculum Completion</p>
            </div>
            <span className="text-4xl font-black text-primary">68%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-800 h-4 rounded-full overflow-hidden p-1 shadow-inner">
            <div 
              className="bg-primary h-full rounded-full shadow-[0_0_15px_rgba(19,127,236,0.5)] transition-all duration-1000 ease-out" 
              style={{ width: '68%' }}
            ></div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 group hover:border-primary/30 transition-colors">
            <p className="text-xs text-gray-400 uppercase font-black tracking-widest mb-1 group-hover:text-primary transition-colors">Total Attendance</p>
            <div className="flex items-baseline gap-2">
              <p className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter">94</p>
              <span className="text-xl font-bold text-primary">%</span>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 group hover:border-primary/30 transition-colors">
            <p className="text-xs text-gray-400 uppercase font-black tracking-widest mb-1 group-hover:text-primary transition-colors">Earned Credits</p>
            <div className="flex items-baseline gap-2">
              <p className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter">12.5</p>
              <span className="text-sm font-bold text-gray-400">/ 18.0</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgressWidget;
