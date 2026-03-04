import React from 'react';
import { Ability } from '../../game/types';
import { AbilityButton } from './AbilityButton';

interface AbilityBarProps {
  abilities: Ability[];
}

export const AbilityBar: React.FC<AbilityBarProps> = ({ abilities }) => {
  return (
    <div className="ability-bar">
      {abilities.filter(a => !a.autoAttack).map(ability => (
        <AbilityButton key={ability.id} ability={ability} />
      ))}
    </div>
  );
};
