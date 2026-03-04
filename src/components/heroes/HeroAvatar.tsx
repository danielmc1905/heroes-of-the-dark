import React from 'react';
import { HeroRole } from '../../game/types';
import { SpriteRenderer } from '../sprites/SpriteRenderer';

interface HeroAvatarProps {
  heroId: string;
  role: HeroRole;
  colorPrimary: string;
  colorSecondary: string;
  size?: number;
  isActive?: boolean;
  isDead?: boolean;
  isHit?: boolean;
}

export const HeroAvatar: React.FC<HeroAvatarProps> = ({
  heroId,
  role,
  colorPrimary,
  colorSecondary,
  size = 60,
  isActive = false,
  isDead = false,
  isHit = false,
}) => {
  return (
    <div className={`hero-avatar ${isActive ? 'anim-pulse' : ''}`}>
      <SpriteRenderer
        entityId={heroId}
        size={size}
        isActive={isActive}
        isDead={isDead}
        isHit={isHit}
      />
    </div>
  );
};
