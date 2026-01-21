import React from 'react';
import type { GameTime } from '../types';

interface HeaderProps {
  time: GameTime;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({ time, onReset }) => {
  const isNight = time.hour >= 20 || time.hour < 6;

  return (
    <header className="bg-slate-800 border-b-4 border-slate-600 p-4 mb-8 sticky top-0 z-10 shadow-lg">
      <div className="container mx-auto max-w-4xl flex justify-between items-center">
        <div>
          <h1 className="text-xl md:text-2xl text-yellow-400 text-shadow">LIFE RPG</h1>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-right">
            <div className="text-xs text-slate-400">DAY {time.day}</div>
            <div className={`text-lg ${isNight ? 'text-purple-300' : 'text-orange-300'}`}>
              {time.hour}:00
            </div>
          </div>

          <button
            onClick={onReset}
            className="bg-red-900 text-red-200 text-[10px] p-2 hover:bg-red-800 border border-red-700"
            title="Reset Game"
          >
            RESET
          </button>
        </div>
      </div>
    </header>
  );
};
