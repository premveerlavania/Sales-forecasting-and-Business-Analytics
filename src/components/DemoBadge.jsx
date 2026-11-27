import React from 'react';
import { Info, Cpu } from 'lucide-react';

export default function DemoBadge({
  title = "Demonstration Mode Active",
  message = "This interface displays synthesized historical sales records and ML forecast simulations. Ready for live Python backend integration.",
  showBackendTag = true,
}) {
  return (
    <div className="demo-banner">
      <div className="demo-banner-content">
        <Info size={18} color="#15803d" />
        <div>
          <span className="demo-banner-title">{title}: </span>
          <span className="demo-banner-desc">{message}</span>
        </div>
      </div>
      {showBackendTag && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 10px',
            borderRadius: '4px',
            backgroundColor: '#ffffff',
            border: '1px solid #bbf7d0',
            fontSize: '0.725rem',
            fontWeight: 600,
            color: '#166534',
            whiteSpace: 'nowrap',
          }}
        >
          <Cpu size={13} />
          <span>API Mock Endpoint: /api/predict</span>
        </div>
      )}
    </div>
  );
}
