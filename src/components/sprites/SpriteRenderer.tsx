import React from 'react';
import { getCharacterArt } from './CharacterArt';

interface SpriteRendererProps {
  entityId: string;
  size?: number;
  isActive?: boolean;
  isDead?: boolean;
  isHit?: boolean;
  isCasting?: boolean;
  facing?: 'right' | 'left';
}

export const SpriteRenderer: React.FC<SpriteRendererProps> = ({
  entityId,
  size = 80,
  isActive = false,
  isDead = false,
  isHit = false,
  isCasting = false,
  facing = 'right',
}) => {
  const ArtComponent = getCharacterArt(entityId);
  if (!ArtComponent) return null;

  const classes = ['sprite-renderer'];
  if (isActive) classes.push('sprite--active');
  if (isDead) classes.push('sprite--dead');
  if (isHit) classes.push('sprite--hit');
  if (isCasting) classes.push('sprite--casting');

  return (
    <div
      className={classes.join(' ')}
      style={{
        width: size,
        height: size * 1.25, // characters are taller than wide
        transform: facing === 'left' ? 'scaleX(-1)' : undefined,
      }}
    >
      <ArtComponent className="sprite-svg" />
    </div>
  );
};
