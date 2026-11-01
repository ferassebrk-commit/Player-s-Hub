import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, TrendingUp } from 'lucide-react';

export default function PlayerCard({ player }) {
  if (!player) return null;

  return (
    <div style={{ background: '#141C2F', borderRadius: '16px', padding: '20px', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', transition: 'transform 0.2s ease, border-color 0.2s ease' }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <span style={{ background: 'rgba(182, 243, 107, 0.1)', color: '#B6F36B', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 600 }}>
            {player.position}
          </span>
          <span style={{ fontSize: '13px', color: '#7DD3FC', fontWeight: 600 }}>{player.marketValue}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
          <img src={player.photo} alt={player.name} style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover', background: '#10192B', border: '2px solid rgba(255,255,255,0.1)' }} />
          <div>
            <h4 style={{ fontSize: '18px', fontWeight: 700, color: '#F8FAFC', marginBottom: '4px' }}>{player.name}</h4>
            <p style={{ color: '#94A3B8', fontSize: '13px' }}>{player.club} • {player.nationality}</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', background: '#10192B', padding: '10px', borderRadius: '8px', textAlign: 'center', marginBottom: '16px', border: '1px solid rgba(255,255,255,0.04)' }}>
          <div>
            <span style={{ display: 'block', fontSize: '11px', color: '#94A3B8' }}>Goals</span>
            <span style={{ fontSize: '14px', fontWeight: 700, color: '#B6F36B' }}>{player.goals}</span>
          </div>
          <div>
            <span style={{ display: 'block', fontSize: '11px', color: '#94A3B8' }}>Assists</span>
            <span style={{ fontSize: '14px', fontWeight: 700, color: '#7DD3FC' }}>{player.assists}</span>
          </div>
          <div>
            <span style={{ display: 'block', fontSize: '11px', color: '#94A3B8' }}>Rating</span>
            <span style={{ fontSize: '14px', fontWeight: 700, color: '#F8FAFC' }}>{player.rating}</span>
          </div>
        </div>
      </div>

      <Link 
        to={`/players/${player.id}`}
        style={{ 
          display: 'block', 
          width: '100%', 
          padding: '10px', 
          textAlign: 'center', 
          background: 'rgba(182, 243, 107, 0.1)', 
          color: '#B6F36B', 
          borderRadius: '8px', 
          fontSize: '13px', 
          fontWeight: 600, 
          textDecoration: 'none',
          transition: 'background 0.2s ease'
        }}
      >
        View Full Profile
      </Link>
    </div>
  );
}