import React from 'react';

interface StatCardProps {
  label: string;
  value: string;
  change?: string;
  changeType?: 'up' | 'down';
  icon: React.ReactNode;
  colorClass: string;
}

export function StatCard({ label, value, change, changeType = 'up', icon, colorClass }: StatCardProps) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${colorClass}`}>
        {icon}
      </div>
      <div className="stat-info">
        <div className="label">{label}</div>
        <div className="value">{value}</div>
        {change && (
          <div className={`change ${changeType}`}>
            {changeType === 'up' ? '↑' : '↓'} {change}
          </div>
        )}
      </div>
    </div>
  );
}
