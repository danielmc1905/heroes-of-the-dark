import {
  HeroDefinition,
  HeroRole,
  DamageType,
  AbilityTarget,
} from '../../types';

/**
 * Sylara the Dawnweaver — Healer
 *
 * A radiant priestess who keeps the party alive with powerful heals,
 * shields, and protective blessings.
 */
export function createSylara(): HeroDefinition {
  return {
    id: 'sylara',
    name: 'Sylara',
    title: 'The Dawnweaver',
    role: HeroRole.Healer,
    colorPrimary: '#7b2d8e',
    colorSecondary: '#d4af37',
    actionGauge: 0,
    isAlive: true,
    threat: 0,
    buffs: [],
    stats: {
      maxHP: 2800,
      currentHP: 2800,
      attack: 90,
      defense: 120,
      speed: 75,
      baseAttack: 90,
      baseDefense: 120,
      baseSpeed: 75,
    },
    abilities: [
      {
        id: 'sylara-radiant-heal',
        name: 'Radiant Heal',
        description:
          'Channels a beam of warm light, healing the lowest-HP ally for 450.',
        cooldown: 2,
        currentCooldown: 0,
        effects: [
          {
            type: 'heal',
            target: AbilityTarget.LowestHPAlly,
            value: 450,
          },
        ],
      },
      {
        id: 'sylara-dawns-embrace',
        name: "Dawn's Embrace",
        description:
          'Bathes the entire party in dawn light, healing all allies for 250 and granting a heal-over-time of 80 per turn for 3 turns.',
        cooldown: 5,
        currentCooldown: 0,
        effects: [
          {
            type: 'heal',
            target: AbilityTarget.AllAllies,
            value: 250,
          },
          {
            type: 'buff',
            target: AbilityTarget.AllAllies,
            value: 80,
            duration: 3,
            tickDamage: 80,
          },
        ],
      },
      {
        id: 'sylara-purifying-light',
        name: 'Purifying Light',
        description:
          'Empowers an ally with purifying energy, increasing their attack by 25% for 3 turns.',
        cooldown: 4,
        currentCooldown: 0,
        effects: [
          {
            type: 'buff',
            target: AbilityTarget.SingleAlly,
            value: 0,
            duration: 3,
            statModifier: { attack: 1.25 },
          },
        ],
      },
      {
        id: 'sylara-divine-aegis',
        name: 'Divine Aegis',
        description:
          'Invokes a divine barrier that shields all allies for 400 and raises their defense by 15% for 2 turns.',
        cooldown: 7,
        currentCooldown: 0,
        effects: [
          {
            type: 'shield',
            target: AbilityTarget.AllAllies,
            value: 400,
          },
          {
            type: 'buff',
            target: AbilityTarget.AllAllies,
            value: 0,
            duration: 2,
            statModifier: { defense: 1.15 },
          },
        ],
      },
      {
        id: 'sylara-auto',
        name: 'Auto Attack',
        description: 'Hurls a small bolt of holy energy at the enemy.',
        cooldown: 0,
        currentCooldown: 0,
        autoAttack: true,
        effects: [
          {
            type: 'damage',
            target: AbilityTarget.SingleEnemy,
            damageType: DamageType.Magical,
            value: 60,
          },
        ],
      },
    ],
  };
}
