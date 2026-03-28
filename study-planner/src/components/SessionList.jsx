import React, { useState } from 'react';
import { useSessions } from '../context/SessionContext';
import SessionCard from './SessionCard';

const SessionList = () => {
  const { sessions } = useSessions();
  const [filter, setFilter] = useState('all');

  const subjects = ['DSA', 'webdev', 'DBMS', 'OS'];

  const filteredSessions = filter === 'all' 
    ? sessions 
    : sessions.filter(s => s.subject === filter);

  const totalDuration = sessions.reduce((acc, curr) => acc + Number(curr.duration), 0);

  return (
    <div className="bg-slate-900/50 p-8 rounded-2xl shadow-2xl border border-slate-800/50 backdrop-blur-xl min-h-[600px]">
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
        <h2 className="text-3xl font-black text-slate-100">Study Sessions</h2>
        <div className="flex gap-8 text-sm">
          <div className="text-center">
            <p className="text-slate-500 uppercase tracking-widest text-[10px] font-bold mb-1">Total Time</p>
            <p className="text-indigo-400 text-lg font-black">{totalDuration} <span className="text-xs font-normal text-slate-400">min</span></p>
          </div>
          <div className="text-center">
            <p className="text-slate-500 uppercase tracking-widest text-[10px] font-bold mb-1">Sessions</p>
            <p className="text-indigo-400 text-lg font-black">{sessions.length}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-10 overflow-x-auto pb-2 scrollbar-hide">
        <button 
          className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
            filter === 'all' 
            ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' 
            : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
          }`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        {subjects.map(sub => (
          <button 
            key={sub} 
            className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
              filter === sub 
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' 
              : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
            }`}
            onClick={() => setFilter(sub)}
          >
            {sub}
          </button>
        ))}
      </div>

      {filteredSessions.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4 text-2xl">📝</div>
          <p className="text-slate-500 font-medium max-w-[200px]">No sessions found for this subject. Try adding one!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6 pb-4">
          {filteredSessions.map(session => (
            <SessionCard key={session.id} session={session} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SessionList;
