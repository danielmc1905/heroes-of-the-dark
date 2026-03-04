import React from 'react';
import { BossDefinition } from '../../game/types';
import { BossAvatar } from './BossAvatar';
import { BossHealthBar } from './BossHealthBar';
import { StatusIcon } from '../ui';

interface BossDisplayProps {
  boss: BossDefinition;
  isActive?: boolean;
}

export const BossDisplay: React.FC<BossDisplayProps> = ({ boss, isActive = false }) => {
  return (
    <div className={`boss-display panel panel--boss ${isActive ? 'boss-display--active' : ''}`}>
      <BossAvatar
        phase={boss.phase}
        bossId={boss.id}
        colorPrimary={boss.colorPrimary}
        colorSecondary={boss.colorSecondary}
        isActive={isActive}
      />
      <BossHealthBar boss={boss} />
      {boss.buffs.length > 0 && (
        <div className="boss-buffs">
          {boss.buffs.map((buff, i) => (
            <StatusIcon key={`${buff.id}-${i}`} buff={buff} />
          ))}
        </div>
      )}
    </div>
  );
};
