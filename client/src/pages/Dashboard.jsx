import React, { useState, useEffect } from 'react';
import MetricCard from '../components/dashboard/MetricCard';
import BlockerAlert from '../components/dashboard/BlockerAlert';
import RecentTasks from '../components/dashboard/RecentTasks';
import ProjectProgress from '../components/dashboard/ProjectProgress';

export default function Dashboard() {
  // In Phase 6 & 7, this state will be fetched directly from our Node/Express/MySQL API!
  // For Phase 2, we establish real initial data structures to preview the UI layout.
    const [metrics, setMetrics] = useState({
    totalProjects: 0,
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    overdueTasks: 0,
    teamMembers: 0,
  });

  const [projects, setProjects] = useState([]);
    const [recentTasks, setRecentTasks] = useState([]);

    useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // 1. Fetch recent tasks
        const tasksRes = await fetch('http://localhost:5001/api/tasks');
        const tasksResult = await tasksRes.json();
        if (tasksResult.success) {
          setRecentTasks(tasksResult.data);
        }

        // 2. Fetch real metrics and project progress
        const statsRes = await fetch('http://localhost:5001/api/dashboard');
        const statsResult = await statsRes.json();
        if (statsResult.success) {
          setMetrics(statsResult.data.metrics);
          setProjects(statsResult.data.projects);
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      }
    };

    fetchDashboardData();
  }, []);
const completionRate =
  metrics.totalTasks > 0
    ? Math.round((metrics.completedTasks / metrics.totalTasks) * 100)
    : 0;
  return (
    <div className="page-content">
      {/* 1. Blocker & Overdue Alert Banner */}
        <BlockerAlert 
     count={metrics.overdueTasks} 
     message={`${metrics.overdueTasks} task(s) are currently overdue. Review deadlines and priorities below.`} 
   /> 
      {/* 2. Top Metric Cards Grid */}
      <div className="metrics-grid">
        <MetricCard 
          title="Total Projects" 
          value={metrics.totalProjects} 
          subtitle={`${metrics.totalProjects} active workspaces`}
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
          subtitle={`${completionRate}% completion rate`}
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
        <MetricCard 
        title="Active Members" 
        value={metrics.teamMembers} 
        subtitle="Collaborators"
        icon="👥" 
        iconBg="#f3e8ff" 
        iconColor="#9333ea" 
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
