import React from 'react';
import { MoreVertical } from 'lucide-react';

export const KBCard: React.FC = () => {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col group">
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-bold text-gray-800 group-hover:text-primary transition-colors">Test</h3>
        <button className="p-1 hover:bg-gray-50 rounded-md transition-colors">
          <MoreVertical size={16} className="text-gray-400" />
        </button>
      </div>
      
      <p className="text-sm text-gray-500 leading-relaxed mb-10 line-clamp-3">
        Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
        Lorem Ipsum has been the industry's standard dummy.
      </p>
      
      <div className="mt-auto pt-4 border-t border-gray-50 flex items-center">
        <span className="text-[10px] text-gray-400 font-medium">
          Created On: <span className="text-gray-600 underline underline-offset-4 decoration-gray-200">14/07/2025</span>
        </span>
      </div>
    </div>
  );
};