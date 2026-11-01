import React from 'react';
import { useParams } from 'react-router-dom';

export default function MatchDetails() {
  const { id } = useParams();
  return (
    <div style={{ padding: '24px', maxWidth: '1400px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>Match Center Details</h1>
      <p style={{ color: '#94A3B8' }}>Live stats, match events, and lineups for match ID: {id}</p>
    </div>
  );
}