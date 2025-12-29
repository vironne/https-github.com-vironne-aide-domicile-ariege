
import React from 'react';
import { Brique } from '../types';

interface BriqueCardProps {
  brique: Brique;
  onClick: () => void;
}

const colorMap: Record<string, string> = {
  'blue-600': 'bg-blue-600',
  'indigo-600': 'bg-indigo-600',
  'slate-800': 'bg-slate-800',
};

const BriqueCard: React.FC<BriqueCardProps> = ({ brique, onClick }) => {
  const bgColorClass = colorMap[brique.color] || 'bg-slate-600';
  
  return (
    <div 
      onClick={onClick}
      className="group relative h-[500px] w-full bg-white rounded-[2.5rem] overflow-hidden cursor-pointer card-shadow flex flex-col border border-slate-50"
    >
      <div className={`absolute top-0 left-0 right-0 h-2 ${bgColorClass}`}></div>
      
      <div className="p-10 flex flex-col h-full">
        <span className="text-xs font-bold tracking-widest uppercase text-slate-400 mb-2">{brique.number}</span>
        <h3 className="text-3xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">{brique.title}</h3>
        <p className="text-slate-500 text-lg font-light mb-8 leading-relaxed">{brique.subtitle}</p>
        
        <div className="mt-auto">
          <p className="text-sm font-medium text-slate-400 mb-4 italic">"{brique.tagline}"</p>
          <div className="flex items-center space-x-2 text-blue-600 font-semibold group-hover:translate-x-2 transition-transform">
            <span>Explorer la solution</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
          </div>
        </div>
      </div>
      
      <div className={`absolute -right-20 -bottom-20 w-64 h-64 ${bgColorClass} opacity-[0.03] rounded-full group-hover:scale-110 transition-transform duration-700`}></div>
    </div>
  );
};

export default BriqueCard;
