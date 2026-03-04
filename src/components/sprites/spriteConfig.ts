import { HeroRole } from '../../game/types';

export interface SpriteConfig {
  glowColor: string;
  role?: HeroRole;
}

const CONFIGS: Record<string, SpriteConfig> = {
  gorath:          { glowColor: '#d4920a', role: HeroRole.Tank },
  sylara:          { glowColor: '#d4af37', role: HeroRole.Healer },
  vex:             { glowColor: '#ff6b35', role: HeroRole.MeleeDPS },
  nimara:          { glowColor: '#00d4d4', role: HeroRole.RangedDPS },
  shade:           { glowColor: '#2ecc40', role: HeroRole.Assassin },
  'boss-malachar': { glowColor: '#ff2040' },
};

export function getSpriteConfig(entityId: string): SpriteConfig | undefined {
  return CONFIGS[entityId];
}
