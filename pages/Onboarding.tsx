
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User as UserIcon, MapPin, Briefcase, Phone, Camera, Check, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/Button';

export const Onboarding: React.FC = () => {
  const { onboard } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    age: 24,
    city: '',
    business: '',
    phone: '',
    photo: ''
  });

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setForm({ ...form, photo: reader.result as string });
      reader.readAsDataURL(file);
    }
  };

  const handleFinish = () => {
    onboard(form);
    navigate('/app/home');
  };

  const steps = [
    { id: 1, title: 'Identité', icon: UserIcon },
    { id: 2, title: 'Localisation', icon: MapPin },
    { id: 3, title: 'Business', icon: Briefcase },
    { id: 4, title: 'Contact', icon: Phone }
  ];

  return (
    <div className="min-h-screen bg-blue-950 flex flex-col items-center justify-center p-6 text-white">
      <div className="w-full max-w-xl">
        {/* Header Onboarding */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold mb-2">Bienvenue parmi nous !</h1>
          <p className="text-blue-200">Finalisons votre profil pour commencer le réseautage.</p>
        </div>

        {/* Stepper Progress */}
        <div className="flex justify-between items-center mb-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-blue-900 -translate-y-1/2 -z-10" />
          {steps.map(s => (
            <div key={s.id} className="flex flex-col items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${step >= s.id ? 'bg-white text-blue-900 scale-110 shadow-lg shadow-white/10' : 'bg-blue-900 text-blue-400'}`}>
                {step > s.id ? <Check size={20} /> : <s.icon size={20} />}
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-widest ${step >= s.id ? 'text-white' : 'text-blue-500'}`}>{s.title}</span>
            </div>
          ))}
        </div>

        <div className="bg-white text-slate-900 rounded-3xl p-8 shadow-2xl min-h-[400px] flex flex-col justify-between">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {step === 1 && (
              <div className="space-y-6">
                <div className="flex flex-col items-center mb-6">
                   <div className="relative w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center border-2 border-dashed border-slate-300 overflow-hidden group cursor-pointer hover:border-blue-900 transition-colors">
                      {form.photo ? (
                        <img src={form.photo} className="w-full h-full object-cover" />
                      ) : (
                        <Camera className="text-slate-300 group-hover:text-blue-900 transition-colors" />
                      )}
                      <input type="file" onChange={handlePhoto} className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" />
                   </div>
                   <p className="text-xs text-slate-400 mt-2">Photo de profil</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Prénom</label>
                    <input type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl" value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Nom</label>
                    <input type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl" value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Âge</label>
                  <input type="number" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl" value={form.age} onChange={e => setForm({...form, age: parseInt(e.target.value)})} />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Ville de résidence</label>
                  <input type="text" placeholder="Ex: Paris, France" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-lg font-medium" value={form.city} onChange={e => setForm({...form, city: e.target.value})} />
                </div>
                <div className="p-4 bg-blue-50 text-blue-900 rounded-2xl flex gap-4 items-center">
                  <MapPin className="flex-shrink-0" />
                  <p className="text-sm">Votre ville nous aide à vous proposer des opportunités et événements locaux.</p>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Votre Business actuel / Projet</label>
                  <input type="text" placeholder="Ex: Eco-Friendly SaaS" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-lg font-medium" value={form.business} onChange={e => setForm({...form, business: e.target.value})} />
                </div>
                <p className="text-sm text-slate-500">Décrivez brièvement ce que vous construisez en ce moment.</p>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Téléphone (WhatsApp conseillé)</label>
                  <input type="tel" placeholder="+33 6 00 00 00 00" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-lg font-medium" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                </div>
                <div className="p-4 bg-amber-50 text-amber-900 rounded-2xl flex gap-4 items-center border border-amber-100">
                  <Info size={32} className="flex-shrink-0" />
                  <p className="text-xs font-medium">Par défaut, votre numéro n'est visible que par les membres <strong>Plus</strong>. Vous pouvez modifier cela dans vos paramètres plus tard.</p>
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-4 mt-8 pt-8 border-t border-slate-100">
            {step > 1 && (
              <Button variant="outline" className="flex-1" onClick={() => setStep(step - 1)}>Retour</Button>
            )}
            {step < 4 ? (
              <Button className="flex-1 gap-2" onClick={() => setStep(step + 1)}>
                Suivant
                <ArrowRight size={18} />
              </Button>
            ) : (
              <Button className="flex-1 gap-2" onClick={handleFinish}>
                Terminer
                <Check size={18} />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Info = ({ size, className }: { size: number, className: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);
