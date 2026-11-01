import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Calendar, Users, Shield, Trophy, Award, GitCompare, Globe } from 'lucide-react';

export default function Sidebar() {
  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/matches', label: 'Matches', icon: Calendar },
    { path: '/players', label: 'Players', icon: Users },
    { path: '/teams', label: 'Teams', icon: Shield },
    { path: '/leagues', label: 'Leagues', icon: Globe },
    { path: '/champions-league', label: 'Champions League', icon: Trophy },
    { path: '/rankings', label: 'Rankings', icon: Award },
    { path: '/comparison', label: 'Player Comparison', icon: GitCompare },
  ];

  return (
    <aside style={{ width: '260px', background: '#10192B', borderRight: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', height: '100vh', position: 'sticky', top: 0 }}>
      {/* Brand Logo Header */}
      <div style={{ padding: '24px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ background: '#B6F36B', color: '#0B1120', width: '36px', height: '36px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '18px' }}>
          PH
        </div>
        <div>
          <h2 style={{ fontSize: '16px', fontWeight: 800, color: '#F8FAFC', letterSpacing: '0.5px' }}>PLAYER'S HUB</h2>
          <span style={{ fontSize: '11px', color: '#94A3B8' }}>Analytics Platform</span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav style={{ padding: '16px 12px', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => ({
                display: 'flex',
                alignItem: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: 600,
                color: isActive ? '#0B1120' : '#94A3B8',
                background: isActive ? '#B6F36B' : 'transparent',
                textDecoration: 'none',
                transition: 'all 0.2s ease'
              })}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}