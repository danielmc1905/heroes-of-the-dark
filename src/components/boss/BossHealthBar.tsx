import React from 'react';
import { BossDefinition, BossPhase } from '../../game/types';
import { HealthBar } from '../ui';

interface BossHealthBarProps {
  boss: BossDefinition;
}

export const BossHealthBar: React.FC<BossHealthBarProps> = ({ boss }) => {
  const hpPercent = (boss.stats.currentHP / boss.stats.maxHP) * 100;

  return (
    <div className="boss-health-bar-container">
      <div className="boss-health-bar-header">
        <span className={`boss-name ${boss.phase === BossPhase.Enraged ? 'boss-name--enraged' : ''}`}>
          {boss.name}, {boss.title}
        </span>
        <span className="boss-phase-label" style={{ color: boss.phase === BossPhase.Enraged ? '#ff2040' : '#c080ff' }}>
          Phase: {boss.phase}
        </span>
      </div>
      <HealthBar current={boss.stats.currentHP} max={boss.stats.maxHP} height={20} />
      {/* Phase threshold markers */}
      <div className="boss-phase-markers" style={{ position: 'relative', height: 4 }}>
        <div className="phase-marker" style={{ position: 'absolute', left: '50%', width: 2, height: '100%', background: '#ffaa00' }} title="Phase 2 at 50%" />
        <div className="phase-marker" style={{ position: 'absolute', left: '15%', width: 2, height: '100%', background: '#ff2020' }} title="Enrage at 15%" />
      </div>
    </div>
  );
};
