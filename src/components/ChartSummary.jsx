import React from 'react';

const ChartSummary = ({ stats }) => {
  const maxVal = Math.max(...Object.values(stats), 1);
  
  return (
    <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '8px', marginTop: '1.5rem' }}>
      <h3 style={{ marginBottom: '1rem' }}>Metrics Visualizer</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {Object.entries(stats).map(([key, val]) => (
          <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ width: '120px', fontSize: '0.9rem', textTransform: 'capitalize' }}>{key}:</span>
            <div style={{ flex: 1, background: 'var(--bg-primary)', height: '20px', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ 
                width: `${(val / maxVal) * 100}%`, 
                backgroundColor: key === 'offers' ? 'var(--success)' : key === 'rejected' ? 'var(--danger)' : 'var(--accent)', 
                height: '100%', 
                transition: 'width 0.4s ease' 
              }} />
            </div>
            <span style={{ fontWeight: 'bold' }}>{val}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChartSummary;