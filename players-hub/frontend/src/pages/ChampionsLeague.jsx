import React from 'react';
import { DEMO_STANDINGS } from '../data/demoData';
import { Trophy, Globe, Shield } from 'lucide-react';

export default function ChampionsLeague() {
  return (
    <div style={{ padding: '24px', maxWidth: '1400px', margin: '0 auto' }}>
      {/* UCL Branding Header */}
      <div style={{ background: 'linear-gradient(135deg, #0B1120 0%, #141C2F 100%)', borderRadius: '16px', padding: '32px', marginBottom: '32px', border: '1px solid rgba(125, 211, 252, 0.2)', textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(125, 211, 252, 0.1)', color: '#7DD3FC', padding: '6px 16px', borderRadius: '20px', fontSize: '13px', fontWeight: 700, marginBottom: '12px' }}>
          <Trophy size={16} /> UEFA CHAMPIONS LEAGUE 2025/26
        </div>
        <h1 style={{ fontSize: '32px', fontWeight: 800, color: '#F8FAFC', marginBottom: '8px' }}>
          The Peak of European Club Football
        </h1>
        <p style={{ color: '#94A3B8', fontSize: '15px', maxWidth: '600px', margin: '0 auto' }}>
          Explore league phase standings, live match fixtures, and top goalscorers across Europe's elite tournament.
        </p>
      </div>

      {/* Standings Table */}
      <div style={{ background: '#141C2F', borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Shield size={20} color="#B6F36B" />
          <h3 style={{ fontSize: '18px', fontWeight: 700 }}>League Phase Standings</h3>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
            <thead>
              <tr style={{ background: '#10192B', color: '#94A3B8', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <th style={{ padding: '14px 24px' }}>Rank</th>
                <th style={{ padding: '14px 16px' }}>Club</th>
                <th style={{ padding: '14px 16px', textAlign: 'center' }}>PL</th>
                <th style={{ padding: '14px 16px', textAlign: 'center' }}>W</th>
                <th style={{ padding: '14px 16px', textAlign: 'center' }}>D</th>
                <th style={{ padding: '14px 16px', textAlign: 'center' }}>L</th>
                <th style={{ padding: '14px 16px', textAlign: 'center' }}>GD</th>
                <th style={{ padding: '14px 24px', textAlign: 'center' }}>PTS</th>
              </tr>
            </thead>
            <tbody>
              {DEMO_STANDINGS.map((row) => (
                <tr key={row.rank} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <td style={{ padding: '16px 24px', fontWeight: 700, color: row.rank <= 3 ? '#B6F36B' : '#F8FAFC' }}>{row.rank}</td>
                  <td style={{ padding: '16px 16px', display: 'flex', alignItems: 'center', gap: '12px', fontWeight: 600 }}>
                    <img src={row.logo} alt={row.team} style={{ width: '24px', height: '24px', objectFit: 'contain' }} />
                    {row.team}
                  </td>
                  <td style={{ padding: '16px 16px', textAlign: 'center', color: '#94A3B8' }}>{row.played}</td>
                  <td style={{ padding: '16px 16px', textAlign: 'center', color: '#94A3B8' }}>{row.win}</td>
                  <td style={{ padding: '16px 16px', textAlign: 'center', color: '#94A3B8' }}>{row.draw}</td>
                  <td style={{ padding: '16px 16px', textAlign: 'center', color: '#94A3B8' }}>{row.lose}</td>
                  <td style={{ padding: '16px 16px', textAlign: 'center', color: '#7DD3FC' }}>{row.gd}</td>
                  <td style={{ padding: '16px 24px', textAlign: 'center', fontWeight: 800, color: '#B6F36B' }}>{row.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}