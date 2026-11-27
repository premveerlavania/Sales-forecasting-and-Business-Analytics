import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

export default function KPICard({
  title,
  value,
  change,
  changeLabel = 'vs previous period',
  isPositive = true,
  isNeutral = false,
  icon: Icon,
  iconColor = '#2563eb',
  iconBg = '#eff6ff',
  subText,
}) {
  return (
    <div className="kpi-card">
      <div className="kpi-card-header">
        <span className="kpi-card-title">{title}</span>
        {Icon && (
          <div
            className="kpi-card-icon-wrap"
            style={{ backgroundColor: iconBg }}
          >
            <Icon size={18} color={iconColor} />
          </div>
        )}
      </div>

      <div className="kpi-card-value">{value}</div>

      <div className="kpi-card-footer">
        {change && (
          <span
            className={
              isNeutral
                ? 'badge-trend-neutral'
                : isPositive
                ? 'badge-trend-up'
                : 'badge-trend-down'
            }
          >
            {isNeutral ? (
              <Minus size={12} />
            ) : isPositive ? (
              <ArrowUpRight size={12} />
            ) : (
              <ArrowDownRight size={12} />
            )}
            {change}
          </span>
        )}
        <span style={{ color: '#64748b' }}>{changeLabel}</span>
      </div>

      {subText && (
        <div style={{ marginTop: '8px', fontSize: '0.725rem', color: '#94a3b8' }}>
          {subText}
        </div>
      )}
    </div>
  );
}
