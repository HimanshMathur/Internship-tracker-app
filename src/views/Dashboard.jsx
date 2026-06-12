import React, { useEffect, useState } from 'react';
import { useInternships } from '../context/InternshipContext';
import StatCard from '../components/StatCard';
import ChartSummary from '../components/ChartSummary';
import { apiService } from '../components/services/api';

const Dashboard = () => {
  const { applications } = useInternships();
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const stats = {
    total: applications.length,
    progress: applications.filter(a => ['Applied', 'Screening', 'Interview'].includes(a.status)).length,
    interviews: applications.filter(a => a.status === 'Interview').length,
    offers: applications.filter(a => a.status === 'Offer').length,
    rejected: applications.filter(a => a.status === 'Rejected').length
  };

  useEffect(() => {
    apiService.fetchSuggestedJobs()
      .then(data => { 
        setSuggestions(data); 
        setLoading(false); 
      })
      .catch(err => { 
        setError(err.message); 
        setLoading(false); 
      });
  }, []);

  return (
    <div style={{ padding: '2.5rem 2rem', maxWidth: '1300px', margin: '0 auto' }}>
      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.25rem', fontWeight: '700', letterSpacing: '-0.025em', margin: 0 }}>Dashboard Overview</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '1rem' }}>Real-time metrics and internship status distribution tracker.</p>
      </header>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        <StatCard title="Total Applications" value={stats.total} color="var(--accent)" />
        <StatCard title="In Progress" value={stats.progress} color="var(--warning)" />
        <StatCard title="Interviews" value={stats.interviews} color="#8b5cf6" />
        <StatCard title="Offers" value={stats.offers} color="var(--success)" />
        <StatCard title="Rejected" value={stats.rejected} color="var(--danger)" />
      </div>

      <ChartSummary stats={stats} />
      </div>
  );
};

export default Dashboard;