import React from 'react';
import { Users, Clock, CalendarCheck, Sparkles, CheckCircle } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1 className="page-title">Dashboard Overview</h1>
        <p className="page-subtitle">Welcome back! Here's what's happening with your volunteers today.</p>
      </div>

      <div className="widgets-grid">
        <div className="widget-card">
          <div className="widget-header">
            <span>Total Volunteers</span>
            <Users className="widget-icon" size={20} />
          </div>
          <div className="widget-value">1,248</div>
        </div>

        <div className="widget-card">
          <div className="widget-header">
            <span>Active Events</span>
            <CalendarCheck className="widget-icon" size={20} />
          </div>
          <div className="widget-value">24</div>
        </div>

        <div className="widget-card">
          <div className="widget-header">
            <span>Hours Logged</span>
            <Clock className="widget-icon" size={20} />
          </div>
          <div className="widget-value">8,432</div>
        </div>
      </div>

      <div className="ai-panel">
        <div className="ai-header">
          <Sparkles className="ai-icon" size={24} />
          <h2 style={{ margin: 0, fontSize: '1.25rem' }}>AI Match Recommendations</h2>
        </div>
        
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          Our AI has found perfect volunteer matches for your upcoming "Community Cleanup" event.
        </p>

        <div className="ai-match-list">
          <div className="match-item">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div className="avatar" style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>AS</div>
              <div className="match-info">
                <h4>Alex Sharma</h4>
                <p>Skills: Event Management, Team Leadership</p>
              </div>
            </div>
            <div className="match-score ai-badge">
              <CheckCircle size={16} />
              <span>98% Match</span>
            </div>
          </div>

          <div className="match-item">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div className="avatar" style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}>MJ</div>
              <div className="match-info">
                <h4>Maya Johnson</h4>
                <p>Skills: Logistics, First Aid</p>
              </div>
            </div>
            <div className="match-score ai-badge">
              <CheckCircle size={16} />
              <span>95% Match</span>
            </div>
          </div>
          
          <div className="match-item">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div className="avatar" style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)' }}>RK</div>
              <div className="match-info">
                <h4>Rahul Kumar</h4>
                <p>Skills: Heavy Lifting, Driving</p>
              </div>
            </div>
            <div className="match-score">
              <CheckCircle size={16} />
              <span>88% Match</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
