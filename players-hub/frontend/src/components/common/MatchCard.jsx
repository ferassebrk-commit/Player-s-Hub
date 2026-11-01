import React from 'react';
import { Trophy } from 'lucide-react';

export default function MatchCard({ match }) {
  if (!match) return null;

  return (
    <div style={{ background: '#10192B', borderRadius: '12px', padding: '16px', border: '1px solid rgba(255,255,255,0.06)' }}>
      {/* Competition & Status Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', fontSize: '12px', color: '#94A3B8' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Trophy size={14} color="#B6F36B" /> {match.competition}
        </span>
        <span style={{ 
          background: match.status === 'LIVE' ? 'rgba(182, 243, 107, 0.15)' : 'rgba(148, 163, 184, 0.1)', 
          color: match.status === 'LIVE' ? '#B6F36B' : '#94A3B8', 
          padding: '2px 8px', 
          borderRadius: '4px', 
          fontWeight: 700 
        }}>
          {match.status} {match.time && `• ${match.time}`}
        </span>
      </div>

      {/* Teams and Scores */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {/* Home Team */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src={match.homeTeam.logo} alt={match.homeTeam.name} style={{ width: '24px', height: '24px', objectFit: 'contain' }} />
            <span style={{ fontSize: '14px', fontWeight: 600, color: '#F8FAFC' }}>{match.homeTeam.name}</span>
          </div>
          <span style={{ fontSize: '16px', fontWeight: 700, color: '#F8FAFC' }}>{match.homeTeam.score ?? '-'}</span>
        </div>

        {/* Away Team */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src={match.awayTeam.logo} alt={match.awayTeam.name} style={{ width: '24px', height: '24px', objectFit: 'contain' }} />
            <span style={{ fontSize: '14px', fontWeight: 600, color: '#F8FAFC' }}>{match.awayTeam.name}</span>
          </div>
          <span style={{ fontSize: '16px', fontWeight: 700, color: '#F8FAFC' }}>{match.awayTeam.score ?? '-'}</span>
        </div>
      </div>
    </div>
  );
}