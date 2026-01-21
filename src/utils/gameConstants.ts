import type { PlayerStats, GameTime } from '../types';

export const INITIAL_STATS: PlayerStats = {
  health: 100,
  maxHealth: 100,
  energy: 100,
  maxEnergy: 100,
  happiness: 100,
  maxHappiness: 100,
  money: 50,
  xp: 0,
  level: 1,
  nextLevelXp: 100,
};

export const INITIAL_TIME: GameTime = {
  day: 1,
  hour: 8, // Start at 8 AM
};

export const ACTIONS = {
  WORK: {
    energyCost: 20,
    happinessCost: 5,
    moneyGain: 40,
    xpGain: 20,
    timeCost: 2
  },
  SLEEP: {
    energyGain: 100, // Full restore usually
    healthGain: 10,
    happinessGain: 5,
    timeCost: 8
  },
  EAT: {
    moneyCost: 15,
    healthGain: 20,
    energyGain: 10,
    timeCost: 1,
    happinessGain: 2
  },
  RELAX: {
    moneyCost: 10,
    happinessGain: 20,
    energyCost: 0,
    timeCost: 1
  },
};

export const LEVEL_SCALING_FACTOR = 1.2;
