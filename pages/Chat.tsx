
import React, { useState, useEffect, useRef } from 'react';
import { Send, Hash, Sparkles, User as UserIcon, HelpCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Message } from '../types';
import { Button } from '../components/Button';
import { getBusinessAdvice } from '../services/gemini';

export const Chat: React.FC = () => {
  const { user, isPlus } = useApp();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [activeChannel, setActiveChannel] = useState('général');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const channels = ['général', 'pitch-deck', 'technique', 'marketing'];

  useEffect(() => {
    const saved = localStorage.getItem(`chat_${activeChannel}`);
    if (saved) {
      setMessages(JSON.parse(saved));
    } else {
      setMessages([
        { id: '1', sender: 'Système', text: `Bienvenue sur le canal #${activeChannel} !`, timestamp: 'Maintenant', isMe: false },
        { id: '2', sender: 'Alice', text: 'Salut tout le monde, quelqu\'un a déjà testé Stripe Connect ?', timestamp: '10:15', isMe: false }
      ]);
    }
  }, [activeChannel]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: `${user?.firstName} ${user?.lastName}`,
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };

    const updated = [...messages, newMessage];
    setMessages(updated);
    localStorage.setItem(`chat_${activeChannel}`, JSON.stringify(updated));
    setInputText('');

    // Gemini Integration for Plus members
    if (isPlus && inputText.toLowerCase().includes('@ia')) {
      setIsAiLoading(true);
      const advice = await getBusinessAdvice(inputText.replace('@ia', '').trim());
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'Gemini AI Coach',
        text: advice,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMe: false
      };
      const finalMessages = [...updated, aiMessage];
      setMessages(finalMessages);
      localStorage.setItem(`chat_${activeChannel}`, JSON.stringify(finalMessages));
      setIsAiLoading(false);
    }
  };

  return (
    <div className={`h-[calc(100vh-8rem)] flex rounded-3xl overflow-hidden shadow-2xl ${isPlus ? 'bg-neutral-950 border border-neutral-800' : 'bg-white border border-slate-100'}`}>
      {/* Channels Sidebar */}
      <div className={`w-64 border-r hidden md:flex flex-col ${isPlus ? 'bg-neutral-900/50 border-neutral-800' : 'bg-slate-50 border-slate-100'}`}>
        <div className="p-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">Canaux</h3>
          <div className="space-y-1">
            {channels.map(c => (
              <button
                key={c}
                onClick={() => setActiveChannel(c)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeChannel === c 
                  ? (isPlus ? 'bg-amber-500 text-black' : 'bg-blue-900 text-white') 
                  : 'text-slate-500 hover:bg-slate-200/50'
                }`}
              >
                <Hash size={16} />
                {c}
              </button>
            ))}
          </div>
        </div>

        {isPlus && (
          <div className="mt-auto p-4 m-4 rounded-2xl bg-neutral-800/80 border border-neutral-700">
             <div className="flex items-center gap-2 text-amber-500 mb-2">
               <Sparkles size={16} />
               <span className="text-[10px] font-bold uppercase tracking-widest">Assistant IA</span>
             </div>
             <p className="text-[10px] text-neutral-400 leading-relaxed italic">
               Posez une question avec <strong>@ia</strong> pour obtenir un conseil business immédiat.
             </p>
          </div>
        )}
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full bg-transparent">
        {/* Chat Header */}
        <div className={`px-6 py-4 border-b flex items-center justify-between ${isPlus ? 'border-neutral-800 bg-neutral-900/30' : 'border-slate-100 bg-white'}`}>
           <div className="flex items-center gap-2">
              <Hash size={20} className="text-slate-400" />
              <h2 className="font-bold">{activeChannel}</h2>
           </div>
           <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                    <img src={`https://picsum.photos/seed/${i+10}/50`} />
                  </div>
                ))}
              </div>
              <span className="text-xs text-slate-400 font-medium">12 en ligne</span>
           </div>
        </div>

        {/* Messages List */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
          {messages.map((m) => (
            <div key={m.id} className={`flex gap-4 ${m.isMe ? 'flex-row-reverse' : ''}`}>
              <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center overflow-hidden border ${m.sender === 'Gemini AI Coach' ? 'bg-amber-500 border-amber-400' : 'bg-slate-100 border-slate-200'}`}>
                 {m.sender === 'Gemini AI Coach' ? <Sparkles size={18} className="text-black" /> : (m.isMe && user?.photo ? <img src={user.photo} className="w-full h-full object-cover" /> : <UserIcon size={20} className="text-slate-400" />)}
              </div>
              <div className={`max-w-[70%] space-y-1 ${m.isMe ? 'text-right' : ''}`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs font-bold ${m.isMe ? 'text-blue-900' : (m.sender === 'Gemini AI Coach' ? 'text-amber-500' : 'text-slate-700')}`}>{m.sender}</span>
                  <span className="text-[10px] text-slate-400">{m.timestamp}</span>
                </div>
                <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  m.isMe 
                  ? (isPlus ? 'bg-amber-500 text-black' : 'bg-blue-900 text-white') 
                  : (m.sender === 'Gemini AI Coach' ? 'bg-neutral-800 text-amber-100 border border-amber-500/30' : (isPlus ? 'bg-neutral-800 text-neutral-200' : 'bg-slate-100 text-slate-800'))
                }`}>
                  {m.text}
                </div>
              </div>
            </div>
          ))}
          {isAiLoading && (
            <div className="flex gap-4">
               <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center animate-pulse">
                 <Sparkles size={18} className="text-black" />
               </div>
               <div className="bg-neutral-800 border border-amber-500/20 px-4 py-2.5 rounded-2xl flex items-center gap-2">
                 <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce" style={{animationDelay: '0ms'}} />
                 <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce" style={{animationDelay: '150ms'}} />
                 <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce" style={{animationDelay: '300ms'}} />
               </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-6">
          <form onSubmit={handleSend} className={`relative flex items-center rounded-2xl shadow-lg transition-all border ${isPlus ? 'bg-neutral-800 border-neutral-700 focus-within:border-amber-500' : 'bg-slate-50 border-slate-200 focus-within:border-blue-900'}`}>
             <input 
              type="text" 
              placeholder={isPlus ? "Envoyez un message (utilisez @ia pour de l'aide)" : "Envoyez un message..."}
              className="flex-1 bg-transparent px-6 py-4 text-sm focus:outline-none"
              value={inputText}
              onChange={e => setInputText(e.target.value)}
             />
             <div className="px-4 flex items-center gap-2">
                <button type="submit" className={`p-2 rounded-xl transition-all ${isPlus ? 'bg-amber-500 text-black hover:bg-amber-400' : 'bg-blue-900 text-white hover:bg-blue-800'}`}>
                  <Send size={18} />
                </button>
             </div>
          </form>
          <p className="mt-3 text-[10px] text-slate-400 font-medium px-2">
            Respectez la charte de Fusion Jeunesse. Pas de prospection directe abusive.
          </p>
        </div>
      </div>
    </div>
  );
};
