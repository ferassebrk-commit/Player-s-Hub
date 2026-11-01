import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { DEMO_PLAYERS, DEMO_MATCHES } from '../data/demoData';
import PlayerCard from '../components/common/PlayerCard';
import MatchCard from '../components/common/MatchCard';
import { Trophy, TrendingUp, Activity } from 'lucide-react';

export default function Dashboard() {
  const { isDemoMode } = useContext(AppContext) || { isDemoMode: true };
  const featuredPlayer = DEMO_PLAYERS[0];

  return (
    <div style={{ padding: '24px', maxWidth: '1400px', margin: '0 auto' }}>
      <div style={{ background: 'linear-gradient(135deg, #141C2F 0%, #1B2740 100%)', borderRadius: '16px', padding: '32px', marginBottom: '32px', border: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(182, 243, 107, 0.1)', color: '#B6F36B', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600, marginBottom: '12px' }}>
              <Activity size={14} /> LIVE FOOTBALL ANALYTICS PLATFORM
            </div>
            <h1 style={{ fontSize: '32px', fontWeight: 800, color: '#F8FAFC', marginBottom: '8px' }}>
              Welcome to PLAYER'S HUB
            </h1>
            <p style={{ color: '#94A3B8', fontSize: '15px', maxWidth: '600px' }}>
              Everything Football. One Platform. Explore advanced metrics, live fixtures, and player comparisons.
            </p>
          </div>
          {isDemoMode && (
            <div style={{ background: '#10192B', border: '1px solid #B6F36B', padding: '8px 16px', borderRadius: '8px', color: '#B6F36B', fontSize: '13px', fontWeight: 600 }}>
              ⚡ DEMO MODE ACTIVE
            </div>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px', marginBottom: '32px' }}>
        <div style={{ background: '#141C2F', borderRadius: '16px', padding: '24px', border: '1px solid rgba(255,255,255,0.08)' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Trophy size={18} color="#B6F36B" /> Featured Player
          </h3>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <img src={featuredPlayer.photo} alt={featuredPlayer.name} style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #B6F36B' }} />
            <div>
              <h4 style={{ fontSize: '20px', fontWeight: 700, color: '#F8FAFC' }}>{featuredPlayer.name}</h4>
              <p style={{ color: '#94A3B8', fontSize: '13px', marginBottom: '8px' }}>{featuredPlayer.position} • {featuredPlayer.nationality}</p>
              <div style={{ display: 'flex', gap: '12px', fontSize: '14px', fontWeight: 600 }}>
                <span style={{ color: '#B6F36B' }}>Goals: {featuredPlayer.goals}</span>
                <span style={{ color: '#7DD3FC' }}>Value: {featuredPlayer.marketValue}</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ background: '#141C2F', borderRadius: '16px', padding: '24px', border: '1px solid rgba(255,255,255,0.08)' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TrendingUp size={18} color="#7DD3FC" /> Match Center Spotlight
          </h3>
          {DEMO_MATCHES.slice(0, 1).map(match => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      </div>

      <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '16px' }}>Top Rated Performers</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '40px' }}>
        {DEMO_PLAYERS.map(player => (
          <PlayerCard key={player.id} player={player} />
        ))}
      </div>
    </div>
  );
}