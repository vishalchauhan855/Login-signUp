
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>Welcome to Dashboard</h2>
        <div className="user-info">
          <div className="user-avatar">
            {currentUser.username?.charAt(0).toUpperCase()}
          </div>
          <h3>Hello, {currentUser.username}!</h3>
          <p><strong>Email:</strong> {currentUser.email}</p>
          <p><strong>User ID:</strong> {currentUser.id}</p>
          {currentUser.createdAt && (
            <p><strong>Member since:</strong> {formatDate(currentUser.createdAt)}</p>
          )}
        </div>
        
        <div className="dashboard-actions">
          <button onClick={handleLogout} className="auth-button logout-button">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;