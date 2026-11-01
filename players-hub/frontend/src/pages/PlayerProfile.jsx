import React from 'react';
import { useParams } from 'react-router-dom';
import { DEMO_PLAYERS } from '../data/demoData';
import { Trophy, Activity, Calendar, Shield, Award, BarChart2 } from 'lucide-react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

export default function PlayerProfile() {
  const { id } = useParams();
  const player = DEMO_PLAYERS.find(p => p.id === Number(id)) || DEMO_PLAYERS[0];

  return (
    <div style={{ padding: '24px', maxWidth: '1400px', margin: '0 auto' }}>
      {/* Header Banner */}
      <div style={{ background: 'linear-gradient(135deg, #141C2F 0%, #1B2740 100%)', borderRadius: '16px', padding: '32px', marginBottom: '32px', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', gap: '32px', alignItems: 'center', flexWrap: 'wrap' }}>
        <img src={player.photo} alt={player.name} style={{ width: '140px', height: '140px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #B6F36B', background: '#10192B' }} />
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <span style={{ background: 'rgba(182, 243, 107, 0.1)', color: '#B6F36B', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: 600 }}>
              {player.position}
            </span>
            <span style={{ color: '#94A3B8', fontSize: '14px' }}>{player.nationality}</span>
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: 800, color: '#F8FAFC', marginBottom: '8px' }}>{player.fullName}</h1>
          <p style={{ color: '#94A3B8', fontSize: '15px', marginBottom: '16px' }}>Current Club: <strong style={{ color: '#F8FAFC' }}>{player.club}</strong> • Age: {player.age} • Height: {player.height}</p>
          
          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
            <div style={{ background: '#10192B', padding: '10px 16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>
              <span style={{ display: 'block', fontSize: '12px', color: '#94A3B8' }}>Market Value</span>
              <span style={{ fontSize: '18px', fontWeight: 700, color: '#B6F36B' }}>{player.marketValue}</span>
            </div>
            <div style={{ background: '#10192B', padding: '10px 16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>
              <span style={{ display: 'block', fontSize: '12px', color: '#94A3B8' }}>Goals / Assists</span>
              <span style={{ fontSize: '18px', fontWeight: 700, color: '#7DD3FC' }}>{player.goals}G / {player.assists}A</span>
            </div>
            <div style={{ background: '#10192B', padding: '10px 16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>
              <span style={{ display: 'block', fontSize: '12px', color: '#94A3B8' }}>Rating</span>
              <span style={{ fontSize: '18px', fontWeight: 700, color: '#F8FAFC' }}>{player.rating}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Charts & Detailed Statistics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '24px' }}>
        {/* Radar Chart Attributes */}
        <div style={{ background: '#141C2F', borderRadius: '16px', padding: '24px', border: '1px solid rgba(255,255,255,0.08)' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BarChart2 size={18} color="#B6F36B" /> Performance Radar Attributes
          </h3>
          <div style={{ width: '100%', height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={player.radarStats}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" stroke="#94A3B8" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#94A3B8" />
                <Radar name={player.name} dataKey="A" stroke="#B6F36B" fill="#B6F36B" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Market Value Evolution */}
        <div style={{ background: '#141C2F', borderRadius: '16px', padding: '24px', border: '1px solid rgba(255,255,255,0.08)' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Activity size={18} color="#7DD3FC" /> Market Value Evolution (€M)
          </h3>
          <div style={{ width: '100%', height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={player.valueEvolution}>
                <XAxis dataKey="year" stroke="#94A3B8" />
                <YAxis stroke="#94A3B8" />
                <Tooltip contentStyle={{ background: '#10192B', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                <Bar dataKey="value" fill="#7DD3FC" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}