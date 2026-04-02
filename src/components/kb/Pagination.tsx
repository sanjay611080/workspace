import React from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

export const Pagination: React.FC = () => {
  return (
    <div className="mt-auto py-6 flex items-center justify-between text-sm text-gray-700">
      {/* Left side: Row count */}
      <div className="font-semibold text-gray-700">6 rows</div>

      {/* Right side: Controls */}
      <div className="flex items-center gap-6">
        {/* Rows per page selector */}
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-700">Rows per page</span>
          <div className="relative">
            <select className="appearance-none border border-gray-200 rounded-lg px-3 py-1.5 pr-8 outline-none bg-white font-medium text-gray-500 cursor-pointer text-sm">
              <option>10</option>
            </select>
            <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
               <ChevronDown size={14} className="text-gray-400" />
            </div>
          </div>
        </div>

        {/* Vertical Divider */}
        <div className="h-4 w-px bg-gray-200"></div>

        {/* Page counter */}
        <div className="font-semibold text-gray-700">page 1 of 1</div>

        {/* Navigation Buttons */}
        <div className="flex items-center gap-2">
          <button className="p-2 border border-gray-200 rounded-lg text-gray-300 cursor-not-allowed bg-white">
            <ChevronsLeft size={18} />
          </button>
          <button className="p-2 border border-gray-200 rounded-lg text-gray-300 cursor-not-allowed bg-white">
            <ChevronLeft size={18} />
          </button>
          <button className="p-2 border border-gray-200 rounded-lg text-gray-400 hover:bg-gray-50 transition-colors bg-white shadow-sm">
            <ChevronRight size={18} />
          </button>
          <button className="p-2 border border-gray-200 rounded-lg text-gray-400 hover:bg-gray-50 transition-colors bg-white shadow-sm">
            <ChevronsRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

// Helper for the small arrow in select
const ChevronDown = ({ size, className }: { size: number; className: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="m6 9 6 6 6-6"/>
  </svg>
);