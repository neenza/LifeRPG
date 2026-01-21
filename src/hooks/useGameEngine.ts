import { useState, useEffect } from 'react';
import type { GameState, LogEntry, PlayerStats, GameTime } from '../types';
import { INITIAL_STATS, INITIAL_TIME, ACTIONS, LEVEL_SCALING_FACTOR } from '../utils/gameConstants';

const STORAGE_KEY = 'liferpg_save_v1';

export const useGameEngine = () => {
  const [gameState, setGameState] = useState<GameState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to load save', e);
      }
    }
    return {
      stats: INITIAL_STATS,
      time: INITIAL_TIME,
      logs: [{
        id: 'init',
        message: 'Welcome to Life RPG! Start by finding a job or getting some rest.',
        timestamp: 'Day 1, 08:00',
        type: 'info'
      }]
    };
  });

  // Auto-save
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
  }, [gameState]);

  const addLog = (message: string, type: LogEntry['type'] = 'info') => {
    setGameState(prev => {
      const timeStr = `Day ${prev.time.day}, ${prev.time.hour}:00`;
      const newLog: LogEntry = {
        id: Date.now().toString() + Math.random(),
        message,
        timestamp: timeStr,
        type
      };
      // Keep last 50 logs
      return { ...prev, logs: [newLog, ...prev.logs].slice(0, 50) };
    });
  };

  const updateStats = (updates: Partial<PlayerStats>) => {
    setGameState(prev => {
      let newStats = { ...prev.stats, ...updates };

      // Level Up Logic
      if (newStats.xp >= newStats.nextLevelXp) {
        newStats.level += 1;
        newStats.xp -= newStats.nextLevelXp;
        newStats.nextLevelXp = Math.floor(newStats.nextLevelXp * LEVEL_SCALING_FACTOR);
        // Bonus for leveling up
        newStats.maxEnergy += 5;
        newStats.maxHealth += 5;
        newStats.energy = newStats.maxEnergy;
        newStats.health = newStats.maxHealth;
        newStats.happiness = newStats.maxHappiness;

        // We can't use addLog here directly because we are inside setState
        // So we'll handle logging in the action wrappers or handle it via a side effect mechanism,
        // but for simplicity, we can just mutate the logs in this reducer-like update if we really wanted to,
        // but let's stick to simple state updates.
        // We will return a flag or handle the message in the calling function?
        // Actually, let's just do the check *before* calling updateStats in the action, or update updateStats to handle logs (which is messy).

        // Better: `updateStats` just updates stats. The caller checks for level up?
        // No, the logic should be central.
        // Let's modify the state update to handle level up inline.
      }

      // Clamping
      newStats.health = Math.max(0, Math.min(newStats.health, newStats.maxHealth));
      newStats.energy = Math.max(0, Math.min(newStats.energy, newStats.maxEnergy));
      newStats.happiness = Math.max(0, Math.min(newStats.happiness, newStats.maxHappiness));
      newStats.money = Math.max(0, newStats.money);

      return { ...prev, stats: newStats };
    });
  };

  // Helper to advance time and update state in one go
  const processAction = (
    actionName: string,
    statChanges: Partial<PlayerStats>,
    timeCost: number,
    logMessage: string
  ) => {
    setGameState(prev => {
      let newStats = { ...prev.stats };
      let newTime = { ...prev.time };
      let logs = [...prev.logs];

      // Apply Stat Changes
      // We need to handle current values vs max values carefully
      // statChanges might have negatives.

      // Explicitly handle costs/gains from arguments
      if (statChanges.energy !== undefined) newStats.energy += statChanges.energy;
      if (statChanges.health !== undefined) newStats.health += statChanges.health;
      if (statChanges.happiness !== undefined) newStats.happiness += statChanges.happiness;
      if (statChanges.money !== undefined) newStats.money += statChanges.money;
      if (statChanges.xp !== undefined) newStats.xp += statChanges.xp;

      // Time Progression
      newTime.hour += timeCost;
      while (newTime.hour >= 24) {
        newTime.hour -= 24;
        newTime.day += 1;
        // Daily tick effects could go here
      }

      // Level Up Check
      let leveledUp = false;
      while (newStats.xp >= newStats.nextLevelXp) {
        leveledUp = true;
        newStats.xp -= newStats.nextLevelXp;
        newStats.level += 1;
        newStats.nextLevelXp = Math.floor(newStats.nextLevelXp * LEVEL_SCALING_FACTOR);

        newStats.maxEnergy += 5;
        newStats.maxHealth += 5;
        newStats.maxHappiness += 5;

        // Restore on level up
        newStats.energy = newStats.maxEnergy;
        newStats.health = newStats.maxHealth;
        newStats.happiness = newStats.maxHappiness;
      }

      // Clamping
      newStats.health = Math.max(0, Math.min(newStats.health, newStats.maxHealth));
      newStats.energy = Math.max(0, Math.min(newStats.energy, newStats.maxEnergy));
      newStats.happiness = Math.max(0, Math.min(newStats.happiness, newStats.maxHappiness));
      newStats.money = Math.max(0, newStats.money);

      // Logging
      const timeStr = `Day ${newTime.day}, ${newTime.hour}:00`;
      logs.unshift({
        id: Date.now().toString() + Math.random(),
        message: logMessage,
        timestamp: timeStr,
        type: 'info'
      });

      if (leveledUp) {
        logs.unshift({
          id: Date.now().toString() + Math.random() + 'lvl',
          message: `LEVEL UP! You are now level ${newStats.level}. Max stats increased!`,
          timestamp: timeStr,
          type: 'success'
        });
      }

      // Check for Game Over / Pass Out
      if (newStats.health <= 0) {
        newStats.health = Math.floor(newStats.maxHealth * 0.5);
        newStats.energy = Math.floor(newStats.maxEnergy * 0.5);
        newStats.money = Math.floor(newStats.money / 2);

        newTime.day += 1;
        newTime.hour = 8;

        logs.unshift({
          id: Date.now().toString() + Math.random() + 'death',
          message: `CRITICAL: You passed out! Woke up in hospital. Medical bills took 50% of your money.`,
          timestamp: `Day ${newTime.day}, 08:00`,
          type: 'danger'
        });
      }

      return {
        ...prev,
        stats: newStats,
        time: newTime,
        logs: logs.slice(0, 50)
      };
    });
  };

  const work = () => {
    if (gameState.stats.energy < ACTIONS.WORK.energyCost) {
      addLog("Too tired to work! Sleep specifically restores energy.", 'warning');
      return;
    }
    processAction(
      'Work',
      {
        energy: -ACTIONS.WORK.energyCost,
        happiness: -ACTIONS.WORK.happinessCost,
        money: ACTIONS.WORK.moneyGain,
        xp: ACTIONS.WORK.xpGain
      },
      ACTIONS.WORK.timeCost,
      "You worked hard at the office."
    );
  };

  const sleep = () => {
    // Calculate energy needed
    const energyNeeded = gameState.stats.maxEnergy - gameState.stats.energy;
    // Sleep always takes 8 hours but restores everything
    processAction(
      'Sleep',
      {
        energy: energyNeeded, // Fill to full (clamped later)
        health: ACTIONS.SLEEP.healthGain,
        happiness: ACTIONS.SLEEP.happinessGain
      },
      ACTIONS.SLEEP.timeCost,
      "You slept well and feel refreshed."
    );
  };

  const eat = () => {
    if (gameState.stats.money < ACTIONS.EAT.moneyCost) {
      addLog("Not enough money to buy food!", 'danger');
      return;
    }
    processAction(
      'Eat',
      {
        money: -ACTIONS.EAT.moneyCost,
        health: ACTIONS.EAT.healthGain,
        energy: ACTIONS.EAT.energyGain,
        happiness: ACTIONS.EAT.happinessGain
      },
      ACTIONS.EAT.timeCost,
      "You ate a delicious meal."
    );
  };

  const relax = () => {
    if (gameState.stats.money < ACTIONS.RELAX.moneyCost) {
       addLog("Not enough money to relax (maybe go for a walk instead? - Not implemented yet)", 'danger');
       return;
    }
    processAction(
      'Relax',
      {
        money: -ACTIONS.RELAX.moneyCost,
        happiness: ACTIONS.RELAX.happinessGain,
        energy: -ACTIONS.RELAX.energyCost // might cost a little energy or 0
      },
      ACTIONS.RELAX.timeCost,
      "You took some time to relax."
    );
  };

  const resetGame = () => {
    if(confirm("Are you sure you want to reset your progress?")) {
        setGameState({
          stats: INITIAL_STATS,
          time: INITIAL_TIME,
          logs: [{
            id: 'reset',
            message: 'Game Reset.',
            timestamp: 'Day 1, 08:00',
            type: 'info'
          }]
        });
    }
  };

  return {
    gameState,
    actions: {
      work,
      sleep,
      eat,
      relax,
      resetGame
    }
  };
};
