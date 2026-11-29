import React, { createContext, useContext, useState } from 'react';

type AppContextType = {
  educationLevel: 'PAUD/TK' | 'SD' | 'SMP' | 'SMA';
  setEducationLevel: (level: 'PAUD/TK' | 'SD' | 'SMP' | 'SMA') => void;
  grade: string;
  setGrade: (grade: string) => void;
  subject: string;
  setSubject: (subject: string) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [educationLevel, setEducationLevel] = useState<'PAUD/TK' | 'SD' | 'SMP' | 'SMA'>('SD');
  const [grade, setGrade] = useState('1');
  const [subject, setSubject] = useState('Bahasa Indonesia');

  return (
    <AppContext.Provider value={{ educationLevel, setEducationLevel, grade, setGrade, subject, setSubject }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
