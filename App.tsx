
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ViewType, AthleteProfile, AthleteLevel, Message } from './types';
import { ICONS, MOCK_RECORDS, ANGOLA_RANKINGS, STRAVA_ACTIVITIES, BrandLogo, SobaAvatar } from './constants';
import { getDailyCoaching, get2026Projections, askSoba } from './services/geminiService';

const volumeData = [
  { day: 'Seg', km: 8 }, { day: 'Ter', km: 12 }, { day: 'Qua', km: 0 },
  { day: 'Qui', km: 10 }, { day: 'Sex', km: 15 }, { day: 'Sab', km: 5 }, { day: 'Dom', km: 22 }
];

const getNickname = (name: string, level: AthleteLevel) => {
  const nicknames = {
    [AthleteLevel.BEGINNER]: ["Tartaruga com Turbo", "Caracol da Marginal", "Pinguim de Luanda"],
    [AthleteLevel.INTERMEDIATE]: ["Gazela do Sambizanga", "Canguru da Maianga", "Leão do Prenda"],
    [AthleteLevel.ADVANCED]: ["Kipchoge do Cazenga", "Foguete da Chicala", "Bala de Benguela"]
  };
  const list = nicknames[level];
  return list[name.length % list.length];
};

const BottomNav = ({ active, setView }: { active: ViewType, setView: (v: ViewType) => void }) => (
  <nav className="fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-xl border-t border-slate-800 flex justify-around items-center py-3 px-1 z-50">
    {[
      { id: 'home', label: 'Início', icon: <ICONS.Home /> },
      { id: 'records', label: 'PBs', icon: <ICONS.Trophy /> },
      { id: 'rankings', label: 'Rank', icon: <ICONS.Ranking /> },
      { id: 'community', label: 'O Soba', icon: <ICONS.Chat /> },
      { id: 'profile', label: 'Perfil', icon: <ICONS.User /> }
    ].map((item) => (
      <button 
        key={item.id}
        onClick={() => setView(item.id as ViewType)} 
        className={`flex flex-col items-center gap-1 transition-all ${active === item.id ? 'text-[#F05A28] scale-110' : 'text-slate-500'}`}
      >
        {item.icon}
        <span className="text-[9px] uppercase font-bold tracking-tighter">{item.label}</span>
      </button>
    ))}
  </nav>
);

