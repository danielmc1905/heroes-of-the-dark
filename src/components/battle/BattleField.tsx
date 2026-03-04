import React, { useMemo } from 'react';
import { HeroDefinition, BossDefinition, HeroRole, FloatingNumber, CombatAction } from '../../game/types';
import { SpriteRenderer } from '../sprites/SpriteRenderer';
import { HealthBar, ActionGauge, StatusIcon, DamageNumber } from '../ui';

interface BattleFieldProps {
  heroes: HeroDefinition[];
  boss: BossDefinition;
  currentActorId: string | null;
  currentAction: CombatAction | null;
  floatingNumbers: FloatingNumber[];
  onRemoveFloating: (id: string) => void;
}

const HERO_POSITIONS: Record<HeroRole, { left: number; top: number }> = {
  [HeroRole.Tank]:      { left: 28, top: 28 },
  [HeroRole.MeleeDPS]:  { left: 26, top: 58 },
  [HeroRole.Healer]:    { left: 10, top: 20 },
  [HeroRole.RangedDPS]: { left: 8,  top: 48 },
  [HeroRole.Assassin]:  { left: 12, top: 74 },
};

const BOSS_POS = { left: 62, top: 25 };

function groupByTarget(nums: FloatingNumber[]): Record<string, FloatingNumber[]> {
  const map: Record<string, FloatingNumber[]> = {};
  for (const fn of nums) {
    (map[fn.targetId] ??= []).push(fn);
  }
  return map;
}

/** Map action to attacker CSS class */
function getAttackerClass(action: CombatAction): string {
  switch (action.type) {
    case 'tank-bash':       return 'bf-anim-tank-bash';
    case 'berserker-spin':  return 'bf-anim-berserker-spin';
    case 'assassin-blink':  return 'bf-anim-assassin-blink';
    case 'ranged-cast':     return 'bf-anim-ranged-cast';
    case 'heal-cast':       return 'bf-anim-heal-cast';
    case 'buff':            return 'bf-anim-buff';
    case 'boss-slam':       return 'bf-anim-boss-slam';
    case 'boss-magic':      return 'bf-anim-boss-magic';
  }
}

/** Map action to target CSS class */
function getTargetClass(action: CombatAction): string {
  switch (action.type) {
    case 'tank-bash':
    case 'berserker-spin':
    case 'assassin-blink':
      return 'bf-anim-hit-melee';
    case 'ranged-cast':
      return 'bf-anim-hit-magic';
    case 'boss-slam':
      return 'bf-anim-hit-heavy';
    case 'boss-magic':
      return 'bf-anim-hit-dark';
    case 'heal-cast':
      return 'bf-anim-healed';
    default:
      return '';
  }
}

function getEntityAnim(entityId: string, action: CombatAction | null): string {
  if (!action) return '';
  if (action.sourceId === entityId) return getAttackerClass(action);
  if (action.targetIds.includes(entityId)) return getTargetClass(action);
  return '';
}

/** Check if action fires a projectile */
function isProjectileAction(type: CombatAction['type']): boolean {
  return type === 'ranged-cast' || type === 'boss-magic';
}

/** Get hero position by id */
function getHeroPos(heroes: HeroDefinition[], id: string): { left: number; top: number } {
  const hero = heroes.find(h => h.id === id);
  if (hero) return HERO_POSITIONS[hero.role] || { left: 15, top: 50 };
  return BOSS_POS;
}

