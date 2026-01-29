
import React, { useState } from 'react';
import { X, Sparkles, Check, Gift } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from './Button';

interface PlusModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PlusModal: React.FC<PlusModalProps> = ({ isOpen, onClose }) => {
  const { activatePlus } = useApp();
  const [promo, setPromo] = useState('');
  const [error, setError] = useState(false);

  if (!isOpen) return null;

  const handleSubscribe = () => {
    if (promo === 'PAUL') {
      activatePlus('PAUL');
      onClose();
    } else if (promo) {
      setError(true);
      setTimeout(() => setError(false), 2000);
    } else {
      // Mock payment success
      activatePlus();
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="relative w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 text-white/50 transition-colors">
          <X size={20} />
        </button>

        <div className="p-8 text-center">
          <div className="inline-flex p-4 rounded-2xl bg-amber-500/10 text-amber-500 mb-6">
            <Sparkles size={40} className="animate-pulse" />
          </div>
          
          <h2 className="text-3xl font-bold text-white mb-2">Rejoignez l'Élite</h2>
          <p className="text-neutral-400 mb-8">Passez en Plus pour débloquer tout le potentiel du réseau Alumni.</p>

          <div className="space-y-4 mb-8 text-left">
            {[
              "Accès complet aux profils & contacts",
              "Actualités illimitées (Business Daily)",
              "Détails des opportunités d'emploi/event",
              "Assistant Business IA (Gemini)",
              "Design Premium exclusif Gold & Black"
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3 text-neutral-300">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-500">
                  <Check size={12} strokeWidth={3} />
                </div>
                <span className="text-sm font-medium">{feature}</span>
              </div>
            ))}
          </div>

          <div className="bg-neutral-800/50 p-4 rounded-2xl mb-6">
            <div className="flex justify-between items-center mb-1">
              <span className="text-white font-semibold">Mensuel</span>
              <span className="text-amber-500 font-bold text-xl">5,99 €/mois</span>
            </div>
            <p className="text-xs text-neutral-500 text-left italic">Sans engagement, annulation en un clic.</p>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Code promo (ex: PAUL)" 
                className={`w-full bg-neutral-800 border ${error ? 'border-red-500' : 'border-neutral-700'} rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all`}
                value={promo}
                onChange={(e) => setPromo(e.target.value.toUpperCase())}
              />
              {promo === 'PAUL' && <Gift size={18} className="absolute right-4 top-3 text-amber-500 animate-bounce" />}
            </div>

            <Button onClick={handleSubscribe} variant="plus" size="lg" className="w-full py-4 text-lg">
              {promo === 'PAUL' ? 'Activer gratuitement' : "S'abonner maintenant"}
            </Button>
            <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Sécurisé par Stripe</p>
          </div>
        </div>
      </div>
    </div>
  );
};
