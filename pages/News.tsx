
import React, { useState } from 'react';
import { Calendar, Tag, Lock, Sparkles, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOCK_NEWS } from '../constants';
import { Button } from '../components/Button';
import { PlusModal } from '../components/PlusModal';

export const News: React.FC = () => {
  const { isPlus } = useApp();
  const [isPlusModalOpen, setIsPlusModalOpen] = useState(false);

  // Gratuit : 1 article visible, le reste flouté.
  const visibleNews = isPlus ? MOCK_NEWS : MOCK_NEWS.slice(0, 1);
  const blurredNews = isPlus ? [] : MOCK_NEWS.slice(1);

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-500">
      <div className="text-center md:text-left">
        <h1 className="text-3xl font-bold mb-2">Fusion Business Daily</h1>
        <p className={isPlus ? 'text-neutral-400' : 'text-slate-500'}>Les actualités stratégiques et success stories du réseau.</p>
        
        {!isPlus && (
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 bg-amber-50 text-amber-900 text-xs font-bold rounded-full border border-amber-100">
            <Sparkles size={14} className="text-amber-500" />
            Compteur : 1 article gratuit lu aujourd'hui
          </div>
        )}
      </div>

      <div className="space-y-8">
        {/* Visible News */}
        {visibleNews.map((article) => (
          <article key={article.id} className={`group flex flex-col md:flex-row overflow-hidden rounded-[2rem] transition-all duration-300 ${isPlus ? 'bg-neutral-800/50 border border-neutral-700 hover:border-amber-500/50' : 'bg-white border border-slate-100 hover:shadow-xl'}`}>
            <div className="md:w-1/3 h-48 md:h-auto overflow-hidden">
              <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-8 md:w-2/3">
              <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4">
                <span className="flex items-center gap-1">
                  <Calendar size={12} />
                  {article.date}
                </span>
                <span className="flex items-center gap-1 text-blue-900 dark:text-amber-500">
                  <Tag size={12} />
                  {article.tags[0]}
                </span>
              </div>
              <h2 className="text-2xl font-bold mb-4 group-hover:text-amber-500 transition-colors">{article.title}</h2>
              <p className={`text-sm leading-relaxed mb-6 ${isPlus ? 'text-neutral-400' : 'text-slate-600'}`}>{article.summary}</p>
              <Button variant="outline" className="gap-2">
                Lire l'article <ChevronRight size={16} />
              </Button>
            </div>
          </article>
        ))}

        {/* Blurred News for Non-Plus */}
        {!isPlus && blurredNews.map((article, idx) => (
          <div key={article.id} className="relative group overflow-hidden rounded-[2rem] bg-white border border-slate-100 h-60">
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-8 text-center bg-white/40 backdrop-blur-md">
              <div className="p-3 bg-blue-900 text-white rounded-2xl mb-4 shadow-lg shadow-blue-900/20">
                <Lock size={24} />
              </div>
              <h3 className="text-lg font-bold mb-2">Contenu Premium</h3>
              <p className="text-slate-600 text-sm mb-6 max-w-xs">Cet article est réservé aux membres Plus. Débloquez-le pour 5,99 €/mois.</p>
              <Button variant="plus" size="sm" onClick={() => setIsPlusModalOpen(true)}>
                Devenir membre Plus
              </Button>
            </div>
            <div className="flex h-full opacity-20 grayscale">
              <div className="w-1/3 bg-slate-200" />
              <div className="w-2/3 p-8">
                <div className="w-32 h-4 bg-slate-200 rounded-full mb-4" />
                <div className="w-full h-8 bg-slate-200 rounded-lg mb-4" />
                <div className="w-full h-20 bg-slate-200 rounded-xl" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <PlusModal isOpen={isPlusModalOpen} onClose={() => setIsPlusModalOpen(false)} />
    </div>
  );
};
