// ============================================================================
// Heroes of the Dark - Game Type Definitions
// ============================================================================

// -------------------------------- Enums ------------------------------------

export enum EntityType {
  Hero = 'Hero',
  Boss = 'Boss',
}

export enum DamageType {
  Physical = 'Physical',
  Magical = 'Magical',
  True = 'True',
}

export enum AbilityTarget {
  Self = 'Self',
  SingleEnemy = 'SingleEnemy',
  SingleAlly = 'SingleAlly',
  AllEnemies = 'AllEnemies',
  AllAllies = 'AllAllies',
  LowestHPAlly = 'LowestHPAlly',
}

export enum BuffType {
  DOT = 'DOT',
  HOT = 'HOT',
  StatBuff = 'StatBuff',
  StatDebuff = 'StatDebuff',
  Shield = 'Shield',
  Taunt = 'Taunt',
  Stun = 'Stun',
}

export enum HeroRole {
  Tank = 'Tank',
  Healer = 'Healer',
  MeleeDPS = 'MeleeDPS',
  RangedDPS = 'RangedDPS',
  Assassin = 'Assassin',
}

export enum BossPhase {
  Tyrant = 'Tyrant',
  Unleashed = 'Unleashed',
  Enraged = 'Enraged',
}

export enum GameStatus {
  NotStarted = 'NotStarted',
  Running = 'Running',
  Paused = 'Paused',
  Victory = 'Victory',
  Defeat = 'Defeat',
}

// ------------------------------ Interfaces ---------------------------------

/** Describes a single effect produced by an ability. */
export interface AbilityEffect {
  type: 'damage' | 'heal' | 'buff' | 'debuff' | 'shield' | 'taunt' | 'stun' | 'lifedrain';
  target: AbilityTarget;
  /** The damage type used when the effect deals or mitigates damage. */
  damageType?: DamageType;
  /** Base damage/heal amount, buff percentage, or shield amount. */
  value: number;
  /** Duration in turns for buffs, debuffs, DOTs, etc. */
  duration?: number;
  /** Per-tick damage (DOT) or healing (HOT). */
  tickDamage?: number;
  /** Stat multipliers applied while the effect is active (e.g. 0.8 = -20%). */
  statModifier?: {
    attack?: number;
    defense?: number;
    speed?: number;
  };
  /** Probability of the effect applying, from 0 to 1. Defaults to 1. */
  chance?: number;
}

/** An ability that can be used by a hero or boss during combat. */
export interface Ability {
  id: string;
  name: string;
  description: string;
  /** Number of turns before the ability can be used again. */
  cooldown: number;
  /** Remaining cooldown turns. 0 means the ability is ready. */
  currentCooldown: number;
  effects: AbilityEffect[];
  /** When true this ability is the entity's basic auto-attack. */
  autoAttack?: boolean;
}

/** An active buff or debuff on an entity. */
export interface Buff {
  id: string;
  name: string;
  type: BuffType;
  /** Remaining turns before the buff expires. */
  duration: number;
  /** Context-dependent value: damage for DOT, heal for HOT, shield HP, etc. */
  value: number;
  /** Stat multipliers while the buff is active. */
  statModifier?: {
    attack?: number;
    defense?: number;
    speed?: number;
  };
  /** The id of the entity that applied this buff. */
  sourceId: string;
}

/** Core combat statistics shared by heroes and bosses. */
export interface EntityStats {
  maxHP: number;
  currentHP: number;
  attack: number;
  defense: number;
  speed: number;
  /** Unmodified base values used when recalculating after buff changes. */
  baseAttack: number;
  baseDefense: number;
  baseSpeed: number;
}

/** Full definition of a playable hero. */
export interface HeroDefinition {
  id: string;
  name: string;
  title: string;
  role: HeroRole;
  stats: EntityStats;
  abilities: Ability[];
  colorPrimary: string;
  colorSecondary: string;
  /** Current threat value used by boss target selection. Starts at 0. */
  threat: number;
  /** Active-time battle gauge, 0-100. The hero acts when this reaches 100. */
  actionGauge: number;
  isAlive: boolean;
  buffs: Buff[];
}

/** Full definition of a boss encounter. */
export interface BossDefinition {
  id: string;
  name: string;
  title: string;
  stats: EntityStats;
  phase: BossPhase;
  abilities: Ability[];
  /** The set of abilities available during each boss phase. */
  phaseAbilities: Record<BossPhase, Ability[]>;
  /** Active-time battle gauge, 0-100. */
  actionGauge: number;
  isAlive: boolean;
  buffs: Buff[];
  /** Turns remaining until the boss automatically enters the Enraged phase. */
  enrageTimer: number;
  colorPrimary: string;
  colorSecondary: string;
}

/** A single entry in the combat log. */
export interface CombatLogEntry {
  id: string;
  turn: number;
  timestamp: number;
  sourceId: string;
  sourceName: string;
  targetId?: string;
  targetName?: string;
  abilityName: string;
  type: 'damage' | 'heal' | 'buff' | 'debuff' | 'phase' | 'death' | 'system';
  value?: number;
  isCrit?: boolean;
  message: string;
}

/** A transient floating number displayed over a combatant during battle. */
export interface FloatingNumber {
  id: string;
  targetId: string;
  value: number;
  type: 'damage' | 'heal' | 'crit' | 'miss' | 'status';
  timestamp: number;
}

/** Describes the current combat action for animation purposes. */
export interface CombatAction {
  id: number;
  sourceId: string;
  sourceRole?: HeroRole;
  targetIds: string[];
  type: 'tank-bash' | 'berserker-spin' | 'assassin-blink' | 'ranged-cast' | 'heal-cast' | 'buff' | 'boss-slam' | 'boss-magic';
  abilityName: string;
}

/** Top-level game state that drives the entire battle scene. */
export interface GameState {
  heroes: HeroDefinition[];
  boss: BossDefinition;
  turn: number;
  status: GameStatus;
  combatLog: CombatLogEntry[];
  floatingNumbers: FloatingNumber[];
  /** The id of the entity whose turn it currently is, or null between turns. */
  currentActorId: string | null;
  /** Milliseconds per game tick. Default is 500. */
  tickSpeed: number;
  /** True while a boss phase transition animation is playing. */
  phaseTransitioning: boolean;
  /** Current combat action being animated, or null between actions. */
  currentAction: CombatAction | null;
  /** Ordered list of entity IDs for the current round. */
  turnOrder: string[];
  /** Current index into turnOrder. */
  turnIndex: number;
}
