import React from 'react';
import { useSessions } from '../context/SessionContext';

const SessionCard = ({ session }) => {
  const { deleteSession, toggleComplete } = useSessions();

  const getPriorityClasses = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'medium':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'low':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  const getPriorityDot = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-400';
      case 'medium': return 'bg-amber-400';
      case 'low': return 'bg-emerald-400';
      default: return 'bg-slate-400';
    }
  };

  return (
    <div className={`group relative bg-slate-800/40 p-6 rounded-2xl border border-slate-700/50 hover:border-indigo-500/50 hover:bg-slate-800 transition-all duration-300 shadow-xl overflow-hidden ${
      session.completed ? 'opacity-50 ring-1 ring-emerald-500/30' : ''
    }`}>
      {session.completed && (
        <div className="absolute top-0 right-0 p-2 bg-emerald-500 text-white rounded-bl-xl text-[10px] font-black uppercase tracking-tighter">
          Done
        </div>
      )}
      
      <div className="flex justify-between items-start mb-4">
        <span className="px-2.5 py-1 bg-slate-900 border border-slate-700 text-[10px] font-black uppercase text-slate-400 rounded-lg tracking-widest">
          {session.subject}
        </span>
        <div className={`flex items-center gap-1.5 px-2 py-1 border rounded-lg ${getPriorityClasses(session.priority)}`}>
          <div className={`w-1.5 h-1.5 rounded-full ${getPriorityDot(session.priority)} animate-pulse`} />
          <span className="text-[10px] font-black uppercase tracking-widest">{session.priority}</span>
        </div>
      </div>
      
      <div className="mb-6">
        <h3 className={`text-lg font-bold mb-2 group-hover:text-indigo-400 transition-colors ${
          session.completed ? 'line-through text-slate-500' : 'text-slate-100'
        }`}>
          {session.topic}
        </h3>
        <div className="flex items-center gap-4 text-xs text-slate-500 font-medium">
          <div className="flex items-center gap-1">
            <span className="opacity-50 text-base">⏱</span> {session.duration} min
          </div>
          <div className="flex items-center gap-1">
            <span className="opacity-50 text-base">📅</span> {session.date}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
        <label className="flex items-center gap-2 cursor-pointer group/toggle">
          <div className="relative">
            <input
              type="checkbox"
              className="peer sr-only"
              checked={session.completed}
              onChange={() => toggleComplete(session.id)}
            />
            <div className="w-10 h-5 bg-slate-700 rounded-full peer peer-checked:bg-emerald-600 transition-colors after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5" />
          </div>
          <span className="text-xs font-bold text-slate-500 peer-checked:text-emerald-500 transition-colors group-hover/toggle:text-slate-300">
            {session.completed ? 'Completed' : 'Finish'}
          </span>
        </label>
        
        <button 
          onClick={() => deleteSession(session.id)}
          className="text-slate-600 hover:text-red-400 p-2 rounded-lg hover:bg-red-500/10 transition-all text-sm"
          title="Delete session"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default SessionCard;
