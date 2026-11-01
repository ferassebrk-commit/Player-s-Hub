import React, { createContext, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink, Link } from 'react-router-dom';
import { LayoutDashboard, Calendar, Users, Shield, Trophy, Award, GitCompare, Globe, Search, Bell } from 'lucide-react';

// 1. Context Setup
export const AppContext = createContext();

export function AppProvider({ children }) {
  const [isDemoMode, setIsDemoMode] = useState(true);
  const [activeLeague, setActiveLeague] = useState('Premier League');

  return (
    <AppContext.Provider value={{ isDemoMode, setIsDemoMode, activeLeague, setActiveLeague }}>
      {children}
    </AppContext.Provider>
  );
}

// 2. Inline Sidebar Component (Zero Path Resolution Issues)
function Sidebar() {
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
      <div style={{ padding: '24px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ background: '#B6F36B', color: '#0B1120', width: '36px', height: '36px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '18px' }}>
          PH
        </div>
        <div>
          <h2 style={{ fontSize: '16px', fontWeight: 800, color: '#F8FAFC', letterSpacing: '0.5px' }}>PLAYER'S HUB</h2>
          <span style={{ fontSize: '11px', color: '#94A3B8' }}>Analytics Platform</span>
        </div>
      </div>

      <nav style={{ padding: '16px 12px', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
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

// 3. Inline Navbar Component
function Navbar() {
  return (
    <header style={{ height: '70px', background: '#10192B', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 32px', position: 'sticky', top: 0, zIndex: 10 }}>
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
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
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

// 4. Import Pages (or fallback placeholders if needed)
import Dashboard from './pages/Dashboard.jsx';
import Matches from './pages/Matches.jsx';
import MatchDetails from './pages/MatchDetails.jsx';
import Players from './pages/Players.jsx';
import PlayerProfile from './pages/PlayerProfile.jsx';
import Teams from './pages/Teams.jsx';
import TeamDetails from './pages/TeamDetails.jsx';
import Leagues from './pages/Leagues.jsx';
import LeagueDetails from './pages/LeagueDetails.jsx';
import ChampionsLeague from './pages/ChampionsLeague.jsx';
import Rankings from './pages/Rankings.jsx';
import PlayerComparison from './pages/PlayerComparison.jsx';

import './styles/index.css';

export default function App() {
  return (
    <AppProvider>
      <Router>
        <div style={{ display: 'flex', minHeight: '100vh', background: '#0B1120' }}>
          <Sidebar />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
            <Navbar />
            <main style={{ flex: 1, overflowY: 'auto' }}>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/matches" element={<Matches />} />
                <Route path="/matches/:id" element={<MatchDetails />} />
                <Route path="/players" element={<Players />} />
                <Route path="/players/:id" element={<PlayerProfile />} />
                <Route path="/teams" element={<Teams />} />
                <Route path="/teams/:id" element={<TeamDetails />} />
                <Route path="/leagues" element={<Leagues />} />
                <Route path="/leagues/:id" element={<LeagueDetails />} />
                <Route path="/champions-league" element={<ChampionsLeague />} />
                <Route path="/rankings" element={<Rankings />} />
                <Route path="/comparison" element={<PlayerComparison />} />
              </Routes>
            </main>
          </div>
        </div>
      </Router>
    </AppProvider>
  );
}