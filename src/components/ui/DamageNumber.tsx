import React, { useEffect } from 'react';
import { FloatingNumber } from '../../game/types';

interface DamageNumberProps {
  floatingNumber: FloatingNumber;
  onComplete: (id: string) => void;
  /** Stagger index to offset multiple numbers on the same target */
  offsetIndex?: number;
}

export const DamageNumber: React.FC<DamageNumberProps> = ({ floatingNumber, onComplete, offsetIndex = 0 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete(floatingNumber.id);
    }, 1000);
    return () => clearTimeout(timer);
  }, [floatingNumber.id, onComplete]);

  const typeClass = floatingNumber.type === 'crit' ? 'crit' :
                    floatingNumber.type === 'heal' ? 'heal' :
                    floatingNumber.type === 'miss' ? 'miss' :
                    floatingNumber.type === 'status' ? 'buff' : '';
  const prefix = floatingNumber.type === 'heal' ? '+' : floatingNumber.type === 'miss' ? '' : '-';
  const text = floatingNumber.type === 'miss' ? 'MISS' : `${prefix}${floatingNumber.value}`;

  // Horizontal spread so simultaneous numbers don't overlap
  const xOffset = (offsetIndex - 0.5) * 24;

  return (
    <div
      className={`floating-number ${typeClass}`}
      style={{ transform: `translateX(${xOffset}px)` }}
    >
      {text}
    </div>
  );
};
