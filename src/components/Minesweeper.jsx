import React, { useState, useEffect, useCallback } from 'react';

export const Minesweeper = ({ onWin }) => {
  const ROWS = 10;
  const COLS = 10;
  const MINES = 15;

  const [grid, setGrid] = useState([]);
  const [gameOver, setGameOver] = useState(false);
  const [win, setWin] = useState(false);
  const [time, setTime] = useState(0);

  const initGrid = useCallback(() => {
    const newGrid = Array(ROWS).fill(null).map(() =>
      Array(COLS).fill(null).map(() => ({
        isMine: false,
        isRevealed: false,
        isFlagged: false,
        neighborCount: 0,
      }))
    );

    // Place mines
    let minesPlaced = 0;
    while (minesPlaced < MINES) {
      const r = Math.floor(Math.random() * ROWS);
      const c = Math.floor(Math.random() * COLS);
      if (!newGrid[r][c].isMine) {
        newGrid[r][c].isMine = true;
        minesPlaced++;
      }
    }

    // Calculate neighbors
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (newGrid[r][c].isMine) continue;
        let count = 0;
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && newGrid[nr][nc].isMine) {
              count++;
            }
          }
        }
        newGrid[r][c].neighborCount = count;
      }
    }

    setGrid(newGrid);
    setGameOver(false);
    setWin(false);
    setTime(0);
  }, []);

  useEffect(() => {
    initGrid();
  }, [initGrid]);

  useEffect(() => {
    let timer;
    if (!gameOver && !win && grid.length > 0) {
      timer = setInterval(() => setTime(t => t + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [gameOver, win, grid]);

  const revealCell = (r, c) => {
    if (gameOver || win || grid[r][c].isRevealed || grid[r][c].isFlagged) return;

    const newGrid = [...grid.map(row => [...row])];
    
    if (newGrid[r][c].isMine) {
      setGameOver(true);
      // Reveal all mines
      newGrid.forEach(row => row.forEach(cell => {
        if (cell.isMine) cell.isRevealed = true;
      }));
      setGrid(newGrid);
      return;
    }

    const floodFill = (row, col) => {
      if (row < 0 || row >= ROWS || col < 0 || col >= COLS || newGrid[row][col].isRevealed || newGrid[row][col].isMine) return;
      
      newGrid[row][col].isRevealed = true;
      
      if (newGrid[row][col].neighborCount === 0) {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            floodFill(row + dr, col + dc);
          }
        }
      }
    };

    floodFill(r, c);

    // Check win
    const unrevealedSafeCells = newGrid.flat().filter(cell => !cell.isMine && !cell.isRevealed).length;
    if (unrevealedSafeCells === 0) {
      setWin(true);
      onWin(time);
    }

    setGrid(newGrid);
  };

  const toggleFlag = (e, r, c) => {
    e.preventDefault();
    if (gameOver || win || grid[r][c].isRevealed) return;
    const newGrid = [...grid.map(row => [...row])];
    newGrid[r][c].isFlagged = !newGrid[r][c].isFlagged;
    setGrid(newGrid);
  };

  return (
    <div className="bg-[#c0c0c0] p-2 flex flex-col items-center gap-2 select-none h-full overflow-auto">
      <div className="flex justify-between w-full max-w-[260px] bg-[#808080] border-2 border-white border-l-[#808080] border-t-[#808080] p-1 text-[#ff0000] font-mono text-xl">
        <div className="bg-black px-1 w-12 text-center">{MINES - grid.flat().filter(c => c.isFlagged).length}</div>
        <button onClick={initGrid} className="xp-button text-lg leading-none">
          {gameOver ? '😵' : win ? '😎' : '🙂'}
        </button>
        <div className="bg-black px-1 w-12 text-center">{Math.min(time, 999)}</div>
      </div>
      
      <div className="grid grid-cols-10 border-2 border-gray-600 bg-gray-400 scale-90 sm:scale-100 origin-top">
        {grid.map((row, r) => row.map((cell, c) => (
          <div
            key={`${r}-${c}`}
            onClick={() => revealCell(r, c)}
            onContextMenu={(e) => toggleFlag(e, r, c)}
            className={`w-6 h-6 border flex items-center justify-center text-xs font-bold
              ${cell.isRevealed 
                ? 'bg-gray-200 border-gray-400' 
                : 'bg-gray-300 border-white border-r-gray-600 border-b-gray-600 active:border-gray-600 active:border-r-white active:border-b-white'
              }`}
          >
            {cell.isRevealed && (
              cell.isMine ? '💣' : cell.neighborCount > 0 ? cell.neighborCount : ''
            )}
            {!cell.isRevealed && cell.isFlagged && '🚩'}
          </div>
        )))}
      </div>
    </div>
  );
};
