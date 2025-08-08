import React from 'react';
import './LoadingScreen.css';

const LoadingScreen = () => (
  <div className="loading-overlay">
    <div className="loading-spinner"></div>
    <div>Logging out...</div>
  </div>
);

export default LoadingScreen;
