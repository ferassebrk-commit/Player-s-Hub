import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Globe } from 'lucide-react';

export default function LeagueCard({ league }) {
  if (!league) return null;

  return (
    <div style={{ background: '#141C2F', borderRadius: '16px', padding: '20px', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
          <img src={league.logo || 'https://media.api-sports.io/football/leagues/39.png'} alt={league.name} style={{ width: '56px', height: '56px', objectFit: 'contain', background: '#10192B', padding: '8px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }} />
          <div>
            <h4 style={{ fontSize: '18px', fontWeight: 700, color: '#F8FAFC', marginBottom: '4px' }}>{league.name}</h4>
            <p style={{ color: '#94A3B8', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Globe size={12} /> {league.country || 'International'}
            </p>
          </div>
        </div>
      </div>

      <Link 
        to={`/leagues/${league.id || 39}`}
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
          textDecoration: 'none'
        }}
      >
        View Standings & Fixtures
      </Link>
    </div>
  );
}