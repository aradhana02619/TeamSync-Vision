import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      {/* Brand Header */}
      <div className="sidebar-header">
        <div className="brand-icon">TS</div>
        <span className="brand-title">TeamSync Vision</span>
        <span className="brand-badge">v1.0</span>
      </div>

      {/* Navigation Links */}
      <ul className="sidebar-nav">
        <li className="nav-item">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            <span>📊</span>
            <span>Dashboard</span>
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/projects" className={({ isActive }) => (isActive ? 'active' : '')}>
            <span>📁</span>
            <span>Projects</span>
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/tasks" className={({ isActive }) => (isActive ? 'active' : '')}>
            <span>✅</span>
            <span>Tasks</span>
          </NavLink>
        </li>
      </ul>

      {/* User Status Footer */}
      <div className="sidebar-footer">
        <div className="user-profile-badge">
          <div className="avatar">AD</div>
          <div className="user-info">
            <span className="user-name">Lead Developer</span>
            <span className="user-role">Administrator</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
