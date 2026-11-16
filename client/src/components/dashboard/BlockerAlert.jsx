import React from 'react';

export default function BlockerAlert({ count = 0, message = "" }) {
  if (count === 0) return null;

  return (
    <div className="blocker-alert">
      <div className="blocker-icon">⚠️</div>
      <div className="blocker-content">
        <h4>Blocker & Delay Alert ({count} Issue{count > 1 ? 's' : ''} Detected)</h4>
        <p>{message || "Tasks are currently blocked or past their due date. Address these dependencies to keep the project timeline on schedule."}</p>
      </div>
    </div>
  );
}
