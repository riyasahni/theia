import React, { useState } from 'react';
import axios from 'axios';
import './ActionItems.css';

function ActionItems({ currentUser, actionItems: initialActionItems, allParticipants, emailText }) {
  const [selectedUser, setSelectedUser] = useState('');
  const [actionItems, setActionItems] = useState(initialActionItems || []);
  const [loading, setLoading] = useState(false);
  const [checkedItems, setCheckedItems] = useState({});

  const handleUserChange = async (e) => {
    const userName = e.target.value;
    setSelectedUser(userName);

    if (!userName) {
      setActionItems([]);
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('/api/action-items', {
        emailText,
        userName,
        allParticipants
      });
      setActionItems(response.data.actionItems);
    } catch (error) {
      console.error('Error fetching action items:', error);
      setActionItems([]);
    } finally {
      setLoading(false);
    }
  };

  const getIcon = (type, priority) => {
    if (type === 'completed') return '✓';
    if (priority === 'high') return '⚠️';
    if (type === 'pending') return '❓';
    return '📋';
  };

  const getPriorityClass = (priority) => {
    return `priority-${priority}`;
  };

  const handleCheckboxChange = (index) => {
    setCheckedItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <div className="action-items-container">
      <div className="action-items-header">
        <h3>📋 Your Action Items</h3>
        <select 
          className="user-selector"
          value={selectedUser}
          onChange={handleUserChange}
          disabled={loading}
        >
          <option value="">Select your role...</option>
          {allParticipants && allParticipants.map((participant) => (
            <option key={participant} value={participant}>
              {participant}
            </option>
          ))}
        </select>
      </div>
      {selectedUser && actionItems.length === 0 && !loading ? (
        <div className="no-items-message">
          <span className="no-items-icon">✨</span>
          <p>No pending action items for {selectedUser}</p>
        </div>
      ) : (
        <ul className="action-items-list">
          {actionItems.map((item, index) => (
            <li 
              key={index} 
              className={`action-item ${getPriorityClass(item.priority)} ${checkedItems[index] ? 'checked' : ''}`}
            >
              <input
                type="checkbox"
                className="action-checkbox"
                checked={checkedItems[index] || false}
                onChange={() => handleCheckboxChange(index)}
              />
              <span className="action-icon">{getIcon(item.type, item.priority)}</span>
              <div className="action-content">
                <span className="action-text">{item.text}</span>
                {item.context && (
                  <span className="action-context">{item.context}</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ActionItems;
