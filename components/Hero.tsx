
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="text-center pt-16 pb-20 max-w-5xl mx-auto">
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <span className="text-blue-600 font-semibold tracking-widest text-xs uppercase mb-4 block">Orchestra Intelligence - Plateforme d'Excellence Opérationnelle</span>
        <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.05] gradient-text">
          L'intelligence au service <br /> du soin humain.
        </h1>
        <p className="text-xl md:text-2xl text-slate-500 leading-relaxed font-light mb-10 max-w-3xl mx-auto">
          Une suite logicielle de nouvelle génération conçue pour transformer votre organisation, réduire la fatigue des équipes et sécuriser chaque intervention à domicile.
        </p>
      </div>
    </section>
  );
};

export default Hero;
