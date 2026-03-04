import {
  HeroDefinition,
  HeroRole,
  DamageType,
  AbilityTarget,
} from '../../types';

/**
 * Shade the Unseen — Assassin
 *
 * A lightning-fast assassin who excels at single-target damage with
 * bleeds, poisons, and armor-shredding debuffs.
 */
export function createShade(): HeroDefinition {
  return {
    id: 'shade',
    name: 'Shade',
    title: 'The Unseen',
    role: HeroRole.Assassin,
    colorPrimary: '#2a2a3a',
    colorSecondary: '#2ecc40',
    actionGauge: 0,
    isAlive: true,
    threat: 0,
    buffs: [],
    stats: {
      maxHP: 2400,
      currentHP: 2400,
      attack: 185,
      defense: 75,
      speed: 110,
      baseAttack: 185,
      baseDefense: 75,
      baseSpeed: 110,
    },
    abilities: [
      {
        id: 'shade-backstab',
        name: 'Backstab',
        description:
          'Strikes from the shadows with deadly precision, dealing 200 physical damage with high critical chance.',
        cooldown: 2,
        currentCooldown: 0,
        effects: [
          {
            type: 'damage',
            target: AbilityTarget.SingleEnemy,
            damageType: DamageType.Physical,
            value: 200,
            chance: 0.35,
          },
        ],
      },
      {
        id: 'shade-shadow-strike',
        name: 'Shadow Strike',
        description:
          'A quick blade strike that leaves a bleeding wound, dealing 170 immediate damage plus 50 bleed damage per turn for 3 turns.',
        cooldown: 3,
        currentCooldown: 0,
        effects: [
          {
            type: 'damage',
            target: AbilityTarget.SingleEnemy,
            damageType: DamageType.Physical,
            value: 170,
          },
          {
            type: 'debuff',
            target: AbilityTarget.SingleEnemy,
            value: 50,
            duration: 3,
            tickDamage: 50,
          },
        ],
      },
      {
        id: 'shade-poison-blade',
        name: 'Poison Blade',
        description:
          'Coats the blade in lethal toxin, dealing 140 physical damage and poisoning the target for 65 damage per turn for 4 turns.',
        cooldown: 4,
        currentCooldown: 0,
        effects: [
          {
            type: 'damage',
            target: AbilityTarget.SingleEnemy,
            damageType: DamageType.Physical,
            value: 140,
          },
          {
            type: 'debuff',
            target: AbilityTarget.SingleEnemy,
            value: 65,
            duration: 4,
            tickDamage: 65,
          },
        ],
      },
      {
        id: 'shade-death-mark',
        name: 'Death Mark',
        description:
          'Marks an enemy for death, reducing their defense by 25% for 3 turns and dealing 260 physical damage.',
        cooldown: 7,
        currentCooldown: 0,
        effects: [
          {
            type: 'debuff',
            target: AbilityTarget.SingleEnemy,
            value: 0,
            duration: 3,
            statModifier: { defense: 0.75 },
          },
          {
            type: 'damage',
            target: AbilityTarget.SingleEnemy,
            damageType: DamageType.Physical,
            value: 260,
          },
        ],
      },
      {
        id: 'shade-auto',
        name: 'Auto Attack',
        description: 'A swift dagger thrust from the shadows.',
        cooldown: 0,
        currentCooldown: 0,
        autoAttack: true,
        effects: [
          {
            type: 'damage',
            target: AbilityTarget.SingleEnemy,
            damageType: DamageType.Physical,
            value: 110,
          },
        ],
      },
    ],
  };
}
