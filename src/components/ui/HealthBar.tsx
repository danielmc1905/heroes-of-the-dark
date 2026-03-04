import React from 'react';

interface HealthBarProps {
  current: number;
  max: number;
  colorClass?: string;
  showText?: boolean;
  height?: number;
}

export const HealthBar: React.FC<HealthBarProps> = ({ current, max, colorClass, showText = true, height = 12 }) => {
  const percent = Math.max(0, Math.min(100, (current / max) * 100));
  const level = percent > 50 ? 'high' : percent > 20 ? 'mid' : 'low';

  return (
    <div className="health-bar" style={{ height }}>
      <div
        className={`health-bar-fill health-bar-fill--${level} ${colorClass || ''}`}
        style={{ width: `${percent}%` }}
      />
      {showText && (
        <span
          className="health-bar-text"
          style={{ position: 'absolute', left: 0, right: 0, textAlign: 'center', lineHeight: `${height}px` }}
        >
          {current} / {max}
        </span>
      )}
    </div>
  );
};
