
import React, { useState } from 'react';
import { Home, Users, Newspaper, Briefcase, MessageSquare, LogOut, Sparkles, Menu, X, User as UserIcon } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { PlusModal } from './PlusModal';
import { Button } from './Button';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isPlus, logout } = useApp();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isPlusModalOpen, setIsPlusModalOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { label: 'Accueil', path: '/app/home', icon: Home },
    { label: 'Profils', path: '/app/profiles', icon: Users },
    { label: 'Actualités', path: '/app/news', icon: Newspaper },
    { label: 'Opportunités', path: '/app/opportunities', icon: Briefcase },
    { label: 'Chat', path: '/app/chat', icon: MessageSquare },
  ];

  const sidebarClasses = `
    fixed inset-y-0 left-0 z-50 w-72 transform transition-transform duration-300 ease-in-out lg:translate-x-0
    ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
    ${isPlus ? 'bg-neutral-950 border-r border-neutral-800' : 'bg-blue-950 border-r border-blue-900'}
  `;

  return (
    <div className={`min-h-screen ${isPlus ? 'bg-neutral-900 text-neutral-100' : 'bg-slate-50 text-slate-900'}`}>
      {/* Sidebar */}
      <aside className={sidebarClasses}>
        <div className="flex flex-col h-full">
          <div className="p-8">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isPlus ? 'bg-amber-500 text-black' : 'bg-white text-blue-900'} shadow-lg`}>
                <Sparkles size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white leading-none">Alumni</h1>
                <p className={`text-[10px] font-bold uppercase tracking-widest mt-1 ${isPlus ? 'text-amber-500' : 'text-blue-300'}`}>Fusion Jeunesse</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 px-4 space-y-1">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={({ isActive }) => `
                  flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200
                  ${isActive 
                    ? (isPlus ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20' : 'bg-white/10 text-white') 
                    : 'text-white/60 hover:text-white hover:bg-white/5'}
                `}
              >
                <item.icon size={20} />
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="p-4 border-t border-white/10">
            <button 
              onClick={logout}
              className="flex items-center gap-4 px-4 py-3.5 w-full rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors"
            >
              <LogOut size={20} />
              Déconnexion
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="lg:ml-72 flex flex-col min-h-screen">
        {/* Header */}
        <header className={`sticky top-0 z-40 h-16 border-b flex items-center justify-between px-4 lg:px-8 backdrop-blur-md
          ${isPlus ? 'bg-neutral-900/80 border-neutral-800' : 'bg-white/80 border-slate-200'}
        `}>
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-colors">
              <Menu size={20} />
            </button>
            <h2 className="font-semibold text-lg hidden sm:block">
              {menuItems.find(m => location.pathname.startsWith(m.path))?.label || 'Application'}
            </h2>
          </div>

          <div className="flex items-center gap-3 lg:gap-6">
            {!isPlus && (
              <Button onClick={() => setIsPlusModalOpen(true)} variant="plus" size="sm" className="hidden sm:flex gap-2">
                <Sparkles size={14} />
                Passer en Plus
              </Button>
            )}
            
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-neutral-800">
              <div className="text-right hidden md:block">
                <p className="text-sm font-bold leading-none">{user?.firstName} {user?.lastName}</p>
                <p className={`text-[10px] uppercase font-bold tracking-tighter mt-1 ${isPlus ? 'text-amber-500' : 'text-slate-400'}`}>
                  {isPlus ? 'Membre Plus' : 'Compte Gratuit'}
                </p>
              </div>
              <div className={`w-10 h-10 rounded-full overflow-hidden border-2 ${isPlus ? 'border-amber-500' : 'border-blue-900/20'}`}>
                {user?.photo ? (
                  <img src={user.photo} alt="Profil" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-200 text-slate-500">
                    <UserIcon size={20} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-8 overflow-x-hidden">
          {children}
        </main>
      </div>

      <PlusModal isOpen={isPlusModalOpen} onClose={() => setIsPlusModalOpen(false)} />

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};
