import { players, demoRound } from './demo.js'
import { points, starting } from './fantasy.js'

// Independent scenarios for the presentation. Day 1 is shared with Fantasy.
function scenario(events) {
  return Object.fromEntries(players.map(({ id, name }) => [
    id, { played: true, ...events[name] },
  ]))
}

export const weeks = [
  demoRound,
  scenario({
    Alisson:{ clean:true, saves:7 }, Neuer:{ saves:5 },
    Hakimi:{ clean:true, assists:1 }, 'Van Dijk':{ clean:true },
    Saliba:{ clean:true }, Davies:{ assists:1 },
    Pedri:{ goals:1 }, Bellingham:{ assists:2 }, Rice:{ assists:1 },
    Salah:{ goals:2, assists:1 }, Kane:{ goals:1 }, Leão:{ goals:1, assists:1 },
  }),
  scenario({
    Courtois:{ clean:true, saves:6 }, Sommer:{ clean:true, saves:3 },
    'Rüdiger':{ clean:true }, 'Koundé':{ assists:1 }, Bastoni:{ clean:true },
    Hakimi:{ goals:1 }, Musiala:{ goals:1, assists:1 },
    Bellingham:{ goals:2, assists:1 }, Vitinha:{ assists:2 },
    'Mbappé':{ goals:2 }, Yamal:{ assists:2 }, 'Martínez':{ goals:1 },
  }),
]

export function weeklyEleven(events) {
  const ranked = players.filter(p => events[p.id]?.played)
    .map(p => ({ ...p, score:points(p.role, events[p.id]) }))
    .sort((a,b) => b.score-a.score || a.name.localeCompare(b.name,'fr'))
  const lineup = starting(ranked)
  const star = ranked[0]
  return { lineup, star, total:lineup.reduce((sum,p) => sum+p.score,0) }
}
