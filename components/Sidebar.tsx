import React from 'react';
import { 
  Home, 
  Users, 
  FileText, 
  Calendar, 
  MessageSquare, 
  Settings, 
  LogOut,
  TrendingUp,
  PieChart
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, activeTab, setActiveTab, onLogout }) => {
  const navItems = [
    { id: 'home', label: 'الرئيسية', icon: Home },
    { id: 'teams', label: 'أداء الفرق', icon: Users },
    { id: 'marketing', label: 'الماركتنج', icon: TrendingUp },
    { id: 'files', label: 'المستندات', icon: FileText },
    { id: 'calendar', label: 'التقويم', icon: Calendar },
    { id: 'chat', label: 'المحادثات', icon: MessageSquare },
    { id: 'stats', label: 'إحصائيات', icon: PieChart },
  ];

  return (
    <aside 
      className={`fixed lg:sticky top-[73px] right-0 h-[calc(100vh-73px)] bg-black border-l border-white/10 w-64 transform transition-transform duration-300 z-40 overflow-y-auto
        ${isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
      `}
    >
      <nav className="p-4 space-y-2">
        <div className="px-4 py-2 mb-4">
          <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">القائمة الرئيسية</p>
        </div>
        
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group
                ${isActive 
                  ? 'bg-white text-black font-semibold shadow-lg shadow-white/10' 
                  : 'text-gray-400 hover:bg-efid-card hover:text-white'}
              `}
            >
              <Icon size={20} className={isActive ? 'text-black' : 'text-gray-400 group-hover:text-white'} />
              <span>{item.label}</span>
            </button>
          );
        })}

        <div className="border-t border-white/10 my-6 pt-4">
           <p className="px-4 text-xs text-gray-500 uppercase tracking-wider font-semibold mb-2">النظام</p>
           <button 
             className="w-full flex items-center gap-4 px-4 py-3 text-gray-400 hover:text-white hover:bg-efid-card rounded-xl transition-all"
           >
             <Settings size={20} />
             <span>الإعدادات</span>
           </button>
           <button 
             onClick={onLogout}
             className="w-full flex items-center gap-4 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-900/10 rounded-xl transition-all"
           >
             <LogOut size={20} />
             <span>تسجيل الخروج</span>
           </button>
        </div>
      </nav>
    </aside>
  );
};
