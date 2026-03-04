import React from 'react';
import { HeroDefinition, BossDefinition } from '../../game/types';

interface TurnOrderBarProps {
  heroes: HeroDefinition[];
  boss: BossDefinition;
  turnOrder: string[];
  turnIndex: number;
  currentActorId: string | null;
}

export const TurnOrderBar: React.FC<TurnOrderBarProps> = ({ heroes, boss, turnOrder, turnIndex, currentActorId }) => {
  // Build lookup for entity info
  const entityMap = new Map<string, { name: string; color: string; isBoss: boolean; isAlive: boolean }>();
  for (const h of heroes) {
    entityMap.set(h.id, { name: h.name, color: h.colorSecondary, isBoss: false, isAlive: h.isAlive });
  }
  entityMap.set(boss.id, { name: boss.name, color: '#ff2040', isBoss: true, isAlive: boss.isAlive });

  // Show remaining turns in current round
  const safeOrder = turnOrder || [];
  const safeIndex = turnIndex || 0;
  const remaining = safeOrder.slice(safeIndex).filter(id => {
    const e = entityMap.get(id);
    return e && e.isAlive;
  });

  return (
    <div className="turn-order-bar">
      {remaining.map((id, i) => {
        const e = entityMap.get(id);
        if (!e) return null;
        const isCurrent = id === currentActorId;
        return (
          <div
            key={id}
            className={`turn-order-entry ${e.isBoss ? 'turn-order-entry--boss' : ''} ${isCurrent ? 'turn-order-entry--active' : ''}`}
            style={{ borderColor: e.color }}
          >
            <span className="turn-order-name">{e.name.split(' ')[0]}</span>
            {i === 0 && <span className="turn-order-arrow">▶</span>}
          </div>
        );
      })}
    </div>
  );
};
