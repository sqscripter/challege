
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';

const SearchAssistant: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    setAiResponse(null);
    setIsFocused(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are an AI assistant for EduPortal, a student dashboard. 
                   Help the student with this query about their education: "${query}". 
                   Provide a concise, helpful response. If it's a general question, give a direct answer. 
                   If it's about navigating the portal, tell them where to find things like "Grades", "Calendar", or "Materials".`,
      });
      setAiResponse(response.text || "I couldn't find specific information, but you can try looking in the Courses tab.");
    } catch (error) {
      console.error('Search failed:', error);
      setAiResponse('Sorry, the AI search service is currently unavailable. Please try using the manual navigation.');
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="relative hidden md:block w-full max-w-md" ref={dropdownRef}>
      <form onSubmit={handleSearch} className="flex flex-1 items-stretch rounded-2xl h-11 transition-all focus-within:ring-2 focus-within:ring-primary/50">
        <div className="text-gray-400 flex border-none bg-gray-100 dark:bg-gray-800 items-center justify-center pl-4 rounded-l-2xl">
          <span className="material-symbols-outlined text-xl">
            {isSearching ? 'loading' : 'search'}
          </span>
        </div>
        <input 
          className="form-input flex w-full min-w-0 flex-1 border-none bg-gray-100 dark:bg-gray-800 rounded-r-2xl text-[#111418] dark:text-white focus:outline-0 focus:ring-0 h-full placeholder:text-gray-500 px-4 pl-2 text-sm font-bold tracking-tight"
          placeholder="Ask Edu-AI anything..." 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
        />
      </form>

      {/* Results Dropdown */}
      {isFocused && (query || aiResponse) && (
        <div className="absolute top-full mt-3 w-full bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-2xl p-4 z-[100] animate-in fade-in slide-in-from-top-2 duration-200">
          {isSearching ? (
            <div className="flex flex-col items-center justify-center py-6 gap-3">
              <div className="size-6 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Consulting Edu-AI...</p>
            </div>
          ) : aiResponse ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-gray-100 dark:border-gray-800">
                <span className="material-symbols-outlined text-primary text-lg">auto_awesome</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Edu-AI Suggestion</span>
              </div>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                {aiResponse}
              </p>
              <div className="flex justify-end pt-2">
                <button 
                  onClick={() => setIsFocused(false)}
                  className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline"
                >
                  Dismiss
                </button>
              </div>
            </div>
          ) : (
            <p className="text-xs text-center text-gray-400 py-2 font-bold italic">Press Enter to search...</p>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchAssistant;
