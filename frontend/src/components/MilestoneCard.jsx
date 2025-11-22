import React, { useState } from 'react';
import './MilestoneCard.css';

function MilestoneCard({ milestone, onUpdate, onDelete, editMode }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedSummary, setEditedSummary] = useState(milestone.summary);

  const handleSave = () => {
    onUpdate(milestone.id, { ...milestone, summary: editedSummary });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedSummary(milestone.summary);
    setIsEditing(false);
  };

  const getIcon = (iconType) => {
    const icons = {
      question: '❓',
      answer: '💡',
      decision: '✓',
      action: '⚡',
      info: 'ℹ️'
    };
    return icons[iconType] || '📌';
  };

  return (
    <div 
      id={milestone.id}
      className={`milestone-card ${isExpanded ? 'expanded' : ''} icon-${milestone.icon || 'info'}`}
    >
      <div 
        className="card-header"
        onClick={() => !isEditing && setIsExpanded(!isExpanded)}
      >
        <span className="card-icon">{getIcon(milestone.icon)}</span>
        <div className="card-summary">
          {isEditing ? (
            <textarea
              className="edit-textarea"
              value={editedSummary}
              onChange={(e) => setEditedSummary(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              autoFocus
            />
          ) : (
            <p>{milestone.summary}</p>
          )}
        </div>
        
        {!isEditing && (
          <div className="expand-icon">
            {isExpanded ? '▼' : '▶'}
          </div>
        )}
      </div>

      {isExpanded && !isEditing && (
        <div className="card-content">
          <div className="proof-text">
            <strong>Original Text:</strong>
            <p>{milestone.proofText}</p>
          </div>
          
          {editMode && (
            <div className="card-actions">
              <button 
                className="btn-edit"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsEditing(true);
                }}
              >
                Edit
              </button>
              <button 
                className="btn-delete"
                onClick={(e) => {
                  e.stopPropagation();
                  if (window.confirm('Delete this milestone?')) {
                    onDelete(milestone.id);
                  }
                }}
              >
                Delete
              </button>
            </div>
          )}
        </div>
      )}

      {isEditing && (
        <div className="edit-actions">
          <button className="btn-save" onClick={handleSave}>
            Save
          </button>
          <button className="btn-cancel" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}

export default MilestoneCard;
