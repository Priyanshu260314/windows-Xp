import React, { useState, memo } from 'react';
import { motion, useDragControls } from 'motion/react';
import { X, Minus, Square } from 'lucide-react';

export const Window = memo(({
  title,
  children,
  onClose,
  onMinimize,
  onMaximize,
  isActive,
  zIndex,
  onClick
}) => {
  const [isMaximized, setIsMaximized] = useState(false);
  const dragControls = useDragControls();

  const handleMaximize = () => {
    setIsMaximized(!isMaximized);
    onMaximize();
  };

  // Responsive default size
  const defaultWidth = typeof window !== 'undefined' ? Math.min(window.innerWidth * 0.9, 600) : 600;
  const defaultHeight = typeof window !== 'undefined' ? Math.min(window.innerHeight * 0.7, 400) : 400;

  return (
    <motion.div
      drag={!isMaximized}
      dragControls={dragControls}
      dragListener={false}
      dragMomentum={false}
      dragElastic={0}
      dragConstraints={{ left: 0, top: 0, right: typeof window !== 'undefined' ? window.innerWidth - 100 : 0, bottom: typeof window !== 'undefined' ? window.innerHeight - 100 : 0 }}
      onPointerDown={onClick}
      onContextMenu={(e) => e.stopPropagation()}
      className={`absolute ${isMaximized ? 'inset-0 !m-0 !w-full !h-full !translate-x-0 !translate-y-0' : 'min-w-[280px] min-h-[150px] resize overflow-hidden'} bg-xp-window border-2 border-xp-header rounded-t-lg xp-window-shadow flex flex-col`}
      style={{ 
        zIndex, 
        width: isMaximized ? '100%' : `${defaultWidth}px`, 
        height: isMaximized ? '100%' : `${defaultHeight}px`,
        maxWidth: '100vw',
        maxHeight: 'calc(100vh - 40px)'
      }}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', damping: 25, stiffness: 300, opacity: { duration: 0.15 } }}
    >
      {/* Header */}
      <div 
        onPointerDown={(e) => !isMaximized && dragControls.start(e)}
        className={`h-8 flex items-center justify-between px-2 shrink-0 ${isActive ? 'bg-gradient-to-r from-[#0058e6] to-[#245edb]' : 'bg-gradient-to-r from-[#7a96df] to-[#9fb1e5]'} text-white font-bold text-sm cursor-default select-none`}
      >
        <div className="flex items-center gap-2 pointer-events-none">
          <div className="w-5 h-5 bg-white/20 rounded-sm flex items-center justify-center">
            <div className="w-3 h-3 bg-white rounded-full opacity-50" />
          </div>
          <span className="truncate max-w-[150px] sm:max-w-[200px]">{title}</span>
        </div>
        <div className="flex gap-1 pointer-events-auto">
          <button onClick={(e) => { e.stopPropagation(); onMinimize(); }} className="w-5 h-5 bg-[#245edb] border border-white/50 rounded-sm flex items-center justify-center hover:bg-[#3c813f] transition-colors">
            <Minus size={12} strokeWidth={3} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); handleMaximize(); }} className="w-5 h-5 bg-[#245edb] border border-white/50 rounded-sm flex items-center justify-center hover:bg-[#3c813f] transition-colors">
            <Square size={10} strokeWidth={3} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); onClose(); }} className="w-5 h-5 bg-[#e81123] border border-white/50 rounded-sm flex items-center justify-center hover:bg-[#ff4d4d] transition-colors">
            <X size={12} strokeWidth={3} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 bg-white m-1 border border-gray-400 overflow-auto">
        {children}
      </div>
      
      {/* Resize Handle Overlay (Visual hint for CSS resize) */}
      {!isMaximized && (
        <div className="absolute bottom-0 right-0 w-4 h-4 cursor-nwse-resize pointer-events-none flex items-end justify-end p-0.5">
          <div className="w-1.5 h-1.5 border-r-2 border-b-2 border-gray-400" />
        </div>
      )}
    </motion.div>
  );
});
