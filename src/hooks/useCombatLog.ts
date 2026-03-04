import { useMemo } from 'react';
import { CombatLogEntry } from '../game/types';

export function useCombatLog(entries: CombatLogEntry[]) {
  const recentEntries = useMemo(() => entries.slice(-50), [entries]);
  const damageEntries = useMemo(() => entries.filter(e => e.type === 'damage'), [entries]);
  const healEntries = useMemo(() => entries.filter(e => e.type === 'heal'), [entries]);
  const phaseEntries = useMemo(() => entries.filter(e => e.type === 'phase'), [entries]);

  return { recentEntries, damageEntries, healEntries, phaseEntries };
}
