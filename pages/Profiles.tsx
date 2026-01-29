
import React, { useState, useMemo } from 'react';
import { Search, Filter, Phone, Mail, MessageSquare, Lock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOCK_PROFILES } from '../constants';
import { Button } from '../components/Button';
import { PlusModal } from '../components/PlusModal';

export const Profiles: React.FC = () => {
  const { isPlus } = useApp();
  const [search, setSearch] = useState('');
  const [cityFilter, setCityFilter] = useState('Tous');
  const [ageSort, setAgeSort] = useState<'asc' | 'desc'>('asc');
  const [isPlusModalOpen, setIsPlusModalOpen] = useState(false);

  const cities = ['Tous', ...Array.from(new Set(MOCK_PROFILES.map(p => p.city)))];

  const filteredProfiles = useMemo(() => {
    return MOCK_PROFILES
      .filter(p => {
        const matchesSearch = `${p.firstName} ${p.lastName} ${p.business}`.toLowerCase().includes(search.toLowerCase());
        const matchesCity = cityFilter === 'Tous' || p.city === cityFilter;
        return matchesSearch && matchesCity;
      })
      .sort((a, b) => ageSort === 'asc' ? a.age - b.age : b.age - a.age);
  }, [search, cityFilter, ageSort]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Annuaire des Alumni</h1>
          <p className={isPlus ? 'text-neutral-400' : 'text-slate-500'}>Découvrez les talents du réseau Fusion Jeunesse.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-2.5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Rechercher..." 
              className={`pl-10 pr-4 py-2 rounded-xl border text-sm focus:outline-none focus:ring-1 ${isPlus ? 'bg-neutral-800 border-neutral-700 text-white focus:ring-amber-500' : 'bg-white border-slate-200 focus:ring-blue-900'}`}
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <select 
            className={`px-3 py-2 rounded-xl border text-sm focus:outline-none ${isPlus ? 'bg-neutral-800 border-neutral-700 text-white' : 'bg-white border-slate-200'}`}
            value={cityFilter}
            onChange={e => setCityFilter(e.target.value)}
          >
            {cities.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <button 
            onClick={() => setAgeSort(ageSort === 'asc' ? 'desc' : 'asc')}
            className={`px-3 py-2 rounded-xl border text-sm flex items-center gap-2 ${isPlus ? 'bg-neutral-800 border-neutral-700 text-white' : 'bg-white border-slate-200'}`}
          >
            Âge {ageSort === 'asc' ? '↑' : '↓'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProfiles.map((p, idx) => (
          <div key={p.id} className={`group relative rounded-3xl overflow-hidden transition-all duration-300 ${isPlus ? 'bg-neutral-800/50 border border-neutral-700 hover:border-amber-500/50 hover:shadow-2xl hover:shadow-amber-500/10' : 'bg-white border border-slate-100 shadow-sm hover:shadow-xl'}`}>
            <div className="h-40 relative">
              <img src={p.photo} alt={p.firstName} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${isPlus ? 'bg-amber-500 text-black' : 'bg-blue-900 text-white'}`}>
                {p.type}
              </div>
            </div>

            <div className="p-6">
              <div className="mb-4">
                <h3 className="text-lg font-bold">{p.firstName} {p.lastName}, {p.age}</h3>
                <p className={`text-xs flex items-center gap-1 ${isPlus ? 'text-amber-500/70' : 'text-blue-900/60 font-semibold'}`}>
                  {p.city}
                </p>
              </div>

              <div className={`p-4 rounded-2xl mb-6 ${isPlus ? 'bg-neutral-900' : 'bg-slate-50'}`}>
                <p className="text-[10px] uppercase font-bold text-slate-400 mb-1 tracking-wider">Business</p>
                <p className="text-sm font-semibold">{p.business}</p>
              </div>

              <div className="space-y-2">
                {isPlus ? (
                  <>
                    <Button variant="primary" className="w-full gap-2">
                      <MessageSquare size={16} /> Contacter
                    </Button>
                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1 py-1.5"><Phone size={14} /></Button>
                      <Button variant="outline" className="flex-1 py-1.5"><Mail size={14} /></Button>
                    </div>
                  </>
                ) : (
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-[2px] rounded-xl z-10">
                      <button onClick={() => setIsPlusModalOpen(true)} className="flex items-center gap-2 px-3 py-1.5 bg-blue-900 text-white text-[10px] font-bold rounded-lg uppercase shadow-lg shadow-blue-900/20 hover:scale-105 transition-transform">
                        <Lock size={12} />
                        Voir Contacts
                      </button>
                    </div>
                    <div className="space-y-2 opacity-30 grayscale">
                      <Button variant="primary" className="w-full" disabled>Contacter</Button>
                      <div className="flex gap-2">
                        <div className="flex-1 h-9 bg-slate-100 rounded-xl" />
                        <div className="flex-1 h-9 bg-slate-100 rounded-xl" />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <PlusModal isOpen={isPlusModalOpen} onClose={() => setIsPlusModalOpen(false)} />
    </div>
  );
};
