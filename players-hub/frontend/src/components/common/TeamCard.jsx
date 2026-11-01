import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Globe } from 'lucide-react';

export default function TeamCard({ team }) {
  if (!team) return null;

  return (
    <div style={{ background: '#141C2F', borderRadius: '16px', padding: '20px', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
          <img src={team.logo || 'https://media.api-sports.io/football/teams/541.png'} alt={team.name} style={{ width: '56px', height: '56px', objectFit: 'contain', background: '#10192B', padding: '8px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }} />
          <div>
            <h4 style={{ fontSize: '18px', fontWeight: 700, color: '#F8FAFC', marginBottom: '4px' }}>{team.name}</h4>
            <p style={{ color: '#94A3B8', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Globe size={12} /> {team.country || 'Europe'}
            </p>
          </div>
        </div>
      </div>

      <Link 
        to={`/teams/${team.id || 1}`}
        style={{ 
          display: 'block', 
          width: '100%', 
          padding: '10px', 
          textAlign: 'center', 
          background: 'rgba(125, 211, 252, 0.1)', 
          color: '#7DD3FC', 
          borderRadius: '8px', 
          fontSize: '13px', 
          fontWeight: 600, 
          textDecoration: 'none'
        }}
      >
        View Team Profile
      </Link>
    </div>
  );
}