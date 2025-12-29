
import React from 'react';
import { AppView } from '../types';

interface NavigationProps {
  scrolled: boolean;
  currentView: AppView;
  onNavigateHome: () => void;
  onOpenAssistant: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ scrolled, onNavigateHome }) => {
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'apple-glass border-b border-black/5 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div 
          onClick={onNavigateHome}
          className="flex items-center space-x-2 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform">
            O
          </div>
          <span className="font-semibold text-lg tracking-tight">Orchestra Intelligence</span>
        </div>
        
        <div className="flex items-center space-x-6">
          <button 
            onClick={onNavigateHome}
            className="text-slate-500 hover:text-black transition-colors text-sm font-medium"
          >
            Accueil
          </button>
          <div className="h-4 w-[1px] bg-slate-200"></div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Écosystème IA</span>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
