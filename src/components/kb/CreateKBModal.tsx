import React from 'react';
import { X, ChevronDown } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const CreateKBModal: React.FC<Props> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/20 backdrop-blur-sm transition-opacity">
      {/* Slide-in Container [cite: 12, 19] */}
      <div className="w-full max-w-[480px] h-full bg-white shadow-xl flex flex-col animate-in slide-in-from-right duration-300">
        
        {/* Header Section  */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex justify-between items-center mb-1">
            <h2 className="text-lg font-semibold text-gray-800">Create New Knowledge Base</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <X size={20} />
            </button>
          </div>
          <p className="text-xs text-gray-500">Best for quick answers from documents, websites and text files.</p>
        </div>

        {/* Form Implementation [cite: 12, 13] */}
        <form className="p-6 space-y-5 flex-1 overflow-y-auto">
          {/* Name Field */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-700">
              Name (Cannot be edited later)<span className="text-red-500 ml-0.5">*</span>
            </label>
            <input 
              type="text" 
              placeholder="Name" 
              className="w-full border border-gray-200 rounded-xl p-3 text-sm text-gray-600 placeholder:text-gray-300 outline-none focus:border-primary transition-colors" 
            />
          </div>

          {/* Description Field */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-700">Description</label>
            <textarea 
              placeholder="Description" 
              className="w-full border border-gray-200 rounded-xl p-3 h-32 text-sm text-gray-600 placeholder:text-gray-300 resize-none outline-none focus:border-primary transition-colors" 
            />
          </div>

          {/* Vector Store Dropdown */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-700">
              Vector Store<span className="text-red-500 ml-0.5">*</span>
            </label>
            <div className="relative">
              <select className="w-full border border-gray-200 rounded-xl p-3 text-sm text-gray-600 bg-white outline-none appearance-none cursor-pointer pr-10 focus:border-primary transition-colors">
                <option>Qdrant</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
            </div>
          </div>

          {/* LLM Model Dropdown */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-700">
              LLM Embedding Model<span className="text-red-500 ml-0.5">*</span>
            </label>
            <div className="relative">
              <select className="w-full border border-gray-200 rounded-xl p-3 text-sm text-gray-600 bg-white outline-none appearance-none cursor-pointer pr-10 focus:border-primary transition-colors">
                <option>text-embedding-ada-002</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
            </div>
          </div>
        </form>

        {/* Action Button Section [cite: 13, 16] */}
        <div className="p-6 mt-auto">
          <div className="flex justify-end">
            <button className="bg-primary text-white px-8 py-2.5 rounded-lg font-semibold text-sm hover:opacity-90 active:scale-95 transition-all shadow-sm shadow-primary/20">
              Create
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};