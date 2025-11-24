import React from 'react';
import { Bell, Search, Menu } from 'lucide-react';
import { User } from '../types';

interface TopNavProps {
  user: User | null;
  toggleSidebar: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({ user, toggleSidebar }) => {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-black/70 border-b border-white/10">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left Section: Logo & Toggle */}
        <div className="flex items-center gap-4">
          <button onClick={toggleSidebar} className="lg:hidden text-white/80 hover:text-white">
            <Menu size={24} />
          </button>
          <div className="flex items-center gap-2">
             <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-lg">E</span>
             </div>
             <h1 className="text-xl font-bold tracking-widest text-white hidden md:block">
               EFID <span className="font-light text-gray-400">DEVELOPMENTS</span>
             </h1>
          </div>
        </div>

        {/* Right Section: Actions & User */}
        <div className="flex items-center gap-6">
          {/* Quick Search */}
          <div className="hidden md:flex items-center bg-efid-card border border-efid-border rounded-full px-4 py-1.5 w-64 focus-within:border-white/40 transition-colors">
            <Search size={16} className="text-gray-500 ml-2" />
            <input 
              type="text" 
              placeholder="بحث في الملفات، العملاء..." 
              className="bg-transparent border-none outline-none text-sm text-white w-full placeholder-gray-600"
            />
          </div>

          <button className="relative text-gray-400 hover:text-white transition-colors">
            <Bell size={22} />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {user && (
            <div className="flex items-center gap-3 border-r border-white/10 pr-6 mr-2">
              <div className="text-left hidden sm:block">
                <p className="text-sm font-medium text-white">{user.name}</p>
                <p className="text-xs text-gray-500">{user.email}</p>
              </div>
              <img 
                src={user.avatar} 
                alt="Profile" 
                className="w-9 h-9 rounded-full border border-white/20 object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
