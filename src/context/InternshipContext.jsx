import React, { createContext, useState, useContext, useEffect } from 'react';

const InternshipContext = createContext(null);

export const InternshipProvider = ({ children }) => {
  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem('applications');
    return saved ? JSON.parse(saved) : initialData;
  });

  useEffect(() => {
    localStorage.setItem('applications', JSON.stringify(applications));
  }, [applications]);

  const addApplication = (app) => {
    setApplications(prev => [...prev, { ...app, id: Date.now() }]);
  };

  const updateApplication = (updatedApp) => {
    setApplications(prev => prev.map(app => app.id === updatedApp.id ? updatedApp : app));
  };

  const deleteApplication = (id) => {
    setApplications(prev => prev.filter(app => app.id !== id));
  };

  return (
    <InternshipContext.Provider value={{ applications, addApplication, updateApplication, deleteApplication }}>
      {children}
    </InternshipContext.Provider>
  );
};

export const useInternships = () => useContext(InternshipContext);