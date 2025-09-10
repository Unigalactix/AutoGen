import React from 'react';
import type { Module } from '../types';

interface HeaderProps {
    onBackToHome: () => void;
    showMobileNav: boolean;
    modules?: Module[];
    activeModuleId?: string;
    setActiveModuleId?: (id: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onBackToHome, showMobileNav, modules, activeModuleId, setActiveModuleId }) => {
  return (
    <header className="p-4 border-b border-slate-800 flex items-center justify-between flex-shrink-0">
      <div className="flex items-center gap-3">
        <button onClick={onBackToHome} className="flex items-center gap-3" aria-label="Back to home">
          {/* You can add a logo SVG here if you want */}
          <h1 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-sky-400">
            AutoGen Learning Guide
          </h1>
        </button>
      </div>
      
      {/* Mobile Navigation */}
      {showMobileNav && modules && (
        <div className="md:hidden">
          <select 
            aria-label="Select a module"
            className="bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-white w-full"
            value={activeModuleId}
            onChange={(e) => setActiveModuleId?.(e.target.value)}
          >
            {modules.map(module => (
              <option key={module.id} value={module.id}>
                {module.emoji} {module.title}
              </option>
            ))}
          </select>
        </div>
      )}
    </header>
  );
};
