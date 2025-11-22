import React, { useState } from 'react';
import axios from 'axios';
import './InputPanel.css';

function InputPanel({ onAnalysisComplete }) {
  const [emailText, setEmailText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async () => {
    if (!emailText.trim()) {
      setError('Please enter an email chain to analyze');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await axios.post('/api/analyze', {
        emailText: emailText
      });

      onAnalysisComplete(response.data, emailText);
    } catch (err) {
      console.error('Analysis error:', err);
      setError(err.response?.data?.details || 'Failed to analyze email chain. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setEmailText('');
    setError(null);
  };

  return (
    <div className="input-panel">
      <div className="input-header">
        <h2>Email Chain Visualizer</h2>
        <p>Paste your email chain below to create a visual timeline</p>
      </div>

      <textarea
        className="email-input"
        value={emailText}
        onChange={(e) => setEmailText(e.target.value)}
        placeholder="Paste your email chain here...&#10;&#10;Example:&#10;From: student@university.edu&#10;To: ta@university.edu&#10;Date: Jan 15, 2024&#10;Subject: Question about Homework 3&#10;&#10;Hi TA,&#10;I'm confused about question 3..."
        disabled={loading}
      />

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <div className="button-group">
        <button
          className="btn btn-primary"
          onClick={handleAnalyze}
          disabled={loading || !emailText.trim()}
        >
          {loading ? 'Analyzing...' : 'Analyze Email Chain'}
        </button>
        <button
          className="btn btn-secondary"
          onClick={handleClear}
          disabled={loading}
        >
          Clear
        </button>
      </div>

      {loading && (
        <div className="loading-indicator">
          <div className="spinner"></div>
          <p>Analyzing email chain with AI...</p>
        </div>
      )}
    </div>
  );
}

export default InputPanel;
