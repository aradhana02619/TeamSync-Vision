import React from 'react';

export default function ProjectProgress({ projects = [] }) {
  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Project Progress</h3>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          {projects.length} Active
        </span>
      </div>

      <div className="project-progress-list">
        {projects.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>No active projects yet.</p>
        ) : (
          projects.map((proj) => (
            <div key={proj.id} className="progress-item">
              <div className="progress-header">
                <span>{proj.name}</span>
                <span style={{ fontWeight: 600, color: 'var(--primary)' }}>{proj.progress}%</span>
              </div>
              <div className="progress-bar-bg">
                <div 
                  className="progress-bar-fill" 
                  style={{ width: `${proj.progress}%` }}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