export default function App() {
  const [view, setView] = useState<ViewType>('home');
  const [profile] = useState<AthleteProfile>({
    name: "Carlos Silveira", age: 29, gender: "Masculino", sport: "Corrida",
    level: AthleteLevel.INTERMEDIATE, club: "1º de Agosto", goals: "Sub 40min nos 10km",
    photoUrl: "https://picsum.photos/seed/atleta/200"
  });

  const [dailyContent, setDailyContent] = useState<any>(null);
  const [projections2026, setProjections2026] = useState<any[]>([]);
  const [loadingProjections, setLoadingProjections] = useState(false);
  const [rankingDist, setRankingDist] = useState<string>('10km');
  
  // Chat com o Soba
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Message[]>([
    { id: '0', sender: 'Soba', role: 'system', text: 'Olá campeão! Eu sou o Soba. Estás pronto para dar no asfalto hoje ou vais ficar aí a contar moscas? Pergunta-me o que quiseres!', timestamp: 'Agora' }
  ]);
  const [isSobaThinking, setIsSobaThinking] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const nickname = useMemo(() => getNickname(profile.name, profile.level), [profile.name, profile.level]);

  useEffect(() => {
    async function init() {
      const daily = await getDailyCoaching(profile.level);
      setDailyContent(daily);
    }
    init();
  }, [profile.level]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), sender: profile.name, role: 'athlete', text: chatInput, timestamp: 'Agora' };
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setIsSobaThinking(true);

    const response = await askSoba(chatInput, []);
    const sobaMsg: Message = { id: (Date.now() + 1).toString(), sender: 'Soba', role: 'system', text: response || '', timestamp: 'Agora' };
    setChatMessages(prev => [...prev, sobaMsg]);
    setIsSobaThinking(false);
  };

  const renderHome = () => (
    <div className="space-y-6 animate-fadeIn pb-24">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BrandLogo />
          <div>
            <h1 className="text-xl font-sport tracking-widest text-white leading-none">SOBA ELITE+</h1>
            <p className="text-[#F05A28] text-[10px] font-bold uppercase tracking-tighter">Performance Hub</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
           <div className="text-right">
              <p className="text-[8px] text-slate-500 font-bold uppercase leading-none">Salve, {nickname}</p>
           </div>
           <button onClick={() => setView('profile')}>
             <img src={profile.photoUrl} className="w-10 h-10 rounded-full border-2 border-[#F05A28]" alt="User" />
           </button>
        </div>
      </header>

      {/* DASHBOARD COM SOBA */}
      <section className="bg-slate-900 border border-[#F05A28]/20 p-6 rounded-[2.5rem] relative overflow-hidden">
        <div className="flex gap-4">
          <div className="flex-shrink-0">
             <SobaAvatar className="w-20 h-20" />
          </div>
          <div className="flex-1">
             <div className="bg-white/5 p-4 rounded-2xl rounded-tl-none border border-white/5 relative">
                <div className="absolute -left-2 top-0 w-0 h-0 border-t-[10px] border-t-transparent border-r-[10px] border-r-white/5 border-b-[10px] border-b-transparent"></div>
                <p className="text-orange-200 text-xs italic font-medium">
                  {dailyContent?.motivationalQuote || "A carregar a sabedoria do Soba..."}
                </p>
             </div>
          </div>
        </div>
        {dailyContent && (
          <div className="mt-6 space-y-2">
            <h3 className="text-white font-sport text-2xl tracking-widest leading-none">{dailyContent.workoutName}</h3>
            <p className="text-slate-400 text-xs leading-relaxed">{dailyContent.workoutDescription}</p>
          </div>
        )}
      </section>

      <div className="space-y-4">
        <h2 className="text-white font-sport tracking-widest text-lg px-2">TREINOS RECENTES</h2>
        <div className="flex gap-4 overflow-x-auto no-scrollbar">
          {STRAVA_ACTIVITIES.map(act => (
            <div key={act.id} className="min-w-[200px] bg-slate-900 border border-slate-800 p-5 rounded-[2rem]">
              <p className="text-[8px] text-slate-500 font-bold uppercase mb-1">{act.date}</p>
              <h4 className="text-white font-bold text-sm mb-2">{act.dist}</h4>
              <p className="text-[10px] text-orange-500 font-black uppercase">Firme!</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSobaChat = () => (
    <div className="flex flex-col h-[calc(100vh-120px)] animate-fadeIn">
      <header className="flex items-center gap-4 mb-6">
        <SobaAvatar className="w-14 h-14" />
        <div>
           <h2 className="text-2xl font-sport text-white tracking-widest leading-none">CONVERSA COM O SOBA</h2>
           <p className="text-[#F05A28] text-[10px] font-black uppercase tracking-widest">Conselheiro de Elite</p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar space-y-4 pb-4">
        {chatMessages.map((msg, idx) => (
          <div key={msg.id} className={`flex ${msg.role === 'system' ? 'justify-start' : 'justify-end'}`}>
            <div className={`max-w-[80%] p-4 rounded-2xl ${
              msg.role === 'system' 
                ? 'bg-slate-900 border border-[#F05A28]/20 rounded-tl-none' 
                : 'bg-[#F05A28] text-white rounded-tr-none shadow-lg shadow-orange-600/20'
            }`}>
              {msg.role === 'system' && <p className="text-[8px] font-black uppercase text-[#F05A28] mb-1">SOBA DIZ:</p>}
              <p className="text-sm font-medium leading-relaxed">{msg.text}</p>
            </div>
          </div>
        ))}
        {isSobaThinking && (
          <div className="flex justify-start">
            <div className="bg-slate-900 p-3 rounded-2xl animate-pulse text-[10px] text-slate-500 font-bold uppercase tracking-widest">
              O Soba está a pensar...
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="mt-auto bg-slate-900 rounded-3xl p-2 flex items-center gap-2 border border-slate-800">
        <input 
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Pergunta ao Soba..."
          className="flex-1 bg-transparent border-none text-white text-sm px-4 focus:ring-0"
        />
        <button 
          onClick={handleSendMessage}
          className="bg-[#F05A28] p-3 rounded-2xl text-white active:scale-90 transition-transform shadow-lg shadow-orange-600/20"
        >
          <ICONS.Send />
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-md mx-auto min-h-screen bg-slate-950 p-6 relative overflow-x-hidden selection:bg-[#F05A28] selection:text-white">
      {view === 'home' && renderHome()}
      {view === 'community' && renderSobaChat()}
      {view === 'records' && (
        <div className="space-y-6 animate-fadeIn pb-24">
           <h2 className="text-3xl font-sport text-white tracking-widest">RECORDES</h2>
           {MOCK_RECORDS.map(r => (
             <div key={r.id} className="bg-slate-900 p-6 rounded-[2.5rem] border border-slate-800 flex justify-between items-center">
                <div>
                  <p className="text-[10px] text-slate-500 font-bold uppercase">{r.category}</p>
                  <p className="text-3xl font-sport text-white tracking-widest">{r.time}</p>
                </div>
                <div className="text-right">
                  <p className="text-[#F05A28] font-bold text-sm">{r.pace}</p>
                  <p className="text-[10px] text-slate-600 font-medium">{r.date}</p>
                </div>
             </div>
           ))}
        </div>
      )}
      {view === 'rankings' && <div className="animate-fadeIn pt-4 space-y-6 pb-24">
          <h2 className="text-3xl font-sport text-white">RANKING NACIONAL</h2>
          <div className="bg-slate-900 p-1.5 rounded-2xl flex border border-slate-800">
             {['10km', '21km'].map(d => (
               <button key={d} onClick={() => setRankingDist(d)} className={`flex-1 py-2 rounded-xl font-bold uppercase text-[10px] ${rankingDist === d ? 'bg-[#F05A28] text-white' : 'text-slate-500'}`}>{d}</button>
             ))}
          </div>
          <div className="bg-slate-900 rounded-[2.5rem] border border-slate-800 p-4">
             {ANGOLA_RANKINGS[rankingDist]?.slice(0, 10).map((entry, idx) => (
               <div key={idx} className="flex justify-between items-center py-4 border-b border-slate-800/50 last:border-0">
                  <div className="flex items-center gap-3">
                    <span className="font-sport text-[#F05A28] text-xl w-6">{idx + 1}</span>
                    <div>
                      <p className="text-white text-xs font-bold uppercase leading-none">{entry.name}</p>
                      <p className="text-[8px] text-slate-500 font-bold uppercase mt-0.5">{entry.club}</p>
                    </div>
                  </div>
                  <span className="font-sport text-white tracking-widest">{entry.time}</span>
               </div>
             ))}
          </div>
      </div>}
      {view === 'profile' && <div className="space-y-8 animate-fadeIn pt-10 pb-24 text-center">
          <img src={profile.photoUrl} className="w-24 h-24 rounded-full border-4 border-[#F05A28] mx-auto shadow-2xl" />
          <h2 className="text-3xl font-sport text-white tracking-widest">{profile.name}</h2>
          <div className="flex justify-center gap-2">
            <span className="bg-[#F05A28]/10 text-[#F05A28] px-4 py-1.5 rounded-2xl font-black uppercase text-[10px]">{profile.level}</span>
            <span className="bg-slate-900 text-slate-300 px-4 py-1.5 rounded-2xl font-black uppercase text-[10px]">{profile.club}</span>
          </div>
      </div>}

      <BottomNav active={view} setView={setView} />
      
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
