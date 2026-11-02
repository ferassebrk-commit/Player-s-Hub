
import axios from 'axios';
import { DEMO_PLAYERS, DEMO_MATCHES } from '../data/demoData';

const API_BASE_URL = 'http://localhost:3000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Convert API-Football fixture to our app format
const normalizeMatch = (item) => {
  const statusCode = item.fixture.status.short;

  const liveStatuses = ['1H', 'HT', '2H', 'ET', 'BT', 'P'];
  const finishedStatuses = ['FT', 'AET', 'PEN'];

  let status = 'UPCOMING';

  if (liveStatuses.includes(statusCode)) {
    status = 'LIVE';
  } else if (finishedStatuses.includes(statusCode)) {
    status = 'FINISHED';
  }

  return {
    id: item.fixture.id,
    competition: item.league.name,
    competitionLogo: item.league.logo,
    status,
    time: item.fixture.status.elapsed
      ? `${item.fixture.status.elapsed}'`
      : statusCode === 'FT' ? 'FT' : '',
    homeTeam: {
      name: item.teams.home.name,
      logo: item.teams.home.logo,
      score: item.goals.home,
    },
    awayTeam: {
      name: item.teams.away.name,
      logo: item.teams.away.logo,
      score: item.goals.away,
    },
    venue: item.fixture.venue?.name || 'Unknown venue',
  };
};

const extractData = (response) => {
  if (!response.data.success) {
    throw new Error(response.data.message || 'API request failed');
  }

  return response.data.data;
};

export const footballService = {
  async getMatches(isDemoMode = false) {
    if (isDemoMode) return DEMO_MATCHES;

    try {
      const response = await apiClient.get('/matches');
      const matches = extractData(response);

      return matches.map(normalizeMatch);
    } catch (error) {
      console.warn('Matches API error:', error);
      return DEMO_MATCHES;
    }
  },

  async getPlayers(isDemoMode = false) {
    if (isDemoMode) return DEMO_PLAYERS;

    try {
      const response = await apiClient.get('/players');
      return extractData(response);
    } catch (error) {
      console.warn('Players API error:', error);
      return DEMO_PLAYERS;
    }
  },

  async getPlayerById(id, isDemoMode = false) {
    if (isDemoMode) {
      return DEMO_PLAYERS.find(p => p.id == id) || null;
    }

    const players = await this.getPlayers(false);

    return players.find(
      player => player.player?.id == id || player.id == id
    ) || null;
  },

  async getStandings(leagueId = 39, isDemoMode = false) {
    if (isDemoMode) {
      return {
        league: 'Premier League',
        standings: [],
      };
    }

    try {
      const response = await apiClient.get(`/leagues/${leagueId}/standings`);
      return extractData(response);
    } catch (error) {
      console.warn('Standings API error:', error);
      return null;
    }
  },
};
cd backend
npm run dev