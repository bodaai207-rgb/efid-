import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopNav } from './components/TopNav';
import { Dashboard } from './components/Dashboard';
import { Login } from './components/Login';
import { User, UserRole } from './types';
import { DataProvider } from './contexts/DataContext';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const handleLogin = () => {
    // Simulate login
    setUser({
      id: 'u1',
      name: 'محمد علي',
      email: 'mohamed.ali@efid-dev.com',
      role: UserRole.MANAGER, // Default to Manager to show edit capabilities more naturally
      avatar: 'https://picsum.photos/id/100/200/200'
    });
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <DataProvider>
      <div className="min-h-screen bg-black text-white selection:bg-gray-700 selection:text-white font-sans">
        <TopNav 
          user={user} 
          toggleSidebar={() => setSidebarOpen(!sidebarOpen)} 
        />
        
        <div className="flex">
          <Sidebar 
            isOpen={sidebarOpen} 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            onLogout={handleLogout}
          />
          
          <main className="flex-1 p-4 md:p-8 lg:p-10 w-full max-w-7xl mx-auto transition-all duration-300">
            {activeTab === 'home' && (
              <div className="animate-fade-in">
                <Dashboard />
              </div>
            )}
            
            {activeTab !== 'home' && (
               <div className="flex flex-col items-center justify-center h-[60vh] text-center opacity-0 animate-[fadeIn_0.5s_ease-out_forwards]">
                  <div className="w-20 h-20 bg-gray-900 rounded-full flex items-center justify-center mb-4 border border-white/10">
                     <span className="text-3xl">🚧</span>
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">قريباً</h2>
                  <p className="text-gray-500">جاري العمل على تطوير قسم {activeTab}</p>
               </div>
            )}
          </main>
        </div>

        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/80 z-30 lg:hidden backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        
        {/* Global CSS for fade animation */}
        <style>{`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in {
            animation: fadeIn 0.6s ease-out forwards;
          }
          /* Custom Scrollbar */
          .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: #111;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #333;
            border-radius: 3px;
          }
        `}</style>
      </div>
    </DataProvider>
  );
}

export default App;