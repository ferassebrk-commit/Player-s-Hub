import React from 'react';
import { DEMO_PLAYERS } from '../data/demoData';
import PlayerCard from '../components/common/PlayerCard';

export default function Players() {
  return (
    <div style={{ padding: '24px', maxWidth: '1400px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>Players Directory</h1>
      <p style={{ color: '#94A3B8', marginBottom: '24px' }}>Explore professional football player statistics and market values.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        {DEMO_PLAYERS.map(player => <PlayerCard key={player.id} player={player} />)}
      </div>
    </div>
  );
}