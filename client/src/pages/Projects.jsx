import React, { useState, useEffect } from 'react';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form states for creating a new project
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
    const [users, setUsers] = useState([]);
  const [createdBy, setCreatedBy] = useState('');
  const fetchProjects = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/projects');
      const result = await response.json();
      if (result.success) {
        setProjects(result.data);
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };
   const fetchUsers = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/users');
      const result = await response.json();
      if (result.success) {
        setUsers(result.data);
        if (result.data.length > 0) {
          setCreatedBy(result.data[0].id);
        }
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };
  useEffect(() => {
    fetchProjects();
    fetchUsers();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return 'No deadline';
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    try {
      const response = await fetch('http://localhost:5001/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description, deadline, createdBy: Number(createdBy) || 1, }),
      });

      const result = await response.json();
      if (result.success) {
        setName('');
        setDescription('');
        setDeadline('');
        setShowForm(false);
        await fetchProjects(); // Reload updated list from MySQL
      } else {
        setErrorMsg(result.message || 'Failed to create project');
      }
    } catch (error) {
      setErrorMsg('Network error. Is the backend server running?');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-content">
      {/* Header Row */}
      <div className="card-header" style={{ marginBottom: '20px' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>All Projects</h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Manage and track active team workspaces
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span className="badge badge-in-progress">
            {projects.length} Total
          </span>
          <button
            onClick={() => setShowForm(!showForm)}
            style={{
              backgroundColor: 'var(--primary)',
              color: '#fff',
              border: 'none',
              padding: '8px 16px',
              borderRadius: 'var(--radius)',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {showForm ? 'Cancel' : '+ New Project'}
          </button>
        </div>
      </div>

      {/* Create Project Form (Visible when + New Project is clicked) */}
      {showForm && (
        <form onSubmit={handleCreateProject} className="card" style={{ marginBottom: '24px' }}>
          <h3 className="card-title" style={{ marginBottom: '16px' }}>Create New Project</h3>

          {errorMsg && (
            <p style={{ color: 'var(--danger)', fontSize: '0.875rem', marginBottom: '12px' }}>
              ⚠️ {errorMsg}
            </p>
          )}

          <div style={{ display: 'grid', gap: '14px', maxWidth: '540px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>
                Project Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Campus Placement Tracker"
                required
                style={{ width: '100%', padding: '10px', borderRadius: 'var(--radius)', border: '1px solid var(--border-color)' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>
                Description
              </label>
              <textarea
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What is this project about?"
                style={{ width: '100%', padding: '10px', borderRadius: 'var(--radius)', border: '1px solid var(--border-color)' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>
                Deadline
              </label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                style={{ padding: '10px', borderRadius: 'var(--radius)', border: '1px solid var(--border-color)' }}
              />
            </div>
                        <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>
                Project Lead (Created By)
              </label>
              <select
                value={createdBy}
                onChange={(e) => setCreatedBy(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: 'var(--radius)', border: '1px solid var(--border-color)', backgroundColor: '#fff' }}
              >
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name} ({user.role})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <button
                type="submit"
                disabled={submitting}
                style={{
                  backgroundColor: 'var(--primary)',
                  color: '#fff',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: 'var(--radius)',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {submitting ? 'Saving...' : 'Save Project'}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Projects Grid */}
      {loading ? (
        <div className="card">Loading projects...</div>
      ) : projects.length === 0 ? (
        <div className="placeholder-view">
          <h3>No projects found</h3>
          <p>Create your first project to get started.</p>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '20px',
          }}
        >
          {projects.map((project) => (
            <div key={project.id} className="card">
              <div className="card-header" style={{ marginBottom: '10px' }}>
                <h3 className="card-title">{project.name}</h3>
                <span className="badge badge-completed" style={{ textTransform: 'capitalize' }}>
                  {project.status}
                </span>
              </div>

              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '16px', minHeight: '42px' }}>
                {project.description || 'No description provided.'}
              </p>

              <div className="progress-item" style={{ marginBottom: '14px' }}>
                <div className="progress-header">
                  <span>Progress ({project.completedTasks}/{project.totalTasks} tasks)</span>
                  <span style={{ fontWeight: 600, color: 'var(--primary)' }}>{project.progress}%</span>
                </div>
                <div className="progress-bar-bg">
                  <div className="progress-bar-fill" style={{ width: `${project.progress}%` }} />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
                <span>📅 Deadline: {formatDate(project.deadline)}</span>
                <span>👤 {project.createdBy || 'Team'}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}