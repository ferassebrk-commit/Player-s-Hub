import React from 'react';
import { useParams } from 'react-router-dom';

export default function LeagueDetails() {
  const { id } = useParams();
  return (
    <div style={{ padding: '24px', maxWidth: '1400px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>League Standings & Fixtures</h1>
      <p style={{ color: '#94A3B8' }}>League overview for competition ID: {id}</p>
    </div>
  );
}