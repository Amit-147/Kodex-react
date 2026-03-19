import React from 'react';

const Header = () => {
  return (
    <header className="bg-slate-900/80 backdrop-blur-md border-b border-white/5 sticky top-0 z-50 w-full flex justify-center">
      <div className="w-full max-w-7xl px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-black bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent tracking-tighter">
          POSTLY
        </h1>
        <div className="flex items-center gap-4">
          <img
            src="/avatar.png"
            alt="User Profile"
            className="h-10 w-10 rounded-full border-2 border-indigo-500/50 shadow-lg shadow-indigo-500/10 hover:scale-105 transition-transform cursor-pointer"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
