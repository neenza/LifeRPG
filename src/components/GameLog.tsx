import React from 'react';
import type { LogEntry } from '../types';

interface GameLogProps {
  logs: LogEntry[];
}

export const GameLog: React.FC<GameLogProps> = ({ logs }) => {
  return (
    <div className="bg-slate-900 border-4 border-slate-600 p-2 h-64 flex flex-col">
      <div className="text-xs text-slate-400 mb-2 border-b-2 border-slate-700 pb-1 text-center">
        -- EVENT LOG --
      </div>
      <div className="overflow-y-auto flex-1 space-y-2 pr-2 custom-scrollbar">
        {logs.map((log) => (
          <div key={log.id} className="text-xs border-l-2 border-slate-700 pl-2 py-1">
            <div className="text-[10px] text-slate-500 mb-0.5">{log.timestamp}</div>
            <div className={`
              ${log.type === 'danger' ? 'text-red-400' : ''}
              ${log.type === 'success' ? 'text-green-400' : ''}
              ${log.type === 'warning' ? 'text-yellow-400' : ''}
              ${log.type === 'info' ? 'text-slate-300' : ''}
            `}>
              {log.message}
            </div>
          </div>
        ))}
        {logs.length === 0 && (
          <div className="text-slate-600 text-center italic mt-10">No events yet...</div>
        )}
      </div>
    </div>
  );
};
