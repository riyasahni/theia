import React from 'react';
import Xarrow from 'react-xarrows';
import SwimLane from './SwimLane';
import ActionItems from './ActionItems';
import './Timeline.css';

function Timeline({ data, onUpdateMilestone, onDeleteMilestone, editMode }) {
  // Expanded color palette to support many participants
  const colors = [
    '#4299e1', // blue
    '#48bb78', // green
    '#ed8936', // orange
    '#9f7aea', // purple
    '#f56565', // red
    '#38b2ac', // teal
    '#ec4899', // pink
    '#f59e0b', // amber
    '#10b981', // emerald
    '#6366f1', // indigo
    '#8b5cf6', // violet
    '#14b8a6', // cyan
    '#ef4444', // rose
    '#06b6d4', // sky
    '#84cc16', // lime
    '#f97316', // orange-red
  ];

  const getMilestonesForParticipant = (participant) => {
    return data.milestones
      .filter(m => {
        // Exact match first
        if (m.actor === participant) return true;
        // Case-insensitive fallback
        if (m.actor.toLowerCase() === participant.toLowerCase()) return true;
        // Trim whitespace fallback
        if (m.actor.trim() === participant.trim()) return true;
        return false;
      })
      .sort((a, b) => a.position - b.position);
  };

  // Calculate positions for milestones - dynamically adjusts for any number of swim lanes
  const calculatePositions = () => {
    const positions = [];
    const laneHeight = 100; // Height per swim lane (reduced from 150)
    const cardWidth = 160; // Reduced from 200
    const cardSpacing = 40; // Reduced from 100
    const startX = 160; // Reduced from 250

    data.swimLanes.forEach((participant, laneIndex) => {
      const laneMilestones = getMilestonesForParticipant(participant);
      laneMilestones.forEach((milestone, cardIndex) => {
        positions.push({
          milestone,
          x: startX + (milestone.position * (cardWidth + cardSpacing)),
          y: laneIndex * laneHeight + 50,
          laneIndex,
          participant
        });
      });
    });

    return positions;
  };

  // Calculate the minimum width needed for swim lanes
  const calculateMinWidth = () => {
    const positions = calculatePositions();
    if (positions.length === 0) return 800;
    
    const cardWidth = 160; // Match reduced card width
    const padding = 50; // Reduced padding
    const maxX = Math.max(...positions.map(p => p.x));
    return maxX + cardWidth + padding;
  };

  // Draw arrows showing sender-receiver relationships
  const drawArrows = () => {
    const positions = calculatePositions();
    const arrows = [];

    console.log('Drawing arrows - Total milestones:', data.milestones.length);
    console.log('Sample milestone:', data.milestones[0]);

    // FALLBACK: Always draw arrows between consecutive milestones
    const sortedMilestones = [...data.milestones].sort((a, b) => a.position - b.position);
    
    for (let i = 0; i < sortedMilestones.length - 1; i++) {
      const current = positions.find(p => p.milestone.id === sortedMilestones[i].id);
      const next = positions.find(p => p.milestone.id === sortedMilestones[i + 1].id);

      if (current && next) {
        arrows.push({ 
          from: current, 
          to: next,
          sender: sortedMilestones[i].actor,
          recipient: sortedMilestones[i + 1].actor
        });
      }
    }

    console.log('Total arrows to draw:', arrows.length);
    console.log('Sample arrow:', arrows[0]);

    return arrows;
  };

  const positions = calculatePositions();
  const arrows = drawArrows() || [];
  const minWidth = calculateMinWidth();

  return (
    <div className="timeline-container">
      {/* Action Items Section */}
      <ActionItems 
        currentUser={data.currentUser}
        actionItems={data.actionItems}
        allParticipants={data.swimLanes}
        emailText={data.emailText}
      />

      <div className="timeline-header">
        <h2>{data.title || 'Email Chain Timeline'}</h2>
        {data.tldr && (
          <div className="tldr-summary">
            <span className="tldr-icon">📝</span>
            <p>{data.tldr}</p>
          </div>
        )}
        <div className="timeline-info">
          <span>{data.swimLanes.length} Participants</span>
          <span>•</span>
          <span>{data.milestones.length} Milestones</span>
        </div>
      </div>

      <div className="horizontal-timeline">
        <div className="swim-lanes-wrapper">
          {data.swimLanes.map((participant, index) => (
            <SwimLane
              key={participant}
              participant={participant}
              milestones={getMilestonesForParticipant(participant)}
              onUpdateMilestone={onUpdateMilestone}
              onDeleteMilestone={onDeleteMilestone}
              editMode={editMode}
              color={colors[index % colors.length]}
              positions={positions.filter(p => p.participant === participant)}
              minWidth={minWidth}
            />
          ))}
        </div>

        {/* React-Xarrows for connecting milestone cards */}
        {arrows && arrows.map((arrow, index) => (
          <Xarrow
            key={`arrow-${index}`}
            start={arrow.from.milestone.id}
            end={arrow.to.milestone.id}
            startAnchor="right"
            endAnchor="left"
            color="#2563eb"
            strokeWidth={2}
            headSize={6}
            path="smooth"
            showHead={true}
            showTail={false}
            animateDrawing={0.3}
            dashness={false}
            curveness={0.4}
            zIndex={10}
          />
        ))}
      </div>
    </div>
  );
}

export default Timeline;
