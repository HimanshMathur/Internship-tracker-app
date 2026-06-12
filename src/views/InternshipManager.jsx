import React, { useState } from 'react';
import { useInternships } from '../context/InternshipContext';
import { apiService } from '../components/services/api';
import { Trash2, Edit } from 'lucide-react';

const InternshipManager = () => {
  const { applications, addApplication, updateApplication, deleteApplication } = useInternships();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  
  const [formState, setFormState] = useState({ 
    id: null, companyName: '', jobTitle: '', location: '', appliedDate: '', status: 'Applied', notes: '' 
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (formState.id) {
        updateApplication(formState);
      } else {
        addApplication(formState);
        await apiService.logApplicationToExternalServer(formState).catch(() => {});
      }
      setFormState({ id: null, companyName: '', jobTitle: '', location: '', appliedDate: '', status: 'Applied', notes: '' });
    } catch (error) {
      console.error(error);
    }
  };

  const filteredApps = applications.filter(app => {
    const matchesSearch = app.companyName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          app.jobTitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'All' || app.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div style={{ padding: '2.5rem 2rem', maxWidth: '1300px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2.5rem' }}>
      
      <div style={{ background: 'var(--bg-secondary)', padding: '2rem', borderRadius: '12px', height: 'fit-content', border: '1px solid var(--border)' }}>
        <h3 style={{ marginBottom: '1.25rem', fontSize: '1.25rem', fontWeight: '600', color: 'var(--accent)' }}>
          {formState.id ? 'Modify Record Entry' : 'Create Tracking Entry'}
        </h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input type="text" placeholder="Company Name" value={formState.companyName} onChange={e => setFormState({...formState, companyName: e.target.value})} required style={{ width: '100%' }} />
          <input type="text" placeholder="Job Title" value={formState.jobTitle} onChange={e => setFormState({...formState, jobTitle: e.target.value})} required style={{ width: '100%' }} />
          <input type="text" placeholder="Location" value={formState.location} onChange={e => setFormState({...formState, location: e.target.value})} required style={{ width: '100%' }} />
          <input type="date" value={formState.appliedDate} onChange={e => setFormState({...formState, appliedDate: e.target.value})} required style={{ width: '100%' }} />
          
          <select value={formState.status} onChange={e => setFormState({...formState, status: e.target.value})} style={{ width: '100%' }}>
            <option value="Applied">Applied</option>
            <option value="Screening">Screening</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>
          
          <textarea placeholder="Add structural tracking metadata context notes..." value={formState.notes} onChange={e => setFormState({...formState, notes: e.target.value})} style={{ minHeight: '90px', resize: 'vertical', width: '100%' }} />
          <button type="submit" style={{ background: 'var(--success)', color: '#fff', padding: '0.75rem', fontWeight: '600', fontSize: '0.95rem' }}>
            {formState.id ? 'Apply Structural Changes' : 'Commit Record'}
          </button>
        </form>
      </div>

      <div>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
          <input type="text" placeholder="Filter index records dynamically..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} style={{ flex: 2 }} />
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={{ flex: 1 }}>
            <option value="All">All Application Phases</option>
            <option value="Applied">Applied</option>
            <option value="Screening">Screening</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {filteredApps.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 2rem', border: '2px dashed var(--border)', borderRadius: '12px', color: 'var(--text-muted)' }}>
              No current tracking structures matched the specified filtering criteria matrix profiles.
            </div>
          ) : (
            filteredApps.map(app => (
              <div key={app.id} style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '0.25rem' }}>{app.jobTitle}</h4>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{app.companyName} • {app.location}</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Logged Boundary Date: {app.appliedDate}</p>
                  <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.75rem', borderRadius: '6px', background: 'var(--bg-primary)', border: '1px solid var(--border)', color: 'var(--accent)', display: 'inline-block', marginTop: '0.75rem', fontWeight: '600', letterSpacing: '0.025em' }}>
                    {app.status}
                  </span>
                  {app.notes && <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.75rem', background: 'var(--bg-primary)', padding: '0.75rem', borderRadius: '6px', borderLeft: '3px solid var(--accent)', margin: '0.75rem 0 0 0' }}>{app.notes}</p>}
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button onClick={() => setFormState(app)} style={{ background: 'var(--accent)', padding: '0.6rem', color: '#fff', display: 'flex', alignItems: 'center', borderRadius: '8px' }}><Edit size={16} /></button>
                  <button onClick={() => deleteApplication(app.id)} style={{ background: 'var(--danger)', padding: '0.6rem', color: '#fff', display: 'flex', alignItems: 'center', borderRadius: '8px' }}><Trash2 size={16} /></button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
};

export default InternshipManager;