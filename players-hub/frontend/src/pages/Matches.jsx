
import React, { useEffect, useState } from 'react';
import { footballService } from '../services/api';
import MatchCard from '../components/common/MatchCard';
import { Search } from 'lucide-react';

export default function Matches() {
  const [filter, setFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMatches = async () => {
      setLoading(true);

      const data = await footballService.getMatches(false);
      setMatches(data);

      setLoading(false);
    };

    loadMatches();
  }, []);

  const filteredMatches = matches.filter(match => {
    const matchesFilter =
      filter === 'ALL' ? true :
      filter === 'LIVE' ? match.status === 'LIVE' :
      filter === 'FINISHED' ? match.status === 'FINISHED' : true;

    const matchesSearch =
      match.homeTeam.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      match.awayTeam.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      match.competition.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <div style={{ padding: '24px', maxWidth: '1400px', margin: '0 auto' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '24px',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>
            Match Center
          </h1>
          <p style={{ color: '#94A3B8' }}>
            Track live scores, upcoming fixtures, and match results across top competitions.
          </p>
        </div>

        <div style={{
          display: 'flex',
          gap: '12px',
          alignItems: 'center',
          flexWrap: 'wrap'
        }}>
          <div style={{
            display: 'flex',
            background: '#141C2F',
            borderRadius: '8px',
            padding: '4px',
            border: '1px solid rgba(255,255,255,0.08)'
          }}>
            {['ALL', 'LIVE', 'FINISHED'].map(tab => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '6px',
                  fontSize: '13px',
                  fontWeight: 600,
                  background: filter === tab ? '#B6F36B' : 'transparent',
                  color: filter === tab ? '#0B1120' : '#94A3B8',
                  cursor: 'pointer',
                  border: 'none'
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          <div style={{ position: 'relative' }}>
            <Search
              size={16}
              color="#94A3B8"
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)'
              }}
            />
            <input
              type="text"
              placeholder="Search team or league..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              style={{
                background: '#141C2F',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '8px',
                padding: '10px 14px 10px 38px',
                color: '#F8FAFC',
                fontSize: '14px',
                outline: 'none',
                width: '240px'
              }}
            />
          </div>
        </div>
      </div>

      {loading ? (
        <p style={{ color: '#94A3B8', textAlign: 'center', padding: '48px' }}>
          Loading matches...
        </p>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
          gap: '20px'
        }}>
          {filteredMatches.length > 0 ? (
            filteredMatches.map(match => (
              <MatchCard key={match.id} match={match} />
            ))
          ) : (
            <div style={{
              gridColumn: '1 / -1',
              textAlign: 'center',
              padding: '48px',
              background: '#141C2F',
              borderRadius: '16px',
              color: '#94A3B8'
            }}>
              No matches found matching your filters.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
