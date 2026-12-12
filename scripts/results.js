import { readFileSync, writeFileSync } from 'node:fs'
import tables from '../src/data/tables.json' with {type:'json'}

// Map the sorted club names in the frozen OpenFootball files to ESPN ranks.
const mapping = {
  en:['eng.1',9,2,6,10,8,4,12,13,11,19,18,1,3,15,5,7,20,17,14,16],
  es:['esp.1',4,9,18,3,15,1,13,16,8,7,14,10,6,2,11,20,17,19,12,5],
  it:['ita.1',8,20,6,5,3,9,15,10,18,2,13,14,4,16,7,1,11,12,17,19],
  de:['ger.1',16,13,6,2,4,10,3,12,1,14,17,7,5,8,15,9,18,11],
  fr:['fra.1',11,14,3,17,13,15,5,18,4,2,6,1,8,7,9,16,12,10],
}
// ESPN schedule: the ten missing scores in Serie A, matchday 38.
const finals = {105:[2,3],114:[2,0],112:[0,1],103:[2,0],2572:[0,2],107:[1,3],118:[2,3],239:[0,2],17530:[2,3],2574:[1,2]}
const teams = new Map()
const games=[]
for(const [key,[code,...ranks]] of Object.entries(mapping)){
  const data=JSON.parse(readFileSync('src/data/'+key+'.1.json','utf8'))
  const names=[...new Set(data.map(m=>m.team1))].sort((a,b)=>a.localeCompare(b,'en'))
  names.forEach((name,i)=>teams.set(name,tables[code][ranks[i]-1].id))
  for(const m of data){
    const home=teams.get(m.team1), away=teams.get(m.team2)
    const score=m.score.ft ?? (key==='it' && m.round==='Matchday 38' && finals[home])
    if(!home || !away || !score) throw Error(JSON.stringify(m))
    games.push([code,m.date,Number(m.round.split(' ')[1]),home,away,...score])
  }
}
const phases={'Round of 16':'Huitièmes',Quarterfinals:'Quarts',Semifinals:'Demi-finales',Final:'Finale'}
const aliases={'FC Porto':437,'SK Rapid Wien':519,'Rapid Wien':519,'Lazio Roma':'SS Lazio','Real Betis':'Real Betis Balompié','Tottenham Hotspur':'Tottenham Hotspur FC','Manchester United':'Manchester United FC'}
function club(name){
  const key=aliases[name] ?? name
  return teams.get(key) ?? key
}
for(const key of ['cl','el','conf']){
  let stage,date,count=0
  for(const raw of readFileSync('src/data/'+key+'.txt','utf8').split('\n')){
    const line=raw.trim()
    if(line.startsWith('▪')) stage=line.slice(2).replace('Finals, ','')
    if(/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) /.test(line)){
      const [,month,day]=line.split(' ')
      date=new Date(month+' '+day+' '+(/Sep|Oct|Nov|Dec/.test(month)?2024:2025)+' UTC').toISOString().slice(0,10)
    }
    if(!line.includes(' v ')) continue
    const match=line.match(/^(?:\d+:\d+\s+)?(.+?) \(\w+\)\s+v (.+?) \(\w+\)\s+(?:(\d+-\d+) pen\. )?(\d+)-(\d+)/)
    if(!match) throw Error(line)
    const [,home,away,pens,gf,ga]=match
    const round=stage.startsWith('League') ? 1+Math.floor(count++/18) : stage.startsWith('Playoffs') ? 'Barrages' : phases[stage]
    if(!round) throw Error(stage)
    games.push([key,date,round,club(home),club(away),+gf,+ga,...(pens?[pens]:line.includes('a.e.t.')?['ap']:[])])
  }
}
writeFileSync('src/data/results.json',JSON.stringify(games.sort((a,b)=>b[1].localeCompare(a[1]))))
