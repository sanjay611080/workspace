import { useState } from 'react';
import { CreateKBModal } from './components/kb/CreateKBModal';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { ContentHeader } from './components/kb/ContentHeader';
import { KBCard } from './components/kb/KBCard';
import { Pagination } from './components/kb/Pagination';
/* Import components here */

export default function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen w-full bg-[#F9FAFB] overflow-hidden">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 p-8 overflow-y-auto">
          <ContentHeader onOpenModal={() => setIsOpen(true)} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => <KBCard key={i} />)}
          </div>
          <Pagination />
        </main>
      </div>
      <CreateKBModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}