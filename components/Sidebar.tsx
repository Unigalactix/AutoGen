import React from 'react';
import type { Module } from '../types';

interface SidebarProps {
  modules: Module[];
  activeModuleId: string;
  setActiveModuleId: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ modules, activeModuleId, setActiveModuleId }) => {
  return (
    <aside className="w-64 flex-shrink-0 p-4 border-r border-slate-800 hidden md:block bg-slate-900/70">
      <nav>
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4 px-4">
          Modules
        </h2>
        <ul>
          {modules.map(module => (
            <li key={module.id}>
              <button
                onClick={() => setActiveModuleId(module.id)}
                className={`w-full text-left px-4 py-2 rounded-lg flex items-center gap-3 transition-colors text-sm ${
                  activeModuleId === module.id
                    ? 'bg-indigo-500/20 text-indigo-300 font-semibold'
                    : 'text-slate-400 hover:bg-slate-800/60'
                }`}
              >
                <span className="text-xl">{module.emoji}</span>
                <span>{module.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};
