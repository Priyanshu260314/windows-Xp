import React from 'react';
import { LogOut, Folder, FileText, Settings, Search, Globe, Grid3X3 } from 'lucide-react';

export const StartMenu = ({ isOpen, onClose, onLogout, onOpenApp, username }) => {
  if (!isOpen) return null;

  return (
    <div className="absolute bottom-10 left-0 w-full max-w-[380px] bg-white rounded-t-lg overflow-hidden xp-window-shadow flex flex-col z-[9999]">
      {/* Header */}
      <div className="h-14 bg-gradient-to-r from-[#0058e6] to-[#245edb] flex items-center px-3 gap-3">
        <div className="w-10 h-10 bg-white border-2 border-white rounded-md overflow-hidden shrink-0">
          <img src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${username}`} alt="avatar" />
        </div>
        <span className="text-white font-bold text-lg shadow-sm flex-1 truncate">{username}</span>
        <img src="https://img.icons8.com/color/48/windows-xp.png" alt="XP Logo" className="w-8 h-8 opacity-80" />
      </div>

      <div className="flex flex-1 border-t-2 border-[#ff9933]">
        {/* Left Side */}
        <div className="w-1/2 p-2 flex flex-col gap-1 bg-white">
          <button onClick={() => { onOpenApp('notepad'); onClose(); }} className="flex items-center gap-2 p-2 hover:bg-[#316ac5] hover:text-white rounded group">
            <FileText className="text-blue-500 group-hover:text-white" size={24} />
            <div className="text-left">
              <div className="font-bold text-xs">Notepad</div>
              <div className="text-[10px] opacity-70">Edit text files</div>
            </div>
          </button>
          <button onClick={() => { onOpenApp('explorer'); onClose(); }} className="flex items-center gap-2 p-2 hover:bg-[#316ac5] hover:text-white rounded group">
            <Folder className="text-yellow-500 group-hover:text-white" size={24} />
            <div className="text-left">
              <div className="font-bold text-xs">My Documents</div>
              <div className="text-[10px] opacity-70">Browse your files</div>
            </div>
          </button>
          <button onClick={() => { onOpenApp('ie'); onClose(); }} className="flex items-center gap-2 p-2 hover:bg-[#316ac5] hover:text-white rounded group">
            <Globe className="text-blue-600 group-hover:text-white" size={24} />
            <div className="text-left">
              <div className="font-bold text-xs">Internet Explorer</div>
              <div className="text-[10px] opacity-70">Browse the web</div>
            </div>
          </button>
          <button onClick={() => { onOpenApp('minesweeper'); onClose(); }} className="flex items-center gap-2 p-2 hover:bg-[#316ac5] hover:text-white rounded group">
            <Grid3X3 className="text-gray-600 group-hover:text-white" size={24} />
            <div className="text-left">
              <div className="font-bold text-xs">Minesweeper</div>
              <div className="text-[10px] opacity-70">Classic game</div>
            </div>
          </button>
          <div className="mt-auto border-t pt-2">
            <button className="flex items-center gap-2 p-2 w-full hover:bg-[#316ac5] hover:text-white rounded">
              <Search size={16} />
              <span className="text-xs">Search</span>
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="w-1/2 bg-[#d3e5fa] p-2 flex flex-col gap-2 border-l border-[#91b0df]">
          <div className="text-[#00156e] font-bold text-xs px-2 py-1">Recent Items</div>
          <div className="flex flex-col gap-1">
             {/* Placeholder for recent items */}
          </div>
          <div className="mt-auto flex flex-col gap-1">
            <button 
              onClick={() => { onOpenApp('control-panel'); onClose(); }}
              className="flex items-center gap-2 p-2 hover:bg-[#316ac5] hover:text-white rounded group"
            >
              <Settings className="text-[#00156e] group-hover:text-white" size={16} />
              <span className="text-xs font-bold">Control Panel</span>
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="h-10 bg-gradient-to-r from-[#245edb] to-[#0058e6] flex items-center justify-end px-2 gap-2">
        <button onClick={onLogout} className="flex items-center gap-1 bg-[#ff9933] hover:bg-[#ff8000] text-white px-2 py-1 rounded text-xs font-bold border border-white/30">
          <LogOut size={14} />
          Log Off
        </button>
      </div>
    </div>
  );
};
