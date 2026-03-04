import { Buff, BuffType, HeroDefinition, BossDefinition } from '../types';

export class BuffSystem {
  // Apply a new buff to an entity
  static applyBuff(entity: HeroDefinition | BossDefinition, buff: Buff): void {
    // Check if same buff already exists from same source - refresh duration
    const existingIndex = entity.buffs.findIndex(b => b.id === buff.id);
    if (existingIndex >= 0) {
      entity.buffs[existingIndex].duration = buff.duration;
      return;
    }
    entity.buffs.push({ ...buff });
  }

  // Process buff ticks (DOTs deal damage, HOTs heal)
  // Returns array of { type: 'damage' | 'heal', value: number, buffName: string }
  static processTick(entity: HeroDefinition | BossDefinition): Array<{ type: 'damage' | 'heal'; value: number; buffName: string }> {
    const results: Array<{ type: 'damage' | 'heal'; value: number; buffName: string }> = [];

    for (const buff of entity.buffs) {
      if (buff.type === BuffType.DOT) {
        const damage = buff.value;
        entity.stats.currentHP = Math.max(0, entity.stats.currentHP - damage);
        results.push({ type: 'damage', value: damage, buffName: buff.name });
      } else if (buff.type === BuffType.HOT) {
        const heal = buff.value;
        entity.stats.currentHP = Math.min(entity.stats.maxHP, entity.stats.currentHP + heal);
        results.push({ type: 'heal', value: heal, buffName: buff.name });
      }
    }

    return results;
  }

  // Decrement all buff durations by 1, remove expired buffs
  static tickDurations(entity: HeroDefinition | BossDefinition): string[] {
    const expired: string[] = [];
    entity.buffs = entity.buffs.filter(buff => {
      buff.duration--;
      if (buff.duration <= 0) {
        expired.push(buff.name);
        return false;
      }
      return true;
    });
    return expired;
  }

  // Recalculate entity stats based on active buffs
  static recalculateStats(entity: HeroDefinition | BossDefinition): void {
    let atkMod = 1;
    let defMod = 1;
    let spdMod = 1;

    for (const buff of entity.buffs) {
      if (buff.statModifier) {
        if (buff.statModifier.attack) atkMod *= buff.statModifier.attack;
        if (buff.statModifier.defense) defMod *= buff.statModifier.defense;
        if (buff.statModifier.speed) spdMod *= buff.statModifier.speed;
      }
    }

    entity.stats.attack = Math.round(entity.stats.baseAttack * atkMod);
    entity.stats.defense = Math.round(entity.stats.baseDefense * defMod);
    entity.stats.speed = Math.round(entity.stats.baseSpeed * spdMod);
  }

  // Check if entity is stunned
  static isStunned(entity: HeroDefinition | BossDefinition): boolean {
    return entity.buffs.some(b => b.type === BuffType.Stun);
  }

  // Check if entity has taunt active
  static hasTaunt(entity: HeroDefinition | BossDefinition): boolean {
    return entity.buffs.some(b => b.type === BuffType.Taunt);
  }

  // Get total shield value
  static getShieldValue(entity: HeroDefinition | BossDefinition): number {
    return entity.buffs
      .filter(b => b.type === BuffType.Shield)
      .reduce((sum, b) => sum + b.value, 0);
  }

  // Absorb damage with shields, returns remaining damage after shields
  static absorbDamage(entity: HeroDefinition | BossDefinition, damage: number): number {
    let remaining = damage;
    entity.buffs = entity.buffs.filter(buff => {
      if (buff.type !== BuffType.Shield || remaining <= 0) return true;
      if (buff.value <= remaining) {
        remaining -= buff.value;
        return false; // shield broken
      } else {
        buff.value -= remaining;
        remaining = 0;
        return true;
      }
    });
    return remaining;
  }

  // Remove all debuffs from entity (for cleanse effects)
  static cleanse(entity: HeroDefinition | BossDefinition): string[] {
    const removed: string[] = [];
    entity.buffs = entity.buffs.filter(buff => {
      if (buff.type === BuffType.DOT || buff.type === BuffType.StatDebuff || buff.type === BuffType.Stun) {
        removed.push(buff.name);
        return false;
      }
      return true;
    });
    return removed;
  }
}
