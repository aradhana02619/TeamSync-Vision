import React from 'react';

export default function Navbar({ pageTitle = "Dashboard" }) {
  return (
    <header className="top-navbar">
      <h1 className="page-title">{pageTitle}</h1>
      
      <div className="navbar-actions">
        <button 
          className="ai-assistant-btn"
          onClick={() => alert("AI Project Assistant will be connected in Phase 10 to summarize real project status!")}
          title="Click to interact with the AI Assistant"
        >
          <span>✨</span>
          <span>TeamSync AI (Preview)</span>
        </button>
      </div>
    </header>
  );
}
