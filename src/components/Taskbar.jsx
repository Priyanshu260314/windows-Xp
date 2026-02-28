import React, { useState, useEffect } from 'react';

export const Taskbar = ({ onStartClick, windows, onWindowClick, activeWindowId }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-10 bg-gradient-to-b from-[#245edb] to-[#1941a5] border-t border-white/20 flex items-center px-0.5 gap-1 z-[10000]">
      {/* Start Button */}
      <button
        onClick={onStartClick}
        className="h-9 px-3 sm:px-4 bg-gradient-to-b from-[#3c813f] to-[#2d6130] hover:from-[#4caf50] hover:to-[#388e3c] rounded-r-2xl flex items-center gap-1 sm:gap-2 text-white font-bold italic shadow-inner border-r border-white/30 group shrink-0"
      >
        <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center drop-shadow-md group-active:scale-95 transition-transform">
          <div className="grid grid-cols-2 gap-0.5 w-3.5 h-3.5 sm:w-4 sm:h-4 rotate-[-10deg]">
            <div className="bg-[#f24e1e] rounded-tl-[1px] shadow-sm" />
            <div className="bg-[#7fbb00] rounded-tr-[1px] shadow-sm" />
            <div className="bg-[#00a4ef] rounded-bl-[1px] shadow-sm" />
            <div className="bg-[#ffb900] rounded-br-[1px] shadow-sm" />
          </div>
        </div>
        <span className="drop-shadow-md text-sm sm:text-base">start</span>
      </button>

      {/* Taskbar Items */}
      <div className="flex-1 flex items-center gap-1 overflow-x-auto scrollbar-hide px-1 sm:px-2">
        {windows.map((win) => {
          const isActive = win.id === activeWindowId && !win.isMinimized;
          const isMinimized = win.isMinimized;

          return (
            <button
              key={win.id}
              onClick={() => onWindowClick(win.id)}
              className={`h-8 px-2 sm:px-3 min-w-[60px] sm:min-w-[100px] max-w-[160px] text-[10px] sm:text-xs text-white truncate rounded border border-white/10 flex items-center gap-1 sm:gap-2 transition-all shrink-0 ${
                isActive 
                  ? 'bg-[#1941a5] shadow-inner font-bold' 
                  : isMinimized 
                    ? 'bg-[#4a7ecb]/50 opacity-70 italic border-dashed' 
                    : 'bg-[#4a7ecb] hover:bg-[#5a8edb]'
              }`}
            >
              <div className={`w-3 h-3 sm:w-4 sm:h-4 bg-white/20 rounded-sm shrink-0 ${isMinimized ? 'opacity-50' : ''}`} />
              <span className="truncate">{win.title}</span>
            </button>
          );
        })}
      </div>

      {/* System Tray */}
      <div className="h-full bg-[#0996f1] border-l border-[#0878c2] px-2 sm:px-4 flex items-center gap-2 sm:gap-3 text-white text-[10px] sm:text-xs shadow-inner shrink-0">
        <div className="hidden sm:flex items-center gap-2">
          {/* Icons */}
          <div className="w-3 h-3 bg-white/50 rounded-full" />
          <div className="w-3 h-3 bg-white/50 rounded-full" />
        </div>
        <div className="font-bold">
          {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
};
