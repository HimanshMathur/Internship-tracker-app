import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { InternshipProvider } from './context/InternshipContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Login from './views/Login';
import Dashboard from './views/Dashboard';
import InternshipManager from './views/InternshipManager';

function App() {
  return (
    <Router>
      <AuthProvider>
        <InternshipProvider>
          <Navbar />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/internships" element={
              <ProtectedRoute>
                <InternshipManager />
              </ProtectedRoute>
            } />
          </Routes>
        </InternshipProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;