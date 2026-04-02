import React from 'react';
import { 
  Bot,         // Agents
  Database,    // AI Models
  Library,     // Library
  Send,        // Published
  Monitor,     // Machines
  StretchHorizontal, // Queues
  Zap,         // Triggers
  PlaySquare,  // Jobs
  MonitorPlay, // Executions
  ShieldCheck, // Vault
  BookOpenText, // Knowledge Base
  LibraryBig,  // Key Store
  UserCog,     // Tenant
  Globe        // Integrations
} from 'lucide-react';

interface NavItemProps {
  name: string;
  icon: React.ElementType;
  active?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ name, icon: Icon, active }) => (
  <div 
    className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer mb-1 transition-all group ${
      active 
        ? 'bg-indigo-50 text-primary border-l-4 border-primary' 
        : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
    }`}
  >
    <Icon size={18} className={active ? 'text-primary' : 'text-gray-400 group-hover:text-gray-600'} />
    <span className="text-sm font-medium">{name}</span>
  </div>
);

export const Sidebar: React.FC = () => {
  const menuGroups = [
    {
      label: 'MY PROJECTS',
      items: [
        { name: 'Agents', icon: Bot },
        { name: 'AI Models', icon: Database },
        { name: 'Library', icon: Library },
      ]
    },
    {
      label: 'ORCHESTRATOR',
      items: [
        { name: 'Published', icon: Send },
        { name: 'Machines', icon: Monitor },
        { name: 'Queues', icon: StretchHorizontal },
        { name: 'Triggers', icon: Zap },
        { name: 'Jobs', icon: PlaySquare },
        { name: 'Executions', icon: MonitorPlay },
        { name: 'Vault', icon: ShieldCheck },
        { name: 'Knowledge Base', icon: BookOpenText, active: true },
        { name: 'Key Store', icon: LibraryBig },
      ]
    },
    {
      label: 'ADMIN',
      items: [
        { name: 'Tenant', icon: UserCog },
        { name: 'Integrations', icon: Globe },
      ]
    }
  ];

  return (
    <aside className="w-64 h-[calc(100vh-64px)] bg-white border-r border-gray-200 flex flex-col shrink-0 overflow-y-auto">
      <nav className="flex-1 px-4 pb-8 mt-6 font-sans">
        {menuGroups.map((group) => (
          <div key={group.label} className="mb-8">
            <p className="text-[10px] font-bold text-gray-400 mb-4 px-2 tracking-widest uppercase">
              {group.label}
            </p>
            {group.items.map((item) => (
              <NavItem 
                key={item.name} 
                name={item.name} 
                icon={item.icon} 
                active={item.active} 
              />
            ))}
          </div>
        ))}
      </nav>
    </aside>
  );
};