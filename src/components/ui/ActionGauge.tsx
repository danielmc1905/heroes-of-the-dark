import React from 'react';

interface ActionGaugeProps {
  value: number;
  color?: string;
}

export const ActionGauge: React.FC<ActionGaugeProps> = ({ value, color = '#f0a030' }) => {
  return (
    <div className="action-gauge">
      <div
        className="action-gauge-fill"
        style={{ width: `${Math.min(100, value)}%`, backgroundColor: color }}
      />
    </div>
  );
};
