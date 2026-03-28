import React from 'react';
import { useForm } from 'react-hook-form';
import { useSessions } from '../context/SessionContext';

const SessionForm = () => {
  const { addSession } = useSessions();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      topic: '',
      subject: 'webdev',
      duration: 10,
      priority: 'medium',
      date: new Date().toISOString().split('T')[0],
    },
  });

  const onSubmit = (data) => {
    addSession(data);
    reset();
  };

  return (
    <div className="bg-slate-900 p-8 rounded-2xl shadow-2xl border border-slate-800 animate-fade-in">
      <h2 className="text-2xl font-bold mb-8 text-slate-100 text-center">Add New Session</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="flex flex-col space-y-2">
          <label htmlFor="topic" className="text-sm font-semibold text-slate-400 ml-1">Topic Name</label>
          <input
            id="topic"
            {...register('topic', { required: 'Topic name is required' })}
            placeholder="e.g. React Hooks"
            className="w-full p-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
          />
          {errors.topic && <span className="text-xs text-red-400 mt-1 ml-1">{errors.topic.message}</span>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col space-y-2">
            <label htmlFor="subject" className="text-sm font-semibold text-slate-400 ml-1">Subject</label>
            <select
              id="subject"
              {...register('subject')}
              className="w-full p-3 bg-slate-800 border border-slate-700 rounded-xl text-white outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all appearance-none cursor-pointer"
            >
              <option value="DSA">DSA</option>
              <option value="webdev">Web Dev</option>
              <option value="DBMS">DBMS</option>
              <option value="OS">OS</option>
            </select>
          </div>

          <div className="flex flex-col space-y-2">
            <label htmlFor="duration" className="text-sm font-semibold text-slate-400 ml-1">Duration (mins)</label>
            <input
              id="duration"
              type="number"
              {...register('duration', {
                required: 'Duration is required',
                min: { value: 10, message: 'Min 10 mins' },
              })}
              className="w-full p-3 bg-slate-800 border border-slate-700 rounded-xl text-white outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
            {errors.duration && <span className="text-xs text-red-400 mt-1 ml-1">{errors.duration.message}</span>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col space-y-2">
            <label htmlFor="priority" className="text-sm font-semibold text-slate-400 ml-1">Priority</label>
            <select
              id="priority"
              {...register('priority')}
              className="w-full p-3 bg-slate-800 border border-slate-700 rounded-xl text-white outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all appearance-none cursor-pointer"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="flex flex-col space-y-2">
            <label htmlFor="date" className="text-sm font-semibold text-slate-400 ml-1">Date</label>
            <input
              id="date"
              type="date"
              {...register('date', { required: 'Date is required' })}
              className="w-full p-3 bg-slate-800 border border-slate-700 rounded-xl text-white outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all cursor-pointer"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/25 active:scale-95 transition-all outline-none"
        >
          Add to Schedule
        </button>
      </form>
    </div>
  );
};

export default SessionForm;
