import { Search, Plus } from 'lucide-react';

export const ContentHeader = ({ onOpenModal }: { onOpenModal: () => void }) => (
  <div className="flex justify-between items-center mb-8">
    <h1 className="text-2xl font-bold text-gray-900">Knowledge Base</h1>
    <div className="flex items-center gap-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
        <input className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm w-64 outline-none" placeholder="Search..." />
      </div>
      <button onClick={onOpenModal} className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-bold flex items-center gap-2">
        <Plus size={18} /> Create New
      </button>
    </div>
  </div>
);