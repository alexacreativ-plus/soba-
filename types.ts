
export enum AthleteLevel {
  BEGINNER = 'Iniciante',
  INTERMEDIATE = 'Intermediário',
  ADVANCED = 'Avançado'
}

export interface RecordEntry {
  id: string;
  category: string;
  time: string;
  pace: string;
  date: string;
}

export interface RankingEntry {
  rank: number;
  name: string;
  time: string;
  club: string;
  ageGroup: string;
  gender: 'M' | 'F';
}

export interface AthleteProfile {
  name: string;
  age: number;
  gender: string;
  sport: string;
  level: AthleteLevel;
  club: string;
  goals: string;
  photoUrl: string;
}

export interface Message {
  id: string;
  sender: string;
  role: 'coach' | 'physio' | 'athlete' | 'system';
  text: string;
  timestamp: string;
  isSobaIA?: boolean;
}

export type ViewType = 'home' | 'records' | 'community' | 'recovery' | 'profile' | 'rankings';
