import React from 'react';
import MilestoneCard from './MilestoneCard';
import './SwimLane.css';

function SwimLane({ participant, milestones, onUpdateMilestone, onDeleteMilestone, editMode, color, positions, minWidth }) {
  return (
    <div className="swim-lane-horizontal">
      <div className="lane-label" style={{ backgroundColor: color }}>
        <div className="lane-icon">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="white">
            <circle cx="20" cy="20" r="15" />
            <text x="20" y="26" textAnchor="middle" fill={color} fontSize="16" fontWeight="bold">
              {participant.charAt(0).toUpperCase()}
            </text>
          </svg>
        </div>
        <h3>{participant}</h3>
      </div>
      <div className="lane-track" style={{ backgroundColor: `${color}20`, minWidth: `${minWidth}px` }}>
        {positions && positions.map((pos) => (
          <div
            key={pos.milestone.id}
            className="card-wrapper"
            style={{
              position: 'absolute',
              left: `${pos.x}px`,
              top: '10px',
              zIndex: 2
            }}
          >
            <MilestoneCard
              milestone={pos.milestone}
              onUpdate={onUpdateMilestone}
              onDelete={onDeleteMilestone}
              editMode={editMode}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default SwimLane;
