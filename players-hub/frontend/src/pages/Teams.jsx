import React from 'react';
import TeamCard from '../components/common/TeamCard';

export default function Teams() {
  return (
    <div style={{ padding: '24px', maxWidth: '1400px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>Clubs & Teams</h1>
      <p style={{ color: '#94A3B8', marginBottom: '24px' }}>Explore elite clubs, rosters, and team analytics.</p>
      <div style={{ color: '#94A3B8' }}>Teams directory loaded successfully in demo mode.</div>
    </div>
  );
}