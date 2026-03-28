import React from 'react';
import { SessionProvider } from './context/SessionContext';
import SessionForm from './components/SessionForm';
import SessionList from './components/SessionList';

function App() {
  return (
    <SessionProvider>
      <div className="min-h-screen bg-slate-950 px-4 py-12 md:px-8">
        <header className="mb-16 text-center animate-fade-in-down">
          <h1 className="mb-3 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-5xl font-black text-transparent md:text-6xl">
            ✨ Study Session Planner
          </h1>
          <p className="text-xl text-slate-400">Organize your learning path with ease</p>
        </header>

        <main className="mx-auto flex max-w-7xl flex-col items-start justify-center gap-12 lg:flex-row">
          <div className="w-full lg:w-1/3 lg:sticky lg:top-8">
            <SessionForm />
          </div>
          <div className="w-full lg:w-2/3">
            <SessionList />
          </div>
        </main>

        <footer className="mt-20 p-8 text-center text-slate-500">
          <p>&copy; 2026 StudyWise. All rights reserved.</p>
        </footer>
      </div>
    </SessionProvider>
  );
}

export default App;
