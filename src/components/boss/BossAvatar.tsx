import React from 'react';
import { BossPhase } from '../../game/types';
import { SpriteRenderer } from '../sprites/SpriteRenderer';

interface BossAvatarProps {
  phase: BossPhase;
  bossId?: string;
  colorPrimary: string;
  colorSecondary: string;
  size?: number;
  isActive?: boolean;
}

const PHASE_FILTERS: Record<BossPhase, React.CSSProperties> = {
  [BossPhase.Tyrant]: {
    filter: 'drop-shadow(0 0 8px rgba(96, 32, 160, 0.5))',
  },
  [BossPhase.Unleashed]: {
    filter: 'drop-shadow(0 0 14px rgba(200, 30, 60, 0.6)) brightness(1.1)',
  },
  [BossPhase.Enraged]: {
    filter: 'drop-shadow(0 0 20px rgba(255, 40, 40, 0.7)) brightness(1.2)',
  },
};

export const BossAvatar: React.FC<BossAvatarProps> = ({
  phase,
  bossId = 'boss-malachar',
  colorPrimary,
  colorSecondary,
  size = 120,
  isActive = false,
}) => {
  const phaseStyle = PHASE_FILTERS[phase];

  return (
    <div
      className={`boss-avatar-wrapper ${isActive ? 'anim-pulse' : ''} ${phase === BossPhase.Enraged ? 'boss-avatar--enraged' : ''}`}
      style={{ ...phaseStyle, position: 'relative' }}
    >
      {/* Phase aura ring */}
      <div className={`boss-phase-aura boss-phase-aura--${phase.toLowerCase()}`} />

      <SpriteRenderer
        entityId={bossId}
        size={size}
        isActive={isActive}
      />
    </div>
  );
};
