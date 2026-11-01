const axios = require('axios');

const API_KEY = process.env.FOOTBALL_API_KEY;
const BASE_URL = 'https://v3.football.api-sports.io';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'x-apisports-key': API_KEY || ''
  }
});

const isApiConfigured = () => {
  return Boolean(API_KEY && API_KEY !== 'your_api_football_key_here');
};

module.exports = {
  api,
  isApiConfigured
};