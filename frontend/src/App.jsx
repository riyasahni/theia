import React, { useState } from 'react';
import InputPanel from './components/InputPanel';
import Timeline from './components/Timeline';
import './App.css';

function App() {
  const [analysisData, setAnalysisData] = useState(null);
  const [emailText, setEmailText] = useState('');
  const [editMode, setEditMode] = useState(false);

  const handleAnalysisComplete = (data, originalEmailText) => {
    setAnalysisData({ ...data, emailText: originalEmailText });
    setEmailText(originalEmailText);
    setEditMode(false);
  };

  const handleUpdateMilestone = (milestoneId, updatedMilestone) => {
    setAnalysisData(prev => ({
      ...prev,
      milestones: prev.milestones.map(m => 
        m.id === milestoneId ? updatedMilestone : m
      )
    }));
  };

  const handleDeleteMilestone = (milestoneId) => {
    setAnalysisData(prev => ({
      ...prev,
      milestones: prev.milestones.filter(m => m.id !== milestoneId)
    }));
  };

  const handleReset = () => {
    setAnalysisData(null);
    setEditMode(false);
  };

  return (
    <div className="app">
      <div className="app-container">
        {!analysisData ? (
          <InputPanel onAnalysisComplete={handleAnalysisComplete} />
        ) : (
          <>
            <div className="controls">
              <button 
                className="btn btn-secondary"
                onClick={handleReset}
              >
                ← New Analysis
              </button>
              <button 
                className={`btn ${editMode ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setEditMode(!editMode)}
              >
                {editMode ? '✓ Done Editing' : '✎ Edit Mode'}
              </button>
            </div>
            
            <Timeline 
              data={analysisData}
              onUpdateMilestone={handleUpdateMilestone}
              onDeleteMilestone={handleDeleteMilestone}
              editMode={editMode}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default App;
