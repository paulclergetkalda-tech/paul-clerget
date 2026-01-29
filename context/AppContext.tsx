
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, ThemeMode } from '../types';

interface AppContextType {
  user: User | null;
  isLoggedIn: boolean;
  isPlus: boolean;
  login: (id: string, pass: string) => boolean;
  onboard: (userData: User) => void;
  activatePlus: (code?: string) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('alumni_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem('alumni_logged') === 'true');
  const [isPlus, setIsPlus] = useState(() => localStorage.getItem('alumni_plus') === 'true');

  useEffect(() => {
    if (isPlus) {
      document.body.classList.add('theme-plus');
    } else {
      document.body.classList.remove('theme-plus');
    }
  }, [isPlus]);

  const login = (id: string, pass: string) => {
    if (id === 'alumni' && pass === '2028') {
      setIsLoggedIn(true);
      localStorage.setItem('alumni_logged', 'true');
      return true;
    }
    return false;
  };

  const onboard = (userData: User) => {
    setUser(userData);
    localStorage.setItem('alumni_user', JSON.stringify(userData));
  };

  const activatePlus = (code?: string) => {
    if (code === 'PAUL' || !code) {
      setIsPlus(true);
      localStorage.setItem('alumni_plus', 'true');
    }
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setIsPlus(false);
    localStorage.removeItem('alumni_logged');
    localStorage.removeItem('alumni_user');
    localStorage.removeItem('alumni_plus');
  };

  return (
    <AppContext.Provider value={{ user, isLoggedIn, isPlus, login, onboard, activatePlus, logout }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
