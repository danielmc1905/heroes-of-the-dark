import React from 'react';
import { HeroDefinition } from '../../game/types';
import { HeroCard } from './HeroCard';

interface HeroPartyProps {
  heroes: HeroDefinition[];
  currentActorId: string | null;
}

export const HeroParty: React.FC<HeroPartyProps> = ({ heroes, currentActorId }) => {
  return (
    <div className="hero-party">
      {heroes.map(hero => (
        <HeroCard key={hero.id} hero={hero} isActive={hero.id === currentActorId} />
      ))}
    </div>
  );
};
