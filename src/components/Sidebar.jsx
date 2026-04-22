import React from 'react';
import { Home, Users, Calendar, BarChart2, Settings, Zap } from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <Zap className="logo-icon" size={28} />
        <span>AIVolunteer</span>
      </div>
      
      <nav className="nav-links">
        <a href="#" className="nav-item active">
          <Home size={20} />
          <span>Dashboard</span>
        </a>
        <a href="#" className="nav-item">
          <Users size={20} />
          <span>Volunteers</span>
        </a>
        <a href="#" className="nav-item">
          <Calendar size={20} />
          <span>Events</span>
        </a>
        <a href="#" className="nav-item">
          <BarChart2 size={20} />
          <span>Analytics</span>
        </a>
        
        <div style={{ marginTop: 'auto' }}>
          <a href="#" className="nav-item">
            <Settings size={20} />
            <span>Settings</span>
          </a>
        </div>
      </nav>
    </aside>
  );
}
