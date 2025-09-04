'use client';

import { LucideIcon } from 'lucide-react';

interface MetricStatProps {
  variant: 'views' | 'likes' | 'shares';
  value: number;
  icon: LucideIcon;
  change?: number;
  label: string;
}

export function MetricStat({ variant, value, icon: Icon, change, label }: MetricStatProps) {
  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  const colorConfig = {
    views: 'text-blue-400',
    likes: 'text-red-400',
    shares: 'text-green-400',
  };

  const color = colorConfig[variant];

  return (
    <div className="metric-card">
      <div className="flex items-center justify-center gap-2 mb-2">
        <Icon className={`w-5 h-5 ${color}`} />
        <span className="text-sm text-textSecondary">{label}</span>
      </div>
      
      <div className="text-2xl font-bold text-textPrimary mb-1">
        {formatNumber(value)}
      </div>
      
      {change !== undefined && (
        <div className={`text-xs flex items-center justify-center gap-1 ${
          change >= 0 ? 'text-green-400' : 'text-red-400'
        }`}>
          <span>{change >= 0 ? '↗' : '↘'}</span>
          <span>{Math.abs(change)}%</span>
        </div>
      )}
    </div>
  );
}
