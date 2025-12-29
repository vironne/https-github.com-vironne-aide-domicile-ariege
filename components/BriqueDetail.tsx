
import React from 'react';
import { Brique, Scenario } from '../types';

interface BriqueDetailProps {
  brique: Brique;
  onBack: () => void;
}

const colorVariants: Record<string, { 
  bg: string, 
  text: string, 
  light: string, 
  border: string, 
  hover: string,
  accent: string 
}> = {
  'blue-600': { 
    bg: 'bg-blue-600', 
    text: 'text-blue-600', 
    light: 'bg-blue-50', 
    border: 'border-blue-100',
    hover: 'hover:bg-blue-50',
    accent: 'text-blue-600'
  },
  'indigo-600': { 
    bg: 'bg-indigo-600', 
    text: 'text-indigo-600', 
    light: 'bg-indigo-50', 
    border: 'border-indigo-100',
    hover: 'hover:bg-indigo-50',
    accent: 'text-indigo-600'
  },
  'slate-800': { 
    bg: 'bg-slate-800', 
    text: 'text-slate-800', 
    light: 'bg-slate-50', 
    border: 'border-slate-100',
    hover: 'hover:bg-slate-50',
    accent: 'text-slate-800'
  }
};

const ScenarioCard: React.FC<{ scenario: Scenario; color: string }> = ({ scenario, color }) => {
  const variant = colorVariants[color] || colorVariants['blue-600'];

  return (
    <div className="bg-white rounded-[2.5rem] card-shadow overflow-hidden mb-16 border border-slate-50">
      <div className="p-8 md:p-12 border-b border-slate-50">
        <h3 className="text-3xl font-bold text-slate-900 mb-2">{scenario.title}</h3>
        <p className="text-xl text-slate-500 font-light italic">{scenario.subtitle}</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* BEFORE */}
        <div className="p-8 md:p-12 bg-slate-50/50">
          <h4 className="text-lg font-bold text-red-600 mb-6 flex items-center gap-2">
            <span>{scenario.before.title}</span>
          </h4>
          <p className="text-slate-700 font-medium mb-4">{scenario.before.description}</p>
          <ul className="space-y-4">
            {scenario.before.steps.map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-2 flex-shrink-0"></span>
                <span className="text-slate-600 text-sm leading-relaxed">{step}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* AFTER */}
        <div className="p-8 md:p-12 border-l border-slate-50">
          <h4 className={`text-lg font-bold ${variant.accent} mb-6`}>
            {scenario.after.title}
          </h4>
          
          <div className="space-y-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">{scenario.after.internalTitle}</p>
              <ul className="space-y-3">
                {scenario.after.internalSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg className={`w-4 h-4 ${variant.accent} mt-0.5`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    <span className="text-slate-700 text-sm">{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">{scenario.after.userTitle}</p>
              <div className="space-y-2">
                {scenario.after.userSteps.map((step, i) => (
                  <div key={i} className={`p-3 rounded-xl ${variant.light} border ${variant.border} text-sm font-medium text-slate-800`}>
                    👉 {step}
                  </div>
                ))}
              </div>
            </div>

            {scenario.after.prepTitle && (
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">{scenario.after.prepTitle}</p>
                <div className="p-4 rounded-2xl bg-blue-600 text-white text-sm italic shadow-lg shadow-blue-100 relative">
                  <div className="absolute -top-2 left-4 w-4 h-4 bg-blue-600 rotate-45"></div>
                  {scenario.after.prepSteps?.map((step, i) => <p key={i} className="mb-1 last:mb-0">{step}</p>)}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className={`p-8 md:p-10 ${variant.light} border-t ${variant.border}`}>
        <div className="flex flex-wrap items-center gap-6">
          <span className="text-lg font-bold text-slate-900">🎯 Résultat concret</span>
          <div className="flex flex-wrap gap-3">
            {scenario.result.map((res, i) => (
              <span key={i} className="px-4 py-1.5 rounded-full bg-white border border-slate-100 text-slate-700 text-sm font-semibold shadow-sm">
                ✔ {res}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const BriqueDetail: React.FC<BriqueDetailProps> = ({ brique, onBack }) => {
  const variant = colorVariants[brique.color] || colorVariants['blue-600'];

  return (
    <div className="max-w-6xl mx-auto px-6 animate-in fade-in slide-in-from-bottom-10 duration-700">
      <button 
        onClick={onBack}
        className="mb-12 flex items-center space-x-2 text-slate-400 hover:text-slate-900 transition-colors group"
      >
        <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
        <span className="text-sm font-medium">Retour à l'écosystème</span>
      </button>

      <header className="mb-20">
        <div className={`inline-flex items-center space-x-3 px-4 py-2 rounded-full ${variant.light} ${variant.accent} mb-8`}>
          <span className="text-xs font-bold uppercase tracking-widest">{brique.number}</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6 text-slate-900 leading-tight">{brique.title}</h1>
        <p className="text-xl md:text-2xl text-slate-500 font-light max-w-4xl leading-relaxed">
          {brique.objective}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-24">
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center space-x-3">
              <span className={`w-2 h-8 ${variant.bg} rounded-full`}></span>
              <span>Composants de la Solution</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {brique.features.map(f => (
                <div key={f.id} className="p-8 bg-white border border-slate-100 rounded-[2rem] card-shadow">
                  <h4 className="font-bold text-lg text-slate-900 mb-3">{f.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{f.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <div className={`p-8 rounded-[2.5rem] ${variant.light} border ${variant.border}`}>
            <h3 className={`text-sm font-bold uppercase tracking-widest ${variant.accent} mb-6`}>Bénéfices majeurs</h3>
            <ul className="space-y-5">
              {brique.benefits.map((benefit, i) => (
                <li key={i} className="flex items-start space-x-3 text-slate-700">
                  <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                    <svg className={`w-4 h-4 ${variant.accent}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  <span className="text-sm font-semibold leading-snug">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="p-10 rounded-[2.5rem] bg-slate-900 text-white shadow-xl">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Vision Stratégique</h3>
            <p className="text-lg font-light leading-relaxed italic">
              "{brique.context}"
            </p>
          </div>
        </div>
      </div>

      {brique.scenarios && brique.scenarios.length > 0 && (
        <section className="mb-32">
          <div className="text-center mb-16">
             <span className="text-blue-600 font-bold tracking-widest text-xs uppercase mb-3 block">Parcours Utilisateur</span>
             <h2 className="text-4xl font-bold text-slate-900">Transformation Concrète</h2>
             <p className="text-slate-500 mt-4 max-w-2xl mx-auto">Découvrez comment Orchestra Intelligence redéfinit les standards de l'accompagnement.</p>
          </div>
          
          <div className="space-y-8">
            {brique.scenarios.map(scenario => (
              <ScenarioCard key={scenario.id} scenario={scenario} color={brique.color} />
            ))}
          </div>
        </section>
      )}

      {brique.id === 2 && (
        <section className="bg-blue-600 rounded-[3rem] p-12 md:p-20 text-center text-white mb-20 shadow-2xl shadow-blue-200">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Modernisez votre coordination.</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto font-light">
            Découvrez comment Orchestra Intelligence peut apaiser votre gestion quotidienne.
          </p>
          <button className="bg-white text-blue-600 px-10 py-4 rounded-full font-bold text-lg hover:scale-105 active:scale-95 transition-all shadow-xl">
            Demander une démonstration
          </button>
        </section>
      )}
    </div>
  );
};

export default BriqueDetail;
