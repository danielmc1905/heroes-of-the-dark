import React from 'react';
import { Ability } from '../../game/types';

interface AbilityButtonProps {
  ability: Ability;
  disabled?: boolean;
}

export const AbilityButton: React.FC<AbilityButtonProps> = ({ ability, disabled }) => {
  const onCooldown = ability.currentCooldown > 0;

  return (
    <div
      className={`ability-button ${onCooldown ? 'ability-button--cooldown' : ''} ${disabled ? 'ability-button--disabled' : ''}`}
    >
      <span className="ability-name">{ability.name}</span>
      {onCooldown && <span className="ability-cooldown">{ability.currentCooldown}</span>}
    </div>
  );
};
