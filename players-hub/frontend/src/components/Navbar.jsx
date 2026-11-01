import React from 'react';
import { Search, Bell, User } from 'lucide-react';

export default function Navbar() {
  return (
    <header style={{ height: '70px', background: '#10192B', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 32px', position: 'sticky', top: 0, zIndex: 10 }}>
      {/* Global Search Bar */}
      <div style={{ position: 'relative', width: '320px' }}>
        <Search size={18} color="#94A3B8" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
        <input
          type="text"
          placeholder="Search players, teams, leagues..."
          style={{
            width: '100%',
            background: '#141C2F',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '8px',
            padding: '10px 14px 10px 42px',
            color: '#F8FAFC',
            fontSize: '14px',
            outline: 'none'
          }}
        />
      </div>

      {/* User profile & controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button style={{ background: '#141C2F', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F8FAFC', cursor: 'pointer' }}>
          <Bell size={18} />
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#141C2F', padding: '6px 12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#B6F36B', color: '#0B1120', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '13px' }}>
            FB
          </div>
          <span style={{ fontSize: '14px', fontWeight: 600, color: '#F8FAFC' }}>Ferasse</span>
        </div>
      </div>
    </header>
  );
}