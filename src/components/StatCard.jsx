import React from 'react';

const StatCard = ({ title, value, color }) => {
  return (
    <div style={{ 
      background: 'var(--bg-secondary)', 
      padding: '1.5rem', 
      borderRadius: '12px', 
      border: '1px solid var(--border)',
      borderTop: `4px solid ${color}`, 
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease'
    }}>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
        {title}
      </p>
      <h2 style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--text-main)', lineHeight: '1', margin: 0 }}>
        {value}
      </h2>
    </div>
  );
};

export default StatCard;