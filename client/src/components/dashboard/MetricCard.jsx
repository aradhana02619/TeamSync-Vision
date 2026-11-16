import React from 'react';

export default function MetricCard({ title, value, subtitle, icon, iconBg = '#eef2ff', iconColor = '#4f46e5' }) {
  return (
    <div className="metric-card">
      <div className="metric-header">
        <span className="metric-title">{title}</span>
        <div 
          className="metric-icon" 
          style={{ backgroundColor: iconBg, color: iconColor }}
        >
          {icon}
        </div>
      </div>
      <div>
        <div className="metric-value">{value}</div>
        {subtitle && <div className="metric-subtitle">{subtitle}</div>}
      </div>
    </div>
  );
}
