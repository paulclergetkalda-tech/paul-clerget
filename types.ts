
export interface User {
  firstName: string;
  lastName: string;
  age: number;
  city: string;
  business: string;
  phone: string;
  photo: string;
}

export interface Profile {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
  city: string;
  business: string;
  type: string;
  phone?: string;
  photo: string;
}

export interface Article {
  id: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  content: string;
  image: string;
}

export interface Opportunity {
  id: string;
  title: string;
  date: string;
  city: string;
  location: string;
  type: 'meetup' | 'pitch' | 'coworking';
  description: string;
  link: string;
}

export interface Message {
  id: string;
  sender: string;
  text: string;
  timestamp: string;
  isMe: boolean;
}

export type ThemeMode = 'normal' | 'plus';
