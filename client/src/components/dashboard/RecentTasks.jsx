import React from 'react';

export default function RecentTasks({ tasks = [] }) {
  const getPriorityBadgeClass = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high': return 'badge badge-high';
      case 'medium': return 'badge badge-medium';
      default: return 'badge badge-low';
    }
  };
  const getStatusBadgeClass = (status, isBlocked) => {
    if (isBlocked) return 'badge badge-blocked';
    switch (status?.toLowerCase()) {
      case 'completed': return 'badge badge-completed';
      case 'in_progress':
      case 'in progress': return 'badge badge-in-progress';
      default: return 'badge badge-todo';
    }
  };
  const formatStatus = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed': return 'Completed';
      case 'in_progress': return 'In Progress';
      case 'todo': return 'To Do';
      default: return status;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };
   
  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">Recent Tasks & Dependencies</h3>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          {tasks.length} Tracked
        </span>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="tasks-table">
          <thead>
            <tr>
              <th>Task</th>
              <th>Project</th>
              <th>Assignee</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Due Date</th>
            </tr>
          </thead>
          <tbody>
            {tasks.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '24px' }}>
                  No tasks recorded yet.
                </td>
              </tr>
            ) : (
              tasks.map((task) => (
                <tr key={task.id}>
                  <td style={{ fontWeight: 500 }}>
                    {task.title}
                    {task.isBlocked && (
                      <span title="Waiting on prerequisite task" style={{ marginLeft: '6px', cursor: 'help' }}>
                        🔒
                      </span>
                    )}
                  </td>
                  <td style={{ color: 'var(--text-secondary)' }}>{task.projectName}</td>
                  <td>{task.assignee}</td>
                  <td>
                    <span className={getPriorityBadgeClass(task.priority)}>
                      {task.priority}
                    </span>
                  </td>
                  <td>
                    <span className={getStatusBadgeClass(task.status, task.isBlocked)}>
                      {task.isBlocked ? 'Blocked' : formatStatus(task.status)}
                    </span>
                  </td>
                  <td style={{ color: task.isOverdue ? 'var(--danger)' : 'var(--text-secondary)', fontWeight: task.isOverdue ? 600 : 400 }}>
                    {formatDate(task.dueDate)} {task.isOverdue && '(Overdue)'}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
