
import React from 'react';
import { RankingEntry } from './types';

export const SOBA_MASCOT_URL = "https://raw.githubusercontent.com/Soba-e-Market/branding/main/soba_mascot.png"; 

export const ICONS = {
  Home: () => <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  Trophy: () => <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>,
  Chat: () => <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
  User: () => <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  Ranking: () => <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="4" height="10" rx="1"/><rect x="10" y="3" width="4" height="18" rx="1"/><rect x="17" y="7" width="4" height="14" rx="1"/></svg>,
  Verified: () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F05A28" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>,
  Strava: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#FC4C02"><path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-8.463 16.65h4.172"/></svg>,
  Activity: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  Send: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
};

export const BrandLogo = ({ className = "w-10 h-10" }: { className?: string }) => (
  <div className={`bg-[#F05A28] rounded-xl flex items-center justify-center overflow-hidden p-1 shadow-lg shadow-orange-600/30 ${className}`}>
    <img 
      src="https://raw.githubusercontent.com/Soba-e-Market/branding/main/soba_logo_white.png" 
      alt="SOBA" 
      className="w-full h-full object-contain"
    />
  </div>
);

export const SobaAvatar = ({ className = "w-16 h-16" }: { className?: string }) => (
  <div className={`relative ${className}`}>
    <div className="absolute inset-0 bg-orange-500 blur-xl opacity-20 animate-pulse"></div>
    <img 
      src="https://raw.githubusercontent.com/Soba-e-Market/branding/main/soba_mascot.png" 
      alt="Soba Mascote" 
      className="w-full h-full object-contain relative z-10"
      onError={(e) => {
         e.currentTarget.src = "https://cdn-icons-png.flaticon.com/512/3048/3048122.png";
      }}
    />
  </div>
);

export const AGE_CATEGORIES = ["Todos", "Sub-20", "Sub-23", "Séniores", "Veteranos 40", "Veteranos 50", "Veteranos 60+"];

export const STRAVA_ACTIVITIES = [
  { id: 's1', name: 'Intervalados Terça-Feira', dist: '8.42 km', time: '38:12', elevation: '45m', date: 'Hoje' },
  { id: 's2', name: 'Rodagem Marginal', dist: '12.01 km', time: '58:45', elevation: '12m', date: 'Ontem' },
  { id: 's3', name: 'Longão de Domingo', dist: '22.50 km', time: '1:54:20', elevation: '110m', date: '3 dias atrás' }
];

export const MOCK_RECORDS = [
  { id: '1', category: '5km', time: '19:45', pace: '3:57 min/km', date: '2023-11-12' },
  { id: '2', category: '10km', time: '41:20', pace: '4:08 min/km', date: '2023-12-05' },
];

const names = ["Mauro", "Afonso", "Zacarias", "Teresa", "Esperança", "Joaquim", "Delfina", "Cândido", "Benvinda", "Simão"];
const clubs = ["Interclube", "1º de Agosto", "Petro de Luanda", "Progresso", "Benfica de Luanda"];

export const ANGOLA_RANKINGS: Record<string, RankingEntry[]> = {
  '10km': Array.from({ length: 100 }, (_, i) => ({
    rank: i + 1, name: `${names[i % 10]} ${i % 2 === 0 ? 'Lopes' : 'Gonçalves'}`, time: `${28 + Math.floor(i/10)}:${(10 + (i%50)).toString().padStart(2, '0')}`, club: clubs[i % clubs.length], ageGroup: AGE_CATEGORIES[1 + (i % (AGE_CATEGORIES.length - 1))], gender: i % 3 === 0 ? 'F' : 'M'
  })),
  '21km': Array.from({ length: 100 }, (_, i) => ({
    rank: i + 1, name: `${names[i % 10]} Santos`, time: `1:${(0 + Math.floor(i/5)).toString().padStart(2, '0')}:${(10 + (i%50)).toString().padStart(2, '0')}`, club: clubs[i % clubs.length], ageGroup: AGE_CATEGORIES[1 + (i % (AGE_CATEGORIES.length - 1))], gender: i % 2 === 0 ? 'F' : 'M'
  }))
};
