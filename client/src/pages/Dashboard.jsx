import React, { useState } from 'react';
import MetricCard from '../components/dashboard/MetricCard';
import BlockerAlert from '../components/dashboard/BlockerAlert';
import RecentTasks from '../components/dashboard/RecentTasks';
import ProjectProgress from '../components/dashboard/ProjectProgress';

export default function Dashboard() {
  // In Phase 6 & 7, this state will be fetched directly from our Node/Express/MySQL API!
  // For Phase 2, we establish real initial data structures to preview the UI layout.
  const [metrics] = useState({
    totalProjects: 3,
    totalTasks: 14,
    completedTasks: 6,
    pendingTasks: 6,
    overdueTasks: 2,
  });

  const [blockedCount] = useState(2);

  const [projects] = useState([
    { id: 1, name: 'TeamPulse Core Engine', progress: 65 },
    { id: 2, name: 'AI Assistant Integration', progress: 25 },
    { id: 3, name: 'Mobile Responsive Portal', progress: 85 },
  ]);

  const [recentTasks] = useState([
    {
      id: 101,
      title: 'Database Schema & Constraints',
      projectName: 'TeamPulse Core Engine',
      assignee: 'Alex D.',
      priority: 'High',
      status: 'Completed',
      dueDate: '2026-11-15',
      isBlocked: false,
      isOverdue: false,
    },
    {
      id: 102,
      title: 'JWT Authentication API',
      projectName: 'TeamPulse Core Engine',
      assignee: 'Sam K.',
      priority: 'High',
      status: 'In Progress',
      dueDate: '2026-11-18',
      isBlocked: false,
      isOverdue: false,
    },
    {
      id: 103,
      title: 'Task Dependency Validation Middleware',
      projectName: 'TeamPulse Core Engine',
      assignee: 'Alex D.',
      priority: 'High',
      status: 'To Do',
      dueDate: '2026-11-16',
      isBlocked: true, // Waiting on task 102
      isOverdue: true,
    },
    {
      id: 104,
      title: 'AI Summary Prompt Engineering',
      projectName: 'AI Assistant Integration',
      assignee: 'Priya M.',
      priority: 'Medium',
      status: 'In Progress',
      dueDate: '2026-11-20',
      isBlocked: false,
      isOverdue: false,
    },
  ]);

  return (
    <div className="page-content">
      {/* 1. Blocker & Overdue Alert Banner */}
      <BlockerAlert 
        count={blockedCount} 
        message="2 critical tasks are currently overdue or blocked by unfinished prerequisites. Check task dependencies below." 
      />

      {/* 2. Top Metric Cards Grid */}
      <div className="metrics-grid">
        <MetricCard 
          title="Total Projects" 
          value={metrics.totalProjects} 
          subtitle="3 active workspaces"
          icon="📁" 
          iconBg="#eef2ff" 
          iconColor="#4f46e5" 
        />
        <MetricCard 
          title="Total Tasks" 
          value={metrics.totalTasks} 
          subtitle="Across all projects"
          icon="📋" 
          iconBg="#f0f9ff" 
          iconColor="#0ea5e9" 
        />
        <MetricCard 
          title="Completed" 
          value={metrics.completedTasks} 
          subtitle="43% completion rate"
          icon="✅" 
          iconBg="#ecfdf5" 
          iconColor="#10b981" 
        />
        <MetricCard 
          title="Pending" 
          value={metrics.pendingTasks} 
          subtitle="In progress & to-do"
          icon="⏳" 
          iconBg="#fffbeb" 
          iconColor="#f59e0b" 
        />
        <MetricCard 
          title="Overdue / Blocked" 
          value={metrics.overdueTasks} 
          subtitle="Requires attention"
          icon="⚠️" 
          iconBg="#fef2f2" 
          iconColor="#ef4444" 
        />
      </div>

      {/* 3. Main Dashboard Content Grid */}
      <div className="dashboard-grid">
        <RecentTasks tasks={recentTasks} />
        <ProjectProgress projects={projects} />
      </div>
    </div>
  );
}
