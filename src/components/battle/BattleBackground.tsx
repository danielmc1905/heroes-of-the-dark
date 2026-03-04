import React from 'react';
import { BossPhase } from '../../game/types';

interface BattleBackgroundProps {
  phase: BossPhase;
}

const PHASE_COLORS: Record<BossPhase, { ambient: string; glow: string; floor: string }> = {
  [BossPhase.Tyrant]:    { ambient: 'rgba(96, 32, 160, 0.12)', glow: 'rgba(96, 32, 160, 0.25)', floor: 'rgba(80, 40, 120, 0.08)' },
  [BossPhase.Unleashed]: { ambient: 'rgba(160, 32, 48, 0.15)',  glow: 'rgba(200, 30, 60, 0.30)', floor: 'rgba(120, 30, 40, 0.10)' },
  [BossPhase.Enraged]:   { ambient: 'rgba(200, 16, 32, 0.20)',  glow: 'rgba(255, 40, 40, 0.40)', floor: 'rgba(160, 20, 30, 0.14)' },
};

export const BattleBackground: React.FC<BattleBackgroundProps> = ({ phase }) => {
  const colors = PHASE_COLORS[phase];

  return (
    <div className="battle-background">
      {/* Dark vaulted ceiling / archway */}
      <div className="bb-ceiling" />

      {/* Ambient glow behind boss area */}
      <div
        className="bb-boss-glow"
        style={{ background: `radial-gradient(ellipse at 75% 45%, ${colors.glow}, transparent 65%)` }}
      />

      {/* Stone floor with perspective */}
      <div className="bb-floor" style={{ background: buildFloorGradient(colors.floor) }} />

      {/* Floor grid lines */}
      <div className="bb-floor-grid" />

      {/* Left pillar */}
      <div className="bb-pillar bb-pillar--left">
        <div className="bb-pillar-body" />
        <div className="bb-torch">
          <div className="bb-flame" />
          <div className="bb-flame bb-flame--inner" />
        </div>
      </div>

      {/* Right pillar */}
      <div className="bb-pillar bb-pillar--right">
        <div className="bb-pillar-body" />
        <div className="bb-torch">
          <div className="bb-flame" />
          <div className="bb-flame bb-flame--inner" />
        </div>
      </div>

      {/* Ambient fog at floor level */}
      <div className="bb-fog" style={{ background: `linear-gradient(0deg, ${colors.ambient}, transparent 40%)` }} />
    </div>
  );
};

function buildFloorGradient(floorColor: string): string {
  return `linear-gradient(0deg, ${floorColor} 0%, rgba(10,10,15,0.95) 60%, rgba(10,10,15,1) 100%)`;
}
