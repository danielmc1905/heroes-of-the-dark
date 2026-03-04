import { HeroDefinition } from '../../types';
import { createGorath } from './gorath';
import { createSylara } from './sylara';
import { createVex } from './vex';
import { createNimara } from './nimara';
import { createShade } from './shade';

/**
 * Creates the full roster of playable heroes for a boss battle.
 *
 * Each hero is freshly instantiated so that successive calls always return
 * clean, unmodified definitions — safe for starting new encounters.
 */
export function createHeroes(): HeroDefinition[] {
  return [
    createGorath(),
    createSylara(),
    createVex(),
    createNimara(),
    createShade(),
  ];
}
