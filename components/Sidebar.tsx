
import React from 'react';
// Corrected import path to ensure module resolution works with the existing constants.tsx file.
import { DEADLINES } from '../constants.tsx';

const Sidebar: React.FC = () => {
  return (
    <div className="flex flex-col gap-8">
      {/* Student Hub Card */}
      <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
        <div className="flex flex-col gap-1 mb-8">
          <h2 className="text-gray-900 dark:text-white text-2xl font-black tracking-tight">Student Hub</h2>
          <p className="text-primary text-sm font-bold">Fall Semester 2023</p>
        </div>
        
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between px-4 py-4 rounded-2xl bg-primary/10 text-primary border border-primary/20 cursor-pointer hover:bg-primary/20 transition-all">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined fill-[1]">schedule</span>
              <p className="font-black text-sm tracking-tight">Upcoming Deadlines</p>
            </div>
            <span className="size-2 bg-primary rounded-full animate-pulse"></span>
          </div>
          
          <button className="flex items-center gap-4 px-4 py-4 rounded-2xl text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all group">
            <span className="material-symbols-outlined group-hover:text-primary transition-colors">calendar_month</span>
            <p className="text-sm font-bold tracking-tight">Class Calendar</p>
          </button>
          
          <button className="flex items-center gap-4 px-4 py-4 rounded-2xl text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all group">
            <span className="material-symbols-outlined group-hover:text-primary transition-colors">groups</span>
            <p className="text-sm font-bold tracking-tight">Faculty Office Hours</p>
          </button>
        </div>
      </div>

      {/* Modern Calendar */}
      <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-gray-900 dark:text-white font-black tracking-tight">November 2023</h3>
          <div className="flex gap-2">
            <button className="size-8 rounded-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <span className="material-symbols-outlined text-sm">chevron_left</span>
            </button>
            <button className="size-8 rounded-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-7 gap-1 text-center text-[10px] mb-4 text-gray-400 font-black uppercase tracking-widest">
          <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
        </div>
        
        <div className="grid grid-cols-7 gap-2 text-center">
          {[29, 30, 31].map(d => (
            <span key={d} className="p-2 text-gray-300 dark:text-gray-700 text-xs font-bold">{d}</span>
          ))}
          {[1, 2].map(d => (
            <span key={d} className="p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer text-xs font-bold transition-colors">{d}</span>
          ))}
          <span className="p-2 rounded-xl bg-primary text-white font-black text-xs shadow-lg shadow-primary/30 cursor-pointer">3</span>
          <span className="p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer text-xs font-bold transition-colors">4</span>
          <span className="p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer text-xs font-bold transition-colors">5</span>
          <span className="p-2 rounded-xl bg-primary/20 text-primary font-black text-xs cursor-pointer ring-1 ring-primary/30">6</span>
          {[7, 8, 9].map(d => (
            <span key={d} className="p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer text-xs font-bold transition-colors">{d}</span>
          ))}
          <span className="p-2 rounded-xl bg-primary/20 text-primary font-black text-xs cursor-pointer ring-1 ring-primary/30">10</span>
          <span className="p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer text-xs font-bold transition-colors">11</span>
        </div>
      </div>

      {/* Deadlines List */}
      <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-red-500 fill-[1]">warning</span>
            <h3 className="text-gray-900 dark:text-white font-black tracking-tight">Action Items</h3>
          </div>
          <span className="px-2.5 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-[10px] font-black rounded-full uppercase tracking-tighter">3 Active</span>
        </div>
        
        <div className="flex flex-col gap-6">
          {DEADLINES.map((deadline) => (
            <div key={deadline.id} className="flex gap-4 group cursor-pointer">
              <div className="flex flex-col items-center justify-center min-w-[56px] h-14 rounded-2xl bg-gray-50 dark:bg-gray-800/50 group-hover:bg-primary/10 transition-colors border border-gray-100 dark:border-gray-800">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">{deadline.month}</span>
                <span className="text-xl font-black text-primary tracking-tighter leading-none">{deadline.day}</span>
              </div>
              <div className="flex-1 border-b border-gray-100 dark:border-gray-800/50 pb-4 group-last:border-none group-last:pb-0">
                <p className="text-sm font-black text-gray-900 dark:text-white mb-0.5 group-hover:text-primary transition-colors">{deadline.title}</p>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[12px]">schedule</span>
                  {deadline.time} • {deadline.platform}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <button className="w-full mt-8 py-4 rounded-2xl border-2 border-primary text-primary font-black text-sm hover:bg-primary hover:text-white transition-all shadow-lg shadow-primary/5 active:scale-95">
          View Full Schedule
        </button>
      </div>
    </div>
  );
};

export default Sidebar;