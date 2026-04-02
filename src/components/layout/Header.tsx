import React from 'react';
import { Search, Bell, ChevronDown, Command } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="h-16 bg-secondary w-full flex items-center justify-between px-6 text-white shrink-0 shadow-md">
      
      {/* Left Side: Logo & Workspace Dropdown */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-lg">
            W
          </div>
          <span className="font-bold text-xl tracking-tight">Worcspace</span>
        </div>
        
        <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-md text-sm transition-colors border border-white/5">
          <span className="font-medium">Worcspace 1</span>
          <ChevronDown size={14} className="text-gray-400" />
        </button>
      </div>

      {/* Center: Search Bar */}
      <div className="flex-1 max-w-lg mx-auto">
        <div className="relative flex items-center bg-white/10 px-4 py-2 rounded-lg border border-white/5 focus-within:bg-white/15 focus-within:ring-1 focus-within:ring-white/20 transition-all">
          <Search size={16} className="text-gray-400 mr-2" />
          <input 
            type="text"
            placeholder="Search..." 
            className="bg-transparent border-none outline-none text-sm w-full placeholder:text-gray-400 text-white" 
          />
          <div className="flex items-center gap-0.5 text-gray-500 ml-2">
            <Command size={12} />
            <span className="text-[10px] font-bold">K</span>
          </div>
        </div>
      </div>

      {/* Right Side: Notifications & Profile */}
      <div className="flex items-center gap-6">
        <button className="relative p-1 hover:bg-white/10 rounded-full transition-colors">
          <Bell size={20} className="text-gray-300" />
          <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-secondary"></div>
        </button>
        
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="w-8 h-8 bg-indigo-300 rounded-full flex items-center justify-center text-secondary font-bold text-xs group-hover:ring-2 ring-white/30 transition-all">
            GK
          </div>
        </div>
      </div>

    </header>
  );
};