export const BattleField: React.FC<BattleFieldProps> = ({
  heroes,
  boss,
  currentActorId,
  currentAction,
  floatingNumbers,
  onRemoveFloating,
}) => {
  const floatsByTarget = useMemo(() => groupByTarget(floatingNumbers), [floatingNumbers]);

  // Calculate projectile trajectory for ranged/magic actions
  const projectile = useMemo(() => {
    if (!currentAction || !isProjectileAction(currentAction.type)) return null;
    const sourcePos = currentAction.sourceId === boss.id
      ? BOSS_POS
      : getHeroPos(heroes, currentAction.sourceId);
    const targetId = currentAction.targetIds[0];
    const targetPos = targetId === boss.id
      ? BOSS_POS
      : getHeroPos(heroes, targetId);
    if (!targetPos) return null;
    return { sourcePos, targetPos, type: currentAction.type, id: currentAction.id };
  }, [currentAction, heroes, boss.id]);

  return (
    <div className="battlefield">
      <div className="bf-ground" />

      {/* Heroes */}
      {heroes.map((hero) => {
        const pos = HERO_POSITIONS[hero.role] || { left: 15, top: 50 };
        const isActive = currentActorId === hero.id;
        const heroFloats = floatsByTarget[hero.id] || [];
        const animClass = getEntityAnim(hero.id, currentAction);
        const animKey = animClass && currentAction ? `${hero.id}-${currentAction.id}` : hero.id;
        const isAttacking = currentAction?.sourceId === hero.id;

        return (
          <div
            key={animKey}
            className={`bf-character bf-hero ${!hero.isAlive ? 'bf-character--dead' : ''} ${isActive ? 'bf-character--active' : ''} ${animClass}`}
            style={{ left: `${pos.left}%`, top: `${pos.top}%` }}
          >
            {/* Ability name flash above attacker */}
            {isAttacking && currentAction && (
              <div key={`aname-${currentAction.id}`} className="bf-ability-name" style={{ color: hero.colorSecondary }}>
                {currentAction.abilityName}
              </div>
            )}

            {/* Floating damage/heal numbers */}
            {heroFloats.length > 0 && (
              <div className="bf-char-floats">
                {heroFloats.map((fn, i) => (
                  <DamageNumber key={fn.id} floatingNumber={fn} onComplete={onRemoveFloating} offsetIndex={i} />
                ))}
              </div>
            )}

            <div className="bf-char-info">
              <span className="bf-char-name" style={{ color: hero.colorSecondary }}>{hero.name}</span>
              <div className="bf-char-hp">
                <HealthBar current={hero.stats.currentHP} max={hero.stats.maxHP} height={8} showText={false} />
              </div>
              <div className="bf-char-gauge">
                <ActionGauge value={hero.actionGauge} color={hero.colorSecondary} />
              </div>
              {hero.buffs.length > 0 && (
                <div className="bf-char-buffs">
                  {hero.buffs.map((buff, i) => (
                    <StatusIcon key={`${buff.id}-${i}`} buff={buff} />
                  ))}
                </div>
              )}
            </div>

            <div className="bf-sprite-wrap">
              <SpriteRenderer entityId={hero.id} size={64} isActive={isActive} isDead={!hero.isAlive} />
              {isActive && (
                <div className="bf-active-ring" style={{ borderColor: hero.colorSecondary, boxShadow: `0 0 10px ${hero.colorSecondary}60` }} />
              )}
            </div>

            {/* Per-role VFX on attacker */}
            {animClass === 'bf-anim-tank-bash' && (
              <div key={`vfx-${currentAction?.id}`} className="bf-vfx bf-vfx-shield-bash" />
            )}
            {animClass === 'bf-anim-berserker-spin' && (
              <div key={`vfx-${currentAction?.id}`} className="bf-vfx bf-vfx-spin-slash" />
            )}
            {animClass === 'bf-anim-assassin-blink' && (
              <div key={`vfx-${currentAction?.id}`} className="bf-vfx bf-vfx-shadow-trail" />
            )}
            {animClass === 'bf-anim-ranged-cast' && (
              <div key={`vfx-${currentAction?.id}`} className="bf-vfx bf-vfx-cast-charge" style={{ '--cast-color': hero.colorSecondary } as React.CSSProperties} />
            )}
            {animClass === 'bf-anim-heal-cast' && (
              <>
                <div key={`vfx-h1-${currentAction?.id}`} className="bf-vfx bf-vfx-heal-aura" />
                <div key={`vfx-h2-${currentAction?.id}`} className="bf-vfx bf-vfx-heal-ring" />
              </>
            )}

            {/* Target hit VFX */}
            {animClass === 'bf-anim-hit-melee' && (
              <div key={`vfx-${currentAction?.id}`} className="bf-vfx bf-vfx-slash-impact" />
            )}
            {animClass === 'bf-anim-hit-magic' && (
              <div key={`vfx-${currentAction?.id}`} className="bf-vfx bf-vfx-magic-impact" />
            )}
            {animClass === 'bf-anim-hit-heavy' && (
              <div key={`vfx-${currentAction?.id}`} className="bf-vfx bf-vfx-heavy-impact" />
            )}
            {animClass === 'bf-anim-hit-dark' && (
              <>
                <div key={`vfx-d1-${currentAction?.id}`} className="bf-vfx bf-vfx-dark-impact" />
                <div key={`vfx-d2-${currentAction?.id}`} className="bf-vfx bf-vfx-dark-ring" />
              </>
            )}

            {/* Healed VFX */}
            {animClass === 'bf-anim-healed' && (
              <>
                <div key={`vfx-hr1-${currentAction?.id}`} className="bf-vfx bf-vfx-heal-recv-aura" />
                <div key={`vfx-hr2-${currentAction?.id}`} className="bf-vfx bf-vfx-heal-recv-ring" />
                <div key={`vfx-hr3-${currentAction?.id}`} className="bf-vfx bf-vfx-heal-particles" />
              </>
            )}

            {!hero.isAlive && <div className="bf-fallen-label">FALLEN</div>}
          </div>
        );
      })}

      {/* Boss */}
      {(() => {
        const bossAnim = getEntityAnim(boss.id, currentAction);
        const bossFloats = floatsByTarget[boss.id] || [];
        const bossKey = bossAnim && currentAction ? `boss-${currentAction.id}` : 'boss';
        const bossAttacking = currentAction?.sourceId === boss.id;
        return (
          <div
            key={bossKey}
            className={`bf-character bf-boss ${currentActorId === boss.id ? 'bf-character--active' : ''} ${bossAnim}`}
            style={{ left: `${BOSS_POS.left}%`, top: `${BOSS_POS.top}%` }}
          >
            {bossAttacking && currentAction && (
              <div key={`aname-${currentAction.id}`} className="bf-ability-name bf-ability-name--boss">
                {currentAction.abilityName}
              </div>
            )}

            {bossFloats.length > 0 && (
              <div className="bf-char-floats">
                {bossFloats.map((fn, i) => (
                  <DamageNumber key={fn.id} floatingNumber={fn} onComplete={onRemoveFloating} offsetIndex={i} />
                ))}
              </div>
            )}

            <div className="bf-char-info bf-boss-info">
              <span className="bf-char-name bf-boss-name">{boss.name}</span>
              <div className="bf-boss-phase" style={{ color: boss.phase === 'Enraged' ? '#ff2040' : boss.phase === 'Unleashed' ? '#d03060' : '#8040c0' }}>
                {boss.phase}
              </div>
              <div className="bf-char-hp bf-boss-hp">
                <HealthBar current={boss.stats.currentHP} max={boss.stats.maxHP} height={10} />
              </div>
              {boss.buffs.length > 0 && (
                <div className="bf-char-buffs">
                  {boss.buffs.map((buff, i) => (
                    <StatusIcon key={`${buff.id}-${i}`} buff={buff} />
                  ))}
                </div>
              )}
            </div>

            <div className="bf-sprite-wrap">
              <SpriteRenderer entityId={boss.id} size={110} isActive={currentActorId === boss.id} facing="left" />
              {currentActorId === boss.id && (
                <div className="bf-active-ring bf-active-ring--boss" style={{ borderColor: '#ff2040', boxShadow: '0 0 15px rgba(255,32,64,0.4)' }} />
              )}
            </div>

            {/* Boss attack VFX */}
            {bossAnim === 'bf-anim-boss-slam' && (
              <div key={`vfx-${currentAction?.id}`} className="bf-vfx bf-vfx-boss-slam-wave" />
            )}
            {bossAnim === 'bf-anim-boss-magic' && (
              <>
                <div key={`vfx-bm1-${currentAction?.id}`} className="bf-vfx bf-vfx-boss-dark-burst" />
                <div key={`vfx-bm2-${currentAction?.id}`} className="bf-vfx bf-vfx-boss-dark-ring" />
              </>
            )}
            {/* Boss taking hit */}
            {bossAnim === 'bf-anim-hit-melee' && (
              <div key={`vfx-${currentAction?.id}`} className="bf-vfx bf-vfx-slash-impact bf-vfx-slash-impact--large" />
            )}
            {bossAnim === 'bf-anim-hit-magic' && (
              <div key={`vfx-${currentAction?.id}`} className="bf-vfx bf-vfx-magic-impact bf-vfx-magic-impact--large" />
            )}
          </div>
        );
      })()}

      {/* Projectile layer - flies from source to target across the battlefield */}
      {projectile && (
        <div
          key={`proj-${projectile.id}`}
          className={`bf-projectile ${projectile.type === 'boss-magic' ? 'bf-projectile--dark' : 'bf-projectile--magic'}`}
          style={{
            '--proj-x1': `${projectile.sourcePos.left}%`,
            '--proj-y1': `${projectile.sourcePos.top}%`,
            '--proj-x2': `${projectile.targetPos.left}%`,
            '--proj-y2': `${projectile.targetPos.top}%`,
          } as React.CSSProperties}
        />
      )}
    </div>
  );
};
