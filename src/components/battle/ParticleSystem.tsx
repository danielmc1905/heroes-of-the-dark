import React, { useMemo } from 'react';
import { BossPhase } from '../../game/types';

interface ParticleSystemProps {
  phase: BossPhase;
}

interface Particle {
  id: number;
  type: 'ember' | 'mist' | 'energy';
  left: string;
  bottom: string;
  delay: string;
  duration: string;
  size: number;
  opacity: number;
}

const EMBER_COUNT = 12;
const MIST_COUNT = 6;
const ENERGY_COUNT: Record<BossPhase, number> = {
  [BossPhase.Tyrant]: 4,
  [BossPhase.Unleashed]: 7,
  [BossPhase.Enraged]: 10,
};

const ENERGY_COLORS: Record<BossPhase, string> = {
  [BossPhase.Tyrant]: 'var(--violet)',
  [BossPhase.Unleashed]: 'var(--crimson)',
  [BossPhase.Enraged]: '#ff2040',
};

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
}

function generateParticles(phase: BossPhase): Particle[] {
  const particles: Particle[] = [];
  let id = 0;

  // Embers – float upward across entire scene
  for (let i = 0; i < EMBER_COUNT; i++) {
    particles.push({
      id: id++,
      type: 'ember',
      left: `${seededRandom(i * 7 + 1) * 90 + 5}%`,
      bottom: `${seededRandom(i * 3 + 2) * 15}%`,
      delay: `${seededRandom(i * 5 + 3) * 6}s`,
      duration: `${4 + seededRandom(i * 11 + 4) * 5}s`,
      size: 2 + seededRandom(i * 13 + 5) * 3,
      opacity: 0.4 + seededRandom(i * 17 + 6) * 0.5,
    });
  }

  // Mist – large blurs drifting at floor level
  for (let i = 0; i < MIST_COUNT; i++) {
    particles.push({
      id: id++,
      type: 'mist',
      left: `${seededRandom(i * 19 + 10) * 100 - 10}%`,
      bottom: `${seededRandom(i * 23 + 11) * 10}%`,
      delay: `${seededRandom(i * 29 + 12) * 10}s`,
      duration: `${10 + seededRandom(i * 31 + 13) * 12}s`,
      size: 60 + seededRandom(i * 37 + 14) * 80,
      opacity: 0.04 + seededRandom(i * 41 + 15) * 0.06,
    });
  }

  // Dark energy wisps – concentrated around boss area (right side)
  const energyCount = ENERGY_COUNT[phase];
  for (let i = 0; i < energyCount; i++) {
    particles.push({
      id: id++,
      type: 'energy',
      left: `${55 + seededRandom(i * 43 + 20) * 35}%`,
      bottom: `${20 + seededRandom(i * 47 + 21) * 50}%`,
      delay: `${seededRandom(i * 53 + 22) * 5}s`,
      duration: `${3 + seededRandom(i * 59 + 23) * 4}s`,
      size: 4 + seededRandom(i * 61 + 24) * 8,
      opacity: 0.3 + seededRandom(i * 67 + 25) * 0.5,
    });
  }

  return particles;
}

export const ParticleSystem: React.FC<ParticleSystemProps> = ({ phase }) => {
  const particles = useMemo(() => generateParticles(phase), [phase]);
  const energyColor = ENERGY_COLORS[phase];

  return (
    <div className="particle-system">
      {particles.map((p) => {
        if (p.type === 'ember') {
          return (
            <span
              key={p.id}
              className="particle-ember"
              style={{
                left: p.left,
                bottom: p.bottom,
                animationDelay: p.delay,
                animationDuration: p.duration,
                width: p.size,
                height: p.size,
                opacity: p.opacity,
              }}
            />
          );
        }
        if (p.type === 'mist') {
          return (
            <span
              key={p.id}
              className="particle-mist"
              style={{
                left: p.left,
                bottom: p.bottom,
                animationDelay: p.delay,
                animationDuration: p.duration,
                width: p.size,
                height: p.size * 0.5,
                opacity: p.opacity,
              }}
            />
          );
        }
        // energy
        return (
          <span
            key={p.id}
            className="particle-energy"
            style={{
              left: p.left,
              bottom: p.bottom,
              animationDelay: p.delay,
              animationDuration: p.duration,
              width: p.size,
              height: p.size,
              opacity: p.opacity,
              background: `radial-gradient(circle, ${energyColor}, transparent)`,
              boxShadow: `0 0 ${p.size}px ${energyColor}60`,
            }}
          />
        );
      })}
    </div>
  );
};
