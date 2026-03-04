import {
  type Ability,
  type BossDefinition,
  AbilityTarget,
  BossPhase,
  DamageType,
} from '../../types';

// ============================================================================
// Malachar, the Dread Sovereign
// ============================================================================

// ---- Phase 1 (Tyrant) abilities -------------------------------------------

const shadowStrike: Ability = {
  id: 'malachar-shadow-strike',
  name: 'Shadow Strike',
  description: 'A devastating strike targeting the greatest threat.',
  cooldown: 2,
  currentCooldown: 0,
  effects: [
    {
      type: 'damage',
      target: AbilityTarget.SingleEnemy,
      damageType: DamageType.Physical,
      value: 200,
    },
  ],
};

const darkPulse: Ability = {
  id: 'malachar-dark-pulse',
  name: 'Dark Pulse',
  description: 'Unleashes a wave of dark energy that strikes all enemies.',
  cooldown: 4,
  currentCooldown: 0,
  effects: [
    {
      type: 'damage',
      target: AbilityTarget.AllEnemies,
      damageType: DamageType.Magical,
      value: 130,
    },
  ],
};

const voidCrush: Ability = {
  id: 'malachar-void-crush',
  name: 'Void Crush',
  description: 'Crushes a single enemy with the weight of the void. May stun.',
  cooldown: 5,
  currentCooldown: 0,
  effects: [
    {
      type: 'damage',
      target: AbilityTarget.SingleEnemy,
      damageType: DamageType.Physical,
      value: 250,
    },
    {
      type: 'stun',
      target: AbilityTarget.SingleEnemy,
      value: 1,
      duration: 1,
      chance: 0.5,
    },
  ],
};

const darkEmpowerment: Ability = {
  id: 'malachar-dark-empowerment',
  name: 'Dark Empowerment',
  description: 'Channels dark energy to bolster attack power.',
  cooldown: 6,
  currentCooldown: 0,
  effects: [
    {
      type: 'buff',
      target: AbilityTarget.Self,
      value: 1.2,
      duration: 3,
      statModifier: { attack: 1.2 },
    },
  ],
};

const autoAttack: Ability = {
  id: 'malachar-auto',
  name: 'Auto Attack',
  description: 'A basic strike against a single enemy.',
  cooldown: 0,
  currentCooldown: 0,
  autoAttack: true,
  effects: [
    {
      type: 'damage',
      target: AbilityTarget.SingleEnemy,
      damageType: DamageType.Physical,
      value: 140,
    },
  ],
};

// ---- Phase 2 (Unleashed) additional abilities -----------------------------

const shadowPlague: Ability = {
  id: 'malachar-shadow-plague',
  name: 'Shadow Plague',
  description: 'Spreads a plague that weakens enemy defenses while dealing damage.',
  cooldown: 5,
  currentCooldown: 0,
  effects: [
    {
      type: 'debuff',
      target: AbilityTarget.AllEnemies,
      value: 0.85,
      duration: 3,
      statModifier: { defense: 0.85 },
    },
    {
      type: 'damage',
      target: AbilityTarget.AllEnemies,
      damageType: DamageType.Magical,
      value: 100,
    },
  ],
};

const lifeDrain: Ability = {
  id: 'malachar-life-drain',
  name: 'Life Drain',
  description: 'Drains life force from an enemy, healing the boss for half the damage dealt.',
  cooldown: 4,
  currentCooldown: 0,
  effects: [
    {
      type: 'lifedrain',
      target: AbilityTarget.SingleEnemy,
      damageType: DamageType.Magical,
      value: 280,
    },
  ],
};

const doomAura: Ability = {
  id: 'malachar-doom-aura',
  name: 'Doom Aura',
  description: 'Emanates an aura of doom that deals damage over time to all enemies.',
  cooldown: 6,
  currentCooldown: 0,
  effects: [
    {
      type: 'debuff',
      target: AbilityTarget.AllEnemies,
      value: 60,
      duration: 3,
      tickDamage: 60,
    },
  ],
};

// ---- Enrage-exclusive ability ---------------------------------------------

const apocalypse: Ability = {
  id: 'malachar-apocalypse',
  name: 'Apocalypse',
  description: 'Calls down utter destruction on all enemies and stuns a random hero.',
  cooldown: 3,
  currentCooldown: 0,
  effects: [
    {
      type: 'damage',
      target: AbilityTarget.AllEnemies,
      damageType: DamageType.Magical,
      value: 250,
    },
    {
      type: 'stun',
      target: AbilityTarget.SingleEnemy,
      value: 1,
      duration: 1,
    },
  ],
};

// ---- Helpers --------------------------------------------------------------

/** Returns a deep copy of an ability with its cooldown reduced by a given amount (min 0). */
function reduceCooldown(ability: Ability, reduction: number): Ability {
  return {
    ...ability,
    cooldown: Math.max(0, ability.cooldown - reduction),
  };
}

// ---- Factory --------------------------------------------------------------

export function createMalachar(): BossDefinition {
  const tyrantAbilities: Ability[] = [
    shadowStrike,
    darkPulse,
    voidCrush,
    darkEmpowerment,
    autoAttack,
  ];

  const unleashedAbilities: Ability[] = [
    ...tyrantAbilities,
    shadowPlague,
    lifeDrain,
    doomAura,
  ];

  const enragedAbilities: Ability[] = [
    ...unleashedAbilities.map((a) => reduceCooldown(a, 1)),
    reduceCooldown(apocalypse, 1),
  ];

  return {
    id: 'boss-malachar',
    name: 'Malachar',
    title: 'the Dread Sovereign',
    stats: {
      maxHP: 45000,
      currentHP: 45000,
      attack: 160,
      defense: 140,
      speed: 65,
      baseAttack: 160,
      baseDefense: 140,
      baseSpeed: 65,
    },
    phase: BossPhase.Tyrant,
    abilities: tyrantAbilities,
    phaseAbilities: {
      [BossPhase.Tyrant]: tyrantAbilities,
      [BossPhase.Unleashed]: unleashedAbilities,
      [BossPhase.Enraged]: enragedAbilities,
    },
    actionGauge: 0,
    isAlive: true,
    buffs: [],
    enrageTimer: 40,
    colorPrimary: '#6020a0',
    colorSecondary: '#a01020',
  };
}
