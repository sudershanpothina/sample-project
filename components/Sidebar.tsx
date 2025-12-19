
import React from 'react';
import { ViewMode, UserInfo } from '../types';

interface SidebarProps {
  currentView: ViewMode;
  setView: (view: ViewMode) => void;
  user: UserInfo;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, user }) => {
  const navItems = [
    { id: ViewMode.Dashboard, icon: 'fa-chart-pie', label: 'Overview' },
    { id: ViewMode.Chat, icon: 'fa-comment-dots', label: 'Mentor Chat' },
    { id: ViewMode.Deployments, icon: 'fa-rocket', label: 'Deployment Status' },
    { id: ViewMode.Documentation, icon: 'fa-book-open-reader', label: 'Internal Docs' },
    { id: ViewMode.Resources, icon: 'fa-layer-group', label: 'All Resources' },
  ];

  return (
    <aside className="w-64 bg-[#002050] text-white hidden lg:flex flex-col shrink-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center font-bold text-lg">
          A
        </div>
        <span className="font-bold text-lg tracking-wide uppercase">Mws Azure Portal</span>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
              currentView === item.id 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <i className={`fa-solid ${item.icon} text-lg transition-transform group-hover:scale-110`}></i>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <div className="p-4 bg-white/5 rounded-xl">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Logged in as</p>
          <div className="flex items-center gap-3">
            <img src={user.avatar} className="w-8 h-8 rounded-full" alt="" />
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate">{user.name}</p>
              <p className="text-[10px] text-slate-400 truncate leading-none">{user.role}</p>
            </div>
          </div>
          <button className="w-full mt-4 py-2 text-xs font-medium text-slate-300 hover:text-white border border-white/20 rounded-lg hover:bg-white/5 transition-colors">
            Account Settings
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
