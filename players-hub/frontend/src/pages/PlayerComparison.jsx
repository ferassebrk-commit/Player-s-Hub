import React, { useState } from 'react';
import { DEMO_PLAYERS } from '../data/demoData';
import { Shield, Award, Zap } from 'lucide-react';

export default function PlayerComparison() {
  const [playerA, setPlayerA] = useState(DEMO_PLAYERS[0]);
  const [playerB, setPlayerB] = useState(DEMO_PLAYERS[1]);

  return (
    <div style={{ padding: '24px', maxWidth: '1400px', margin: '0 auto' }}>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>Player Comparison Tool</h1>
        <p style={{ color: '#94A3B8' }}>Compare head-to-head statistics, market values, and performance attributes side-by-side.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
        {/* Player A Selection Header */}
        <div style={{ background: '#141C2F', borderRadius: '16px', padding: '20px', display: 'flex', alignItems: 'center', gap: '16px', border: '1px solid rgba(255,255,255,0.08)' }}>
          <img src={playerA.photo} alt={playerA.name} style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover' }} />
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: 700 }}>{playerA.name}</h3>
            <p style={{ color: '#94A3B8', fontSize: '13px' }}>{playerA.club} • {playerA.position}</p>
          </div>
        </div>

        {/* Player B Selection Header */}
        <div style={{ background: '#141C2F', borderRadius: '16px', padding: '20px', display: 'flex', alignItems: 'center', gap: '16px', border: '1px solid rgba(255,255,255,0.08)' }}>
          <img src={playerB.photo} alt={playerB.name} style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover' }} />
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: 700 }}>{playerB.name}</h3>
            <p style={{ color: '#94A3B8', fontSize: '13px' }}>{playerB.club} • {playerB.position}</p>
          </div>
        </div>
      </div>

      {/* Comparison Metrics Table */}
      <div style={{ background: '#141C2F', borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ padding: '16px 24px', borderBottom: '1px solid rgba(255,255,255,0.08)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Zap size={18} color="#B6F36B" /> Statistical Breakdown
        </div>
        {[
          { label: 'Goals', valA: playerA.goals, valB: playerB.goals },
          { label: 'Assists', valA: playerA.assists, valB: playerB.assists },
          { label: 'Appearances', valA: playerA.appearances, valB: playerB.appearances },
          { label: 'Market Value', valA: playerA.marketValue, valB: playerB.marketValue },
          { label: 'Passing Accuracy', valA: playerA.passingAccuracy, valB: playerB.passingAccuracy }
        ].map((metric, idx) => (
          <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', padding: '16px 24px', borderBottom: '1px solid rgba(255,255,255,0.04)', textAlign: 'center', alignItems: 'center' }}>
            <div style={{ fontWeight: 600, color: metric.valA >= metric.valB ? '#B6F36B' : '#F8FAFC' }}>{metric.valA}</div>
            <div style={{ color: '#94A3B8', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{metric.label}</div>
            <div style={{ fontWeight: 600, color: metric.valB >= metric.valA ? '#B6F36B' : '#F8FAFC' }}>{metric.valB}</div>
          </div>
        ))}
      </div>
    </div>
  );
}