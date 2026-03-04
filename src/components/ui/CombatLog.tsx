import React, { useRef, useEffect } from 'react';
import { CombatLogEntry } from '../../game/types';

interface CombatLogProps {
  entries: CombatLogEntry[];
}

export const CombatLog: React.FC<CombatLogProps> = ({ entries }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries.length]);

  return (
    <div className="combat-log" ref={scrollRef}>
      {entries.map(entry => (
        <div key={entry.id} className={`combat-log-entry combat-log-entry--${entry.type}`}>
          <span className="log-entry">
            {entry.message}
          </span>
        </div>
      ))}
    </div>
  );
};
