
import React, { useState } from 'react';
import { MapPin, Calendar, ExternalLink, Lock, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOCK_OPPORTUNITIES } from '../constants';
import { Button } from '../components/Button';
import { PlusModal } from '../components/PlusModal';

export const Opportunities: React.FC = () => {
  const { isPlus } = useApp();
  const [isPlusModalOpen, setIsPlusModalOpen] = useState(false);

  return (
    <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Opportunités & Events</h1>
          <p className={isPlus ? 'text-neutral-400' : 'text-slate-500'}>Rencontres exclusives et événements du réseau.</p>
        </div>
        <div className="flex gap-2">
           <div className={`flex items-center gap-3 px-4 py-2 rounded-2xl border ${isPlus ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'}`}>
              <Search size={18} className="text-slate-400" />
              <input type="text" placeholder="Filtrer par ville..." className="bg-transparent border-none focus:outline-none text-sm" />
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {MOCK_OPPORTUNITIES.map((op) => (
          <div key={op.id} className={`p-8 rounded-[2rem] border transition-all duration-300 ${isPlus ? 'bg-neutral-800/50 border-neutral-700' : 'bg-white border-slate-100 shadow-sm'}`}>
            <div className="flex justify-between items-start mb-6">
              <div className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                op.type === 'pitch' ? 'bg-red-100 text-red-600' : 
                op.type === 'meetup' ? 'bg-green-100 text-green-600' : 
                'bg-blue-100 text-blue-600'
              }`}>
                {op.type}
              </div>
              <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <Calendar size={12} />
                {op.date}
              </div>
            </div>

            <h3 className="text-xl font-bold mb-3">{op.title}</h3>
            <div className="flex items-center gap-2 text-sm text-slate-500 mb-6 font-medium">
              <MapPin size={16} className={isPlus ? 'text-amber-500' : 'text-blue-900'} />
              {op.city} — {op.location}
            </div>

            <div className={`p-5 rounded-2xl mb-8 border-l-4 ${isPlus ? 'bg-neutral-900 border-amber-500' : 'bg-slate-50 border-blue-900'}`}>
              <p className={`text-sm leading-relaxed ${!isPlus ? 'line-clamp-2' : ''}`}>
                {op.description}
              </p>
              {!isPlus && <p className="text-xs text-blue-900 font-bold mt-2">Détails limités...</p>}
            </div>

            {isPlus ? (
              <Button variant="primary" className="w-full gap-2">
                S'inscrire à l'événement <ExternalLink size={16} />
              </Button>
            ) : (
              <Button variant="plus" className="w-full gap-2" onClick={() => setIsPlusModalOpen(true)}>
                <Lock size={16} /> Débloquer avec Plus
              </Button>
            )}
          </div>
        ))}
      </div>

      <PlusModal isOpen={isPlusModalOpen} onClose={() => setIsPlusModalOpen(false)} />
    </div>
  );
};
