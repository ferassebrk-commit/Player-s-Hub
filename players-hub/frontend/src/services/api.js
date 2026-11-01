import axios from 'axios';
import { DEMO_PLAYERS, DEMO_MATCHES } from '../data/demoData';

// URL de votre backend Express (ex: http://localhost:3000/api)
const API_BASE_URL = 'http://localhost:3000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Service unifié : bascule automatiquement sur les données démo si l'API échoue ou si le mode démo est activé
export const footballService = {
  // Récupérer les matchs en direct ou du jour
  async getMatches(isDemoMode = true) {
    if (isDemoMode) return DEMO_MATCHES;
    try {
      const response = await apiClient.get('/matches');
      return response.data;
    } catch (error) {
      console.warn('API error, falling back to demo matches:', error);
      return DEMO_MATCHES;
    }
  },

  // Récupérer la liste des joueurs / top scores
  async getPlayers(isDemoMode = true) {
    if (isDemoMode) return DEMO_PLAYERS;
    try {
      const response = await apiClient.get('/players');
      return response.data;
    } catch (error) {
      console.warn('API error, falling back to demo players:', error);
      return DEMO_PLAYERS;
    }
  },

  // Récupérer les détails d'un joueur spécifique
  async getPlayerById(id, isDemoMode = true) {
    if (isDemoMode) {
      return DEMO_PLAYERS.find(p => p.id == id) || DEMO_PLAYERS[0];
    }
    try {
      const response = await apiClient.get(`/players/${id}`);
      return response.data;
    } catch (error) {
      console.warn('API error, falling back to demo player:', error);
      return DEMO_PLAYERS[0];
    }
  },

  // Récupérer le classement d'une ligue (ex: Premier League ID 39)
  async getStandings(leagueId = 39, isDemoMode = true) {
    if (isDemoMode) {
      // Données de secours ou simulées pour la démo
      return { league: 'Premier League', standings: [] };
    }
    try {
      const response = await apiClient.get(`/leagues/${leagueId}/standings`);
      return response.data;
    } catch (error) {
      console.warn('API error fetching standings:', error);
      return null;
    }
  }
};