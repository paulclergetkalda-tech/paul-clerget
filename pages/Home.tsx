
import React, { useState } from 'react';
import { Sparkles, Target, Zap, Shield, ArrowRight, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/Button';
import { PlusModal } from '../components/PlusModal';

export const Home: React.FC = () => {
  const { isPlus } = useApp();
  const [isPlusModalOpen, setIsPlusModalOpen] = useState(false);

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className={`relative overflow-hidden rounded-[2.5rem] p-8 lg:p-16 flex flex-col items-center text-center ${isPlus ? 'bg-neutral-950 border border-neutral-800' : 'bg-blue-900 text-white shadow-2xl'}`}>
        {isPlus && <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500" />}
        <div className={`mb-6 p-3 rounded-2xl ${isPlus ? 'bg-amber-500/10 text-amber-500' : 'bg-white/10 text-blue-200'}`}>
          <Sparkles size={32} />
        </div>
        <h1 className="text-4xl lg:text-6xl font-extrabold mb-6 tracking-tight leading-tight">
          L'Élite de Fusion Jeunesse <br/>
          <span className={isPlus ? 'text-amber-500' : 'text-blue-300'}>en un seul réseau.</span>
        </h1>
        <p className={`text-lg lg:text-xl max-w-2xl mb-10 ${isPlus ? 'text-neutral-400' : 'text-blue-100/80'}`}>
          Connectez-vous avec des centaines de jeunes entrepreneurs passionnés issus de l'incubateur. Entraide, opportunités et croissance.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button variant={isPlus ? 'primary' : 'outline'} size="lg" className="px-10">
            Explorer l'annuaire
          </Button>
          {!isPlus && (
            <Button variant="plus" size="lg" className="px-10" onClick={() => setIsPlusModalOpen(true)}>
              Passez en Plus
            </Button>
          )}
        </div>
        
        {/* Subtle circles for background decor */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl" />
      </section>

      {/* Stats/Goals Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: Target, title: 'Entraide Directe', text: 'Posez vos questions business et obtenez des réponses d\'experts qui sont passés par là.' },
          { icon: Zap, title: 'Opportunités', text: 'Accédez en avant-première aux pitchs, financements et meetups exclusifs Fusion Jeunesse.' },
          { icon: Shield, title: 'Réseau Vérifié', text: 'Chaque membre est un ancien de l\'incubateur. Pas de spam, que du sérieux.' }
        ].map((item, idx) => (
          <div key={idx} className={`p-8 rounded-3xl border transition-all hover:-translate-y-1 ${isPlus ? 'bg-neutral-800/50 border-neutral-800 hover:border-amber-500/50' : 'bg-white border-slate-100 hover:shadow-xl'}`}>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${isPlus ? 'bg-amber-500/10 text-amber-500' : 'bg-blue-900/10 text-blue-900'}`}>
              <item.icon size={24} />
            </div>
            <h3 className="text-xl font-bold mb-3">{item.title}</h3>
            <p className={isPlus ? 'text-neutral-400' : 'text-slate-500 text-sm leading-relaxed'}>{item.text}</p>
          </div>
        ))}
      </section>

      {/* Plus Section Focus */}
      <section className={`rounded-[2.5rem] overflow-hidden ${isPlus ? 'bg-neutral-800/30' : 'bg-slate-100'}`}>
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="p-8 lg:p-16 flex flex-col justify-center">
            <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 ${isPlus ? 'bg-amber-500 text-black' : 'bg-blue-900 text-white'}`}>
              {isPlus ? 'Avantage Activé' : 'Option Premium'}
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Débloquez la puissance du réseau avec Plus.</h2>
            <div className="space-y-4 mb-8">
              {[
                { title: 'Articles illimités', desc: 'Accès au journal business quotidien sans aucune restriction.' },
                { title: 'Contacts directs', desc: 'Débloquez les numéros de téléphone et e-mails de tous les alumni.' },
                { title: 'Assistant IA Gemini', desc: 'Une IA entraînée pour vous coacher sur vos problématiques business.' }
              ].map((adv, i) => (
                <div key={i} className="flex gap-4">
                  <div className={`flex-shrink-0 mt-1 ${isPlus ? 'text-amber-500' : 'text-blue-900'}`}>
                    <ArrowRight size={16} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">{adv.title}</h4>
                    <p className={`text-xs ${isPlus ? 'text-neutral-500' : 'text-slate-500'}`}>{adv.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            {!isPlus && (
              <Button variant="plus" onClick={() => setIsPlusModalOpen(true)} className="w-fit gap-2">
                Rejoindre Plus pour 5,99 € / mois
              </Button>
            )}
          </div>
          <div className="relative min-h-[300px] bg-neutral-900 flex items-center justify-center p-12 overflow-hidden">
             <div className="relative z-10 w-full max-w-sm aspect-square rounded-3xl bg-neutral-800 border border-neutral-700 shadow-2xl p-6 rotate-3">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-amber-500" />
                  <div className="space-y-1">
                    <div className="w-24 h-2 bg-neutral-700 rounded-full" />
                    <div className="w-16 h-2 bg-neutral-700/50 rounded-full" />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="w-full h-3 bg-amber-500/20 rounded-full" />
                  <div className="w-5/6 h-3 bg-neutral-700/50 rounded-full" />
                  <div className="w-full h-3 bg-neutral-700/50 rounded-full" />
                  <div className="w-4/6 h-3 bg-neutral-700/50 rounded-full" />
                </div>
                <div className="mt-8 flex justify-end">
                   <div className="px-4 py-2 bg-amber-500 rounded-lg text-[10px] font-bold text-black uppercase">Plus Exclusive</div>
                </div>
             </div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-amber-500/10 rounded-full blur-[100px]" />
          </div>
        </div>
      </section>

      <PlusModal isOpen={isPlusModalOpen} onClose={() => setIsPlusModalOpen(false)} />
    </div>
  );
};
