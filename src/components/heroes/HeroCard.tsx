import React from 'react';
import { HeroDefinition } from '../../game/types';
import { HeroAvatar } from './HeroAvatar';
import { HealthBar, ActionGauge, AbilityBar, StatusIcon } from '../ui';

interface HeroCardProps {
  hero: HeroDefinition;
  isActive?: boolean;
}

export const HeroCard: React.FC<HeroCardProps> = ({ hero, isActive = false }) => {
  return (
    <div className={`hero-card panel ${!hero.isAlive ? 'hero-card--dead' : ''} ${isActive ? 'hero-card--active' : ''}`}
         style={{ borderColor: hero.colorPrimary + '60' }}>
      <div className="hero-card-header">
        <HeroAvatar heroId={hero.id} role={hero.role} colorPrimary={hero.colorPrimary} colorSecondary={hero.colorSecondary} size={48} isActive={isActive} isDead={!hero.isAlive} />
        <div className="hero-card-info">
          <span className="hero-name" style={{ color: hero.colorSecondary }}>{hero.name}</span>
          <span className="hero-title" style={{ color: hero.colorPrimary, fontSize: '10px', opacity: 0.7 }}>{hero.title}</span>
        </div>
      </div>
      <HealthBar current={hero.stats.currentHP} max={hero.stats.maxHP} />
      <ActionGauge value={hero.actionGauge} color={hero.colorSecondary} />
      {hero.buffs.length > 0 && (
        <div className="hero-card-buffs">
          {hero.buffs.map((buff, i) => (
            <StatusIcon key={`${buff.id}-${i}`} buff={buff} />
          ))}
        </div>
      )}
      <AbilityBar abilities={hero.abilities} />
      {!hero.isAlive && <div className="hero-card-dead-overlay">FALLEN</div>}
    </div>
  );
};
