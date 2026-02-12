
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  MENU_ITEMS, 
  LogOut, 
  Bell, 
  Search 
} from '../constants';
import { User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout }) => {
  const location = useLocation();
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex h-screen bg-[#e0f2fe] overflow-hidden text-zinc-900">
      <aside 
        className={`${isSidebarOpen ? 'w-64' : 'w-20'} transition-all duration-300 bg-[#0f172a] text-white flex flex-col z-20 shadow-2xl border-r border-white/5`}
      >
        <div className="p-6 flex items-center gap-3">
          <div className="bg-yellow-500 w-8 h-8 rounded-lg flex items-center justify-center text-zinc-900 font-bold shadow-lg shadow-yellow-500/20">A</div>
          {isSidebarOpen && <span className="font-bold text-xl text-yellow-500 whitespace-nowrap tracking-tight">Amazing Corp</span>}
        </div>

        <nav className="flex-1 mt-4 px-3 space-y-1 overflow-y-auto overflow-x-hidden">
          {MENU_ITEMS.map((item) => {
            const isActive = location.pathname === item.path;
            const isPurple = item.id === 'departamentos';
            
            return (
              <Link
                key={item.id}
                to={item.path}
                className={`flex items-center gap-4 p-3 rounded-xl transition-all ${
                  isActive 
                    ? isPurple ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20' : 'bg-yellow-500 text-zinc-900 shadow-md shadow-yellow-500/10' 
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <div className={isActive ? 'text-current' : 'text-slate-400'}>{item.icon}</div>
                {isSidebarOpen && <span className="font-semibold text-sm">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button 
            onClick={onLogout}
            className="flex items-center gap-4 w-full p-3 text-slate-400 hover:bg-red-500/10 hover:text-red-400 rounded-xl transition-all"
          >
            <LogOut size={20} />
            {isSidebarOpen && <span className="font-semibold text-sm">Encerrar Sessão</span>}
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-white/70 backdrop-blur-md border-b border-sky-200 px-8 flex items-center justify-between z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-sky-100 rounded-lg text-slate-600 lg:hidden"
            >
              <Search size={20} />
            </button>
            <div className="hidden md:flex flex-col">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Painel de Operações</span>
              <span className="text-sm font-medium text-slate-700">
                {currentTime.toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                <span className="mx-2 text-slate-300">|</span>
                <span className="text-purple-600 font-bold">{currentTime.toLocaleTimeString('pt-BR')}</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center bg-white border border-sky-100 rounded-xl px-4 py-2 w-80 group focus-within:ring-2 focus:ring-purple-500/20 transition-all focus-within:border-purple-500/50">
              <Search size={18} className="text-slate-400 group-focus-within:text-purple-600" />
              <input 
                type="text" 
                placeholder="Pesquisar..." 
                className="bg-transparent border-none focus:ring-0 text-sm ml-3 w-full text-slate-700 placeholder:text-slate-400"
              />
            </div>

            <button className="text-slate-500 hover:text-purple-600 transition-colors relative p-2 hover:bg-sky-50 rounded-full">
              <Bell size={22} />
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="h-10 w-px bg-sky-200"></div>
            
            <div className="flex items-center gap-4 pl-2 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-800 group-hover:text-purple-600 transition-colors">{user?.nome || 'Utilizador'}</p>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{user?.role || 'Acesso'}</p>
              </div>
              <img 
                src={`https://ui-avatars.com/api/?name=${user?.nome || 'U'}&background=6d28d9&color=ffffff`}
                alt="Avatar" 
                className="w-10 h-10 rounded-xl border-2 border-white shadow-md group-hover:border-purple-500/50 transition-all"
              />
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 bg-[#e0f2fe] relative">
          <div className="max-w-7xl mx-auto pb-12">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;