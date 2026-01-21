import React from 'react';
import type { PlayerStats } from '../types';

interface StatsDisplayProps {
  stats: PlayerStats;
}

const ProgressBar = ({
  label,
  value,
  max,
  color
}: {
  label: string;
  value: number;
  max: number;
  color: string;
}) => {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1 text-xs uppercase tracking-widest">
        <span>{label}</span>
        <span>{Math.floor(value)}/{max}</span>
      </div>
      <div className="w-full bg-slate-700 h-4 border-2 border-slate-600">
        <div
          className={`h-full ${color} transition-all duration-300`}
          style={{ width: `${percent}%` }}
        ></div>
      </div>
    </div>
  );
};

export const StatsDisplay: React.FC<StatsDisplayProps> = ({ stats }) => {
  return (
    <div className="bg-slate-800 border-4 border-slate-600 p-4">
      <h2 className="text-xl text-yellow-400 mb-6 text-center border-b-4 border-slate-700 pb-2">STATUS</h2>

      <div className="mb-6 flex justify-between items-center bg-slate-900 p-2 border-2 border-slate-700">
        <div className="text-yellow-200">
          <span className="text-xs block text-slate-400">MONEY</span>
          ${stats.money}
        </div>
        <div className="text-right text-cyan-200">
          <span className="text-xs block text-slate-400">LEVEL</span>
          {stats.level}
        </div>
      </div>

      <ProgressBar
        label="Health"
        value={stats.health}
        max={stats.maxHealth}
        color="bg-red-500"
      />
      <ProgressBar
        label="Energy"
        value={stats.energy}
        max={stats.maxEnergy}
        color="bg-green-500"
      />
      <ProgressBar
        label="Happiness"
        value={stats.happiness}
        max={stats.maxHappiness}
        color="bg-pink-500"
      />
      <ProgressBar
        label="XP"
        value={stats.xp}
        max={stats.nextLevelXp}
        color="bg-blue-500"
      />
    </div>
  );
};
