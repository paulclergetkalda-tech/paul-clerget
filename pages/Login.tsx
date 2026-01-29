
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Lock, User as UserIcon, ArrowRight, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/Button';

export const Login: React.FC = () => {
  const { login } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ id: '', pass: '' });
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);
    
    setTimeout(() => {
      const success = login(form.id, form.pass);
      if (success) {
        navigate('/onboarding');
      } else {
        setError(true);
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="inline-flex p-4 rounded-2xl bg-blue-900 text-white shadow-xl mb-4">
            <Sparkles size={32} />
          </div>
          <h1 className="text-3xl font-extrabold text-blue-950">Réseau Alumni</h1>
          <p className="text-slate-500 font-medium">Fusion Jeunesse</p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl shadow-blue-900/10 p-8 border border-slate-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Identifiant</label>
              <div className="relative">
                <UserIcon size={18} className="absolute left-4 top-3.5 text-slate-400" />
                <input 
                  type="text" 
                  required
                  placeholder="alumni"
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all text-sm"
                  value={form.id}
                  onChange={e => setForm({...form, id: e.target.value})}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Mot de passe</label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-3.5 text-slate-400" />
                <input 
                  type="password" 
                  required
                  placeholder="••••"
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-900 transition-all text-sm"
                  value={form.pass}
                  onChange={e => setForm({...form, pass: e.target.value})}
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-xs font-semibold animate-shake">
                <Info size={14} />
                Identifiants incorrects. Veuillez réessayer.
              </div>
            )}

            <Button type="submit" disabled={loading} className="w-full py-4 text-base gap-2">
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Connexion
                  <ArrowRight size={18} />
                </>
              )}
            </Button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400 font-medium">
              Accès réservé aux lauréats de l'incubateur.<br/>
              Besoin d'aide ? <a href="#" className="text-blue-900 hover:underline">Contactez le staff</a>
            </p>
          </div>
        </div>

        <div className="mt-8 text-center text-slate-400 text-xs">
          <p>Mock Credentials : <strong>alumni</strong> / <strong>2028</strong></p>
        </div>
      </div>
    </div>
  );
};
