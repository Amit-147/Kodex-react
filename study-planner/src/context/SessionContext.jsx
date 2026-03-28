import React, { createContext, useState, useContext, useEffect } from 'react';

const SessionContext = createContext();

export const SessionProvider = ({ children }) => {
  const [sessions, setSessions] = useState(() => {
    const savedSessions = localStorage.getItem('study_sessions');
    return savedSessions ? JSON.parse(savedSessions) : [];
  });

  useEffect(() => {
    localStorage.setItem('study_sessions', JSON.stringify(sessions));
  }, [sessions]);

  const addSession = (session) => {
    setSessions((prevSessions) => [
      ...prevSessions,
      { ...session, id: Date.now(), completed: false },
    ]);
  };

  const deleteSession = (id) => {
    setSessions((prevSessions) => prevSessions.filter((session) => session.id !== id));
  };

  const toggleComplete = (id) => {
    setSessions((prevSessions) =>
      prevSessions.map((session) =>
        session.id === id ? { ...session, completed: !session.completed } : session
      )
    );
  };

  return (
    <SessionContext.Provider value={{ sessions, addSession, deleteSession, toggleComplete }}>
      {children}
    </SessionContext.Provider>
  );
};

export const useSessions = () => {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error('useSessions must be used within a SessionProvider');
  }
  return context;
};
