import {
  HeroDefinition,
  HeroRole,
  DamageType,
  AbilityTarget,
} from '../../types';

/**
 * Nimara the Voidcaller — Ranged DPS
 *
 * A powerful mage who unleashes devastating magical attacks from afar.
 * Highest burst damage potential with debuff utility.
 */
export function createNimara(): HeroDefinition {
  return {
    id: 'nimara',
    name: 'Nimara',
    title: 'The Voidcaller',
    role: HeroRole.RangedDPS,
    colorPrimary: '#1a3a6a',
    colorSecondary: '#00d4d4',
    actionGauge: 0,
    isAlive: true,
    threat: 0,
    buffs: [],
    stats: {
      maxHP: 2600,
      currentHP: 2600,
      attack: 210,
      defense: 85,
      speed: 70,
      baseAttack: 210,
      baseDefense: 85,
      baseSpeed: 70,
    },
    abilities: [
      {
        id: 'nimara-arcane-bolt',
        name: 'Arcane Bolt',
        description:
          'Fires a concentrated bolt of arcane energy at a single enemy.',
        cooldown: 2,
        currentCooldown: 0,
        effects: [
          {
            type: 'damage',
            target: AbilityTarget.SingleEnemy,
            damageType: DamageType.Magical,
            value: 240,
          },
        ],
      },
      {
        id: 'nimara-void-eruption',
        name: 'Void Eruption',
        description:
          'Tears open a rift in the void, blasting all enemies with magical energy.',
        cooldown: 5,
        currentCooldown: 0,
        effects: [
          {
            type: 'damage',
            target: AbilityTarget.AllEnemies,
            damageType: DamageType.Magical,
            value: 180,
          },
        ],
      },
      {
        id: 'nimara-shadow-blight',
        name: 'Shadow Blight',
        description:
          'Curses a single enemy with shadow magic, dealing 100 immediate damage and 70 damage per turn for 3 turns.',
        cooldown: 4,
        currentCooldown: 0,
        effects: [
          {
            type: 'damage',
            target: AbilityTarget.SingleEnemy,
            damageType: DamageType.Magical,
            value: 100,
          },
          {
            type: 'debuff',
            target: AbilityTarget.SingleEnemy,
            value: 70,
            duration: 3,
            tickDamage: 70,
          },
        ],
      },
      {
        id: 'nimara-mana-storm',
        name: 'Mana Storm',
        description:
          'Unleashes a devastating storm of raw mana, dealing 320 magical damage and reducing the target\'s defense by 15% for 2 turns.',
        cooldown: 7,
        currentCooldown: 0,
        effects: [
          {
            type: 'damage',
            target: AbilityTarget.SingleEnemy,
            damageType: DamageType.Magical,
            value: 320,
          },
          {
            type: 'debuff',
            target: AbilityTarget.SingleEnemy,
            value: 0,
            duration: 2,
            statModifier: { defense: 0.85 },
          },
        ],
      },
      {
        id: 'nimara-auto',
        name: 'Auto Attack',
        description: 'Flings a small shard of void energy at the enemy.',
        cooldown: 0,
        currentCooldown: 0,
        autoAttack: true,
        effects: [
          {
            type: 'damage',
            target: AbilityTarget.SingleEnemy,
            damageType: DamageType.Magical,
            value: 100,
          },
        ],
      },
    ],
  };
}
