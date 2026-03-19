import React, { useState, useEffect } from 'react';

const PostForm = ({ onSubmit, initialData, onCancel }) => {
  const [title, setTitle] = useState(initialData?.title || '');
  const [content, setContent] = useState(initialData?.content || '');

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setContent(initialData.content);
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    onSubmit({ title, content, id: initialData?.id });
    setTitle('');
    setContent('');
  };

  return (
    <div className="bg-slate-900 border border-white/5 p-8 rounded-3xl shadow-xl transition-all hover:border-blue-500/20">
      <h2 className="text-lg font-black mb-8 text-white flex items-center gap-3">
        <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></span>
        {initialData ? 'EDITING POST' : 'WHAT\'S ON YOUR MIND?'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2.5 ml-1">Topic Headline</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Give it a punchy title..."
            className="w-full bg-slate-950/50 border border-white/5 rounded-2xl px-5 py-4 text-white placeholder:text-slate-700 focus:border-blue-500/30 focus:bg-slate-950 outline-none transition-all text-sm font-medium"
            required
          />
        </div>
        <div>
          <label className="block text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-2.5 ml-1">Your Story</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Go ahead, type something amazing..."
            rows="4"
            className="w-full bg-slate-950/50 border border-white/5 rounded-2xl px-5 py-4 text-white placeholder:text-slate-700 focus:border-blue-500/30 focus:bg-slate-950 outline-none transition-all text-sm font-medium resize-none shadow-inner"
            required
          ></textarea>
        </div>
        
        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-black uppercase tracking-widest py-4 rounded-2xl hover:brightness-110 active:scale-[0.97] transition-all shadow-lg shadow-blue-500/10"
          >
            {initialData ? 'Update Feed' : 'Post to Feed'}
          </button>
          
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-8 bg-slate-800 text-slate-400 text-xs font-black uppercase tracking-widest py-4 rounded-2xl hover:bg-slate-700 active:scale-[0.97] transition-all"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default PostForm;
