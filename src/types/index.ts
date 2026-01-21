export interface PlayerStats {
  health: number;
  maxHealth: number;
  energy: number;
  maxEnergy: number;
  happiness: number;
  maxHappiness: number;
  money: number;
  xp: number;
  level: number;
  nextLevelXp: number;
}

export interface GameTime {
  day: number;
  hour: number; // 0-23
}

export interface LogEntry {
  id: string;
  message: string;
  timestamp: string; // e.g. "Day 1, 08:00"
  type: 'info' | 'success' | 'warning' | 'danger';
}

export interface GameState {
  stats: PlayerStats;
  time: GameTime;
  logs: LogEntry[];
}
