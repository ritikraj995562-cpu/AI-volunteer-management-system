import React from 'react';
import { Search, Bell } from 'lucide-react';

export default function TopNav() {
  return (
    <header className="top-nav">
      <div className="search-bar">
        <Search size={18} color="var(--text-secondary)" />
        <input type="text" placeholder="Search volunteers, events..." />
      </div>
      
      <div className="user-profile">
        <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', position: 'relative' }}>
          <Bell size={24} color="var(--text-secondary)" />
          <span style={{ 
            position: 'absolute', top: 0, right: 0, 
            width: '8px', height: '8px', 
            background: 'var(--danger)', borderRadius: '50%' 
          }}></span>
        </button>
        <div className="avatar">JS</div>
      </div>
    </header>
  );
}
