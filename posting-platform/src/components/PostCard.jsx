import React from 'react';

const PostCard = ({ post, onEdit, onDelete }) => {
  return (
    <div className="bg-slate-900 border border-white/5 rounded-3xl overflow-hidden mb-6 transition-all hover:bg-slate-900/80 group">
      {/* Card Header */}
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-slate-800 to-slate-950 flex items-center justify-center border border-white/5">
            <span className="text-xs font-black text-white">{post.title.charAt(0).toUpperCase()}</span>
          </div>
          <div>
            <p className="font-bold text-sm text-white tracking-tight">Anonymous User</p>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{new Date(post.id).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
          </div>
        </div>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
          <button
            onClick={() => onEdit(post)}
            className="p-2.5 bg-slate-800/50 hover:bg-blue-500/10 rounded-xl text-blue-400 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={() => onDelete(post.id)}
            className="p-2.5 bg-slate-800/50 hover:bg-red-500/10 rounded-xl text-red-400 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Card Content */}
      <div className="px-6 py-2 pb-6">
        <h3 className="text-xl font-black text-white mb-2 tracking-tight leading-tight">
          {post.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed font-medium">
          {post.content}
        </p>
      </div>

      {/* Social Interations Placeholder */}
      <div className="px-6 py-4 border-t border-white/5 flex gap-5">
        <button className="text-slate-500 hover:text-red-500 transition-colors flex items-center gap-1.5">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <span className="text-[10px] font-black uppercase tracking-widest">Love</span>
        </button>
        <button className="text-slate-500 hover:text-blue-500 transition-colors flex items-center gap-1.5">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <span className="text-[10px] font-black uppercase tracking-widest">Chat</span>
        </button>
      </div>
    </div>
  );
};

export default PostCard;
