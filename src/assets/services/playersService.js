
const API_URL = "http://localhost:3000";

// Get current squad
export async function getSquad(team = 541) {
  const response = await fetch(
    `${API_URL}/api/squad?team=${team}`
  );

  if (!response.ok) {
    throw new Error("Erreur lors du chargement du squad");
  }

  return await response.json();
}

// Get players statistics by season
export async function getPlayers(team = 541, season = 2024, page = 1) {
  const response = await fetch(
    `${API_URL}/api/players?team=${team}&season=${season}&page=${page}`
  );

  if (!response.ok) {
    throw new Error("Erreur lors du chargement des joueurs");
  }

  return await response.json();
}
