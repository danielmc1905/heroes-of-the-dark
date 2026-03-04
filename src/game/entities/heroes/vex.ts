import {
  HeroDefinition,
  HeroRole,
  DamageType,
  AbilityTarget,
} from '../../types';

/**
 * Vex the Wrathblade — Melee DPS
 *
 * A berserker who trades safety for raw physical output.
 * High attack with powerful AoE and self-buff abilities.
 */
export function createVex(): HeroDefinition {
  return {
    id: 'vex',
    name: 'Vex',
    title: 'The Wrathblade',
    role: HeroRole.MeleeDPS,
    colorPrimary: '#c41e1e',
    colorSecondary: '#ff6b35',
    actionGauge: 0,
    isAlive: true,
    threat: 0,
    buffs: [],
    stats: {
      maxHP: 3000,
      currentHP: 3000,
      attack: 195,
      defense: 100,
      speed: 80,
      baseAttack: 195,
      baseDefense: 100,
      baseSpeed: 80,
    },
    abilities: [
      {
        id: 'vex-fury-strike',
        name: 'Fury Strike',
        description:
          'A vicious overhead slash against a single target with a 25% chance to critically strike.',
        cooldown: 2,
        currentCooldown: 0,
        effects: [
          {
            type: 'damage',
            target: AbilityTarget.SingleEnemy,
            damageType: DamageType.Physical,
            value: 220,
            chance: 0.25,
          },
        ],
      },
      {
        id: 'vex-whirlwind',
        name: 'Whirlwind',
        description:
          'Spins in a deadly arc, dealing physical damage to all enemies.',
        cooldown: 4,
        currentCooldown: 0,
        effects: [
          {
            type: 'damage',
            target: AbilityTarget.AllEnemies,
            damageType: DamageType.Physical,
            value: 160,
          },
        ],
      },
      {
        id: 'vex-reckless-blow',
        name: 'Reckless Blow',
        description:
          'Delivers a devastating but reckless strike dealing 350 physical damage to one enemy, but lowers own defense by 20% for 2 turns.',
        cooldown: 5,
        currentCooldown: 0,
        effects: [
          {
            type: 'damage',
            target: AbilityTarget.SingleEnemy,
            damageType: DamageType.Physical,
            value: 350,
          },
          {
            type: 'debuff',
            target: AbilityTarget.Self,
            value: 0,
            duration: 2,
            statModifier: { defense: 0.8 },
          },
        ],
      },
      {
        id: 'vex-blood-frenzy',
        name: 'Blood Frenzy',
        description:
          'Enters a bloodthirsty rage, boosting attack by 35% and speed by 20% for 3 turns.',
        cooldown: 6,
        currentCooldown: 0,
        effects: [
          {
            type: 'buff',
            target: AbilityTarget.Self,
            value: 0,
            duration: 3,
            statModifier: { attack: 1.35, speed: 1.2 },
          },
        ],
      },
      {
        id: 'vex-auto',
        name: 'Auto Attack',
        description: 'A quick slash with his serrated blade.',
        cooldown: 0,
        currentCooldown: 0,
        autoAttack: true,
        effects: [
          {
            type: 'damage',
            target: AbilityTarget.SingleEnemy,
            damageType: DamageType.Physical,
            value: 120,
          },
        ],
      },
    ],
  };
}
