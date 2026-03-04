import React from 'react';
import { Buff, BuffType } from '../../game/types';

interface StatusIconProps {
  buff: Buff;
}

export const StatusIcon: React.FC<StatusIconProps> = ({ buff }) => {
  const getIcon = (type: BuffType): string => {
    switch (type) {
      case BuffType.DOT: return '\u{1F525}';
      case BuffType.HOT: return '\u{1F49A}';
      case BuffType.StatBuff: return '\u2B06';
      case BuffType.StatDebuff: return '\u2B07';
      case BuffType.Shield: return '\u{1F6E1}';
      case BuffType.Taunt: return '\u2694';
      case BuffType.Stun: return '\u{1F4AB}';
      default: return '\u2022';
    }
  };

  const isDebuff = buff.type === BuffType.DOT || buff.type === BuffType.StatDebuff || buff.type === BuffType.Stun;

  return (
    <div
      className={`status-icon ${isDebuff ? 'status-icon--debuff' : 'status-icon--buff'}`}
      title={`${buff.name} (${buff.duration} turns)`}
    >
      <span className="status-icon-symbol">{getIcon(buff.type)}</span>
      <span className="status-icon-duration">{buff.duration}</span>
    </div>
  );
};
