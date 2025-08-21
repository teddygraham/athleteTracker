'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Athlete, Event, PerformanceResult } from '@/types';
import { mockAthletes, mockEvents, mockPerformanceResults } from '@/data/mockData';

interface AppContextType {
  currentUser: Athlete | null;
  setCurrentUser: (user: Athlete | null) => void;
  athletes: Athlete[];
  events: Event[];
  performanceResults: PerformanceResult[];
  updateAthlete: (id: string, updates: Partial<Athlete>) => void;
  registerForEvent: (eventId: string, athleteId: string) => void;
  unregisterFromEvent: (eventId: string, athleteId: string) => void;
  claimResult: (athleteId: string, resultId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<Athlete | null>(mockAthletes[0]);
  const [athletes, setAthletes] = useState<Athlete[]>(mockAthletes);
  const [events, setEvents] = useState<Event[]>(mockEvents);
  const [performanceResults] = useState<PerformanceResult[]>(mockPerformanceResults);

  const updateAthlete = (id: string, updates: Partial<Athlete>) => {
    setAthletes(prev => 
      prev.map(athlete => 
        athlete.id === id 
          ? { ...athlete, ...updates, updatedAt: new Date() }
          : athlete
      )
    );
    
    if (currentUser?.id === id) {
      setCurrentUser(prev => prev ? { ...prev, ...updates, updatedAt: new Date() } : null);
    }
  };

  const registerForEvent = (eventId: string, athleteId: string) => {
    setEvents(prev =>
      prev.map(event =>
        event.id === eventId
          ? { ...event, registeredAthletes: [...event.registeredAthletes, athleteId] }
          : event
      )
    );
  };

  const unregisterFromEvent = (eventId: string, athleteId: string) => {
    setEvents(prev =>
      prev.map(event =>
        event.id === eventId
          ? { ...event, registeredAthletes: event.registeredAthletes.filter(id => id !== athleteId) }
          : event
      )
    );
  };

  const claimResult = (athleteId: string, resultId: string) => {
    setAthletes(prev =>
      prev.map(athlete =>
        athlete.id === athleteId
          ? { ...athlete, claimedResults: [...athlete.claimedResults, resultId] }
          : athlete
      )
    );
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        athletes,
        events,
        performanceResults,
        updateAthlete,
        registerForEvent,
        unregisterFromEvent,
        claimResult,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};