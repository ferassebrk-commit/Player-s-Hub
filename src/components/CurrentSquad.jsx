
import { useEffect, useState } from "react";
import { getSquad } from "../assets/services/playersService";

const teams = [
  { id: 33, name: "Manchester United" },
  { id: 541, name: "Real Madrid" },
  { id: 529, name: "Barcelona" },
  { id: 40, name: "Liverpool" },
  { id: 50, name: "Manchester City" },
  { id: 49, name: "Chelsea" },
  { id: 42, name: "Arsenal" },
  { id: 85, name: "Paris Saint-Germain" },
  { id: 157, name: "Bayern Munich" }
];

function CurrentSquad() {
  const [selectedTeam, setSelectedTeam] = useState("541");
  const [players, setPlayers] = useState([]);
  const [team, setTeam] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadSquad() {
      setLoading(true);
      setError("");
      setPlayers([]);
      setTeam(null);

      try {
        const result = await getSquad(Number(selectedTeam));
        const squadData = result.data?.[0];

        if (!squadData) {
          throw new Error("Aucune équipe trouvée.");
        }

        setTeam(squadData.team);
        setPlayers(squadData.players || []);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadSquad();
  }, [selectedTeam]);

  return (
    <section className="current-squad">

      <div className="squad-header">
        <div>
          <h2>Current Squad</h2>
          <p>Latest available squad data</p>
        </div>

        <select
          className="team-select"
          value={selectedTeam}
          onChange={(e) => setSelectedTeam(e.target.value)}
        >
          {teams.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </div>

      {team && (
        <div className="squad-team">
          <img src={team.logo} alt={team.name} />
          <strong>{team.name}</strong>
          <span>{players.length} Players</span>
        </div>
      )}

      {loading && (
        <p className="squad-message">Loading players...</p>
      )}

      {error && (
        <p className="error-message">{error}</p>
      )}

      {!loading && !error && players.length === 0 && (
        <p className="squad-message">No players found.</p>
      )}

      {!loading && !error && players.length > 0 && (
        <div className="squad-grid">
          {players.map((player) => (
            <div className="squad-player-card" key={player.id}>

              <div className="player-photo">
                <img
                  src={player.photo}
                  alt={player.name}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <span className="player-number">
                  #{player.number ?? "-"}
                </span>
              </div>

              <div className="squad-player-info">
                <h3>{player.name}</h3>
                <p>{player.position}</p>
                <span>{player.age ?? "-"} years</span>
              </div>

            </div>
          ))}
        </div>
      )}

    </section>
  );
}

export default CurrentSquad;
