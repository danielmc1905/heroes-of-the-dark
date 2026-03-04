import {
  HeroDefinition,
  HeroRole,
  DamageType,
  AbilityTarget,
} from '../../types';

/**
 * Gorath the Unyielding — Tank
 *
 * A heavily-armoured frontliner who draws enemy fire and absorbs punishment.
 * High HP and defense with crowd-control and mitigation abilities.
 */
export function createGorath(): HeroDefinition {
  return {
    id: 'gorath',
    name: 'Gorath',
    title: 'The Unyielding',
    role: HeroRole.Tank,
    colorPrimary: '#5a6068',
    colorSecondary: '#d4920a',
    actionGauge: 0,
    isAlive: true,
    threat: 0,
    buffs: [],
    stats: {
      maxHP: 4200,
      currentHP: 4200,
      attack: 110,
      defense: 180,
      speed: 60,
      baseAttack: 110,
      baseDefense: 180,
      baseSpeed: 60,
    },
    abilities: [
      {
        id: 'gorath-shield-slam',
        name: 'Shield Slam',
        description:
          'Slams a single enemy with a reinforced shield, dealing heavy physical damage.',
        cooldown: 3,
        currentCooldown: 0,
        effects: [
          {
            type: 'damage',
            target: AbilityTarget.SingleEnemy,
            damageType: DamageType.Physical,
            value: 130,
          },
        ],
      },
      {
        id: 'gorath-iron-bastion',
        name: 'Iron Bastion',
        description:
          'Fortifies himself with an iron stance, raising defense by 40% for 3 turns and gaining a 600-point shield.',
        cooldown: 5,
        currentCooldown: 0,
        effects: [
          {
            type: 'buff',
            target: AbilityTarget.Self,
            value: 0,
            duration: 3,
            statModifier: { defense: 1.4 },
          },
          {
            type: 'shield',
            target: AbilityTarget.Self,
            value: 600,
          },
        ],
      },
      {
        id: 'gorath-taunt',
        name: 'Taunt',
        description:
          'Roars at the enemy, forcing them to target Gorath for 2 turns while boosting his own defense by 20%.',
        cooldown: 4,
        currentCooldown: 0,
        effects: [
          {
            type: 'taunt',
            target: AbilityTarget.Self,
            value: 0,
            duration: 2,
          },
          {
            type: 'buff',
            target: AbilityTarget.Self,
            value: 0,
            duration: 2,
            statModifier: { defense: 1.2 },
          },
        ],
      },
      {
        id: 'gorath-earthquake',
        name: 'Earthquake',
        description:
          'Stomps the ground with devastating force, dealing physical damage to all enemies with a 30% chance to stun for 1 turn.',
        cooldown: 6,
        currentCooldown: 0,
        effects: [
          {
            type: 'damage',
            target: AbilityTarget.AllEnemies,
            damageType: DamageType.Physical,
            value: 90,
          },
          {
            type: 'stun',
            target: AbilityTarget.AllEnemies,
            value: 0,
            duration: 1,
            chance: 0.3,
          },
        ],
      },
      {
        id: 'gorath-auto',
        name: 'Auto Attack',
        description: 'A basic melee strike with his shield.',
        cooldown: 0,
        currentCooldown: 0,
        autoAttack: true,
        effects: [
          {
            type: 'damage',
            target: AbilityTarget.SingleEnemy,
            damageType: DamageType.Physical,
            value: 80,
          },
        ],
      },
    ],
  };
}
