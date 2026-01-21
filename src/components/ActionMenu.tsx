import React from 'react';

interface ActionMenuProps {
  actions: {
    work: () => void;
    sleep: () => void;
    eat: () => void;
    relax: () => void;
  }
}

const ActionButton = ({
  label,
  onClick,
  color,
  desc
}: {
  label: string;
  onClick: () => void;
  color: string;
  desc: string;
}) => (
  <button
    onClick={onClick}
    className={`
      ${color} text-slate-900
      p-4 border-b-4 border-r-4 border-slate-900 active:border-b-0 active:border-r-0 active:translate-y-1 active:translate-x-1 active:mt-1 active:ml-1
      transition-all
      flex flex-col items-center justify-center gap-2
      h-32 w-full
    `}
  >
    <span className="text-lg font-bold">{label}</span>
    <span className="text-[10px] text-center opacity-80">{desc}</span>
  </button>
);

export const ActionMenu: React.FC<ActionMenuProps> = ({ actions }) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <ActionButton
        label="WORK"
        onClick={actions.work}
        color="bg-orange-400 hover:bg-orange-300"
        desc="-Energy +$$$"
      />
      <ActionButton
        label="EAT"
        onClick={actions.eat}
        color="bg-green-400 hover:bg-green-300"
        desc="-$$$ +Health"
      />
      <ActionButton
        label="RELAX"
        onClick={actions.relax}
        color="bg-pink-400 hover:bg-pink-300"
        desc="-$$$ +Happy"
      />
      <ActionButton
        label="SLEEP"
        onClick={actions.sleep}
        color="bg-blue-400 hover:bg-blue-300"
        desc="Restore Energy"
      />
    </div>
  );
};
