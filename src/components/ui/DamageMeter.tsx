import React, { useMemo, useState } from 'react';
import { CombatLogEntry, HeroDefinition, BossDefinition } from '../../game/types';

interface DamageMeterProps {
  entries: CombatLogEntry[];
  heroes: HeroDefinition[];
  boss: BossDefinition;
  elapsed: number; // seconds since battle start
}

type MeterTab = 'damage' | 'healing';

interface MeterRow {
  id: string;
  name: string;
  color: string;
  value: number;
  perSecond: number;
  percent: number;
  isBoss: boolean;
}

export const DamageMeter: React.FC<DamageMeterProps> = ({ entries, heroes, boss, elapsed }) => {
  const [tab, setTab] = useState<MeterTab>('damage');

  const rows = useMemo(() => {
    const acc: Record<string, { damage: number; healing: number }> = {};

    for (const entry of entries) {
      if (!acc[entry.sourceId]) acc[entry.sourceId] = { damage: 0, healing: 0 };
      if (entry.type === 'damage' && entry.value) {
        acc[entry.sourceId].damage += entry.value;
      } else if (entry.type === 'heal' && entry.value) {
        acc[entry.sourceId].healing += entry.value;
      }
    }

    const sec = Math.max(1, elapsed);

    // Build entity list
    const entities: { id: string; name: string; color: string; isBoss: boolean }[] = [
      ...heroes.map(h => ({ id: h.id, name: h.name, color: h.colorSecondary, isBoss: false })),
      { id: boss.id, name: boss.name, color: '#ff4060', isBoss: true },
    ];

    const getValue = (id: string) => tab === 'damage' ? (acc[id]?.damage || 0) : (acc[id]?.healing || 0);
    const total = entities.reduce((sum, e) => sum + getValue(e.id), 0);

    const result: MeterRow[] = entities.map(e => {
      const val = getValue(e.id);
      return {
        id: e.id,
        name: e.name,
        color: e.color,
        value: val,
        perSecond: Math.round(val / sec),
        percent: total > 0 ? (val / total) * 100 : 0,
        isBoss: e.isBoss,
      };
    });

    result.sort((a, b) => b.value - a.value);
    return result;
  }, [entries, heroes, boss, elapsed, tab]);

  const maxVal = Math.max(1, ...rows.map(r => r.value));

  return (
    <div className="damage-meter">
      <div className="dm-header">
        <span className="dm-title">Recount</span>
        <div className="dm-tabs">
          <button
            className={`dm-tab ${tab === 'damage' ? 'dm-tab--active' : ''}`}
            onClick={() => setTab('damage')}
          >Damage</button>
          <button
            className={`dm-tab ${tab === 'healing' ? 'dm-tab--active' : ''}`}
            onClick={() => setTab('healing')}
          >Healing</button>
        </div>
      </div>
      <div className="dm-body">
        {rows.filter(r => r.value > 0).map((row, i) => (
          <div key={row.id} className={`dm-row ${row.isBoss ? 'dm-row--boss' : ''}`}>
            <span className="dm-rank">{i + 1}.</span>
            <div className="dm-bar-wrap">
              <div
                className="dm-bar"
                style={{
                  width: `${(row.value / maxVal) * 100}%`,
                  backgroundColor: row.color,
                }}
              />
              <div className="dm-bar-content">
                <span className="dm-name">{row.name}</span>
                <span className="dm-stats">
                  <span className="dm-value">{formatNum(row.value)}</span>
                  <span className="dm-ps">({formatNum(row.perSecond)}/s)</span>
                  <span className="dm-pct">{row.percent.toFixed(1)}%</span>
                </span>
              </div>
            </div>
          </div>
        ))}
        {rows.every(r => r.value === 0) && (
          <div className="dm-empty">No data yet</div>
        )}
      </div>
    </div>
  );
};

function formatNum(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}
