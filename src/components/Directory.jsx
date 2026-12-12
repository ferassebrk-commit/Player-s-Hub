import { Link, useSearchParams } from 'react-router-dom'
import { championships, directory, options } from '../data/directory'
import { playerPath } from '../data/profile'
import tables from '../data/tables.json'
import { weeklyEleven, weeks } from '../data/weekly'
import { Portrait } from './Football'
import './Directory.css'

const labels={league:'Championnat',club:'Club',country:'Nationalité',position:'Poste'}
export function DirectoryFilters({count,rankings}) {
  const [params,setParams]=useSearchParams()
  function update(field,value) {
    const next=new URLSearchParams(params)
    if (value) next.set(field,value)
    else next.delete(field)
    setParams(next,{replace:true})
  }
  return <>
    <div className="directory-filters">
      {(rankings?['league']:Object.keys(labels)).map(field=>
        <label key={field}>{labels[field]}
          <select value={params.get(field) ?? ''} onChange={e=>update(field,e.target.value)}>
            <option value="">Tous les choix</option>
            {(field==='league'?Object.entries(championships):options[field].map(v=>[v,v]))
              .map(([key,value])=><option key={key} value={key}>{value}</option>)}
          </select>
        </label>)}
    </div>
    <div className="demo-head"><span role="status">{count} fiche{count>1?'s':''}{rankings?' · Simulation':''}</span>
      <button onClick={()=>setParams(rankings?{view:'players'}:{})}>Réinitialiser</button>
    </div>
  </>
}

export function Overview() {
  const {star}=weeklyEleven(weeks[0])
  const best=key=>directory({}).sort((a,b)=>b[key]-a[key])[0]
  const highlights=[['Joueur de la semaine',star,'score','pts'],['Buteur',best('goals'),'goals','buts'],
    ['Passeur',best('assists'),'assists','passes']]
  return <>
    <div className="demo-head"><h2>Champions 2024–2025</h2><Link to="/rankings">Classements →</Link></div>
    <div className="champions">
      {Object.entries(championships).map(([code,title])=>{
        const winner=tables[code][0]
        return <Link key={code} className="panel" to={'/rankings?league='+code}>
          <img src={'/clubs/'+winner.id+'.png'} alt=""/>
          <small>{title}</small><strong>{winner.name}</strong><b>{winner.points} pts</b>
        </Link>
      })}
    </div>
    <div className="demo-head"><h2>À la une · Simulation</h2><Link to="/team-of-the-week">Onze type →</Link></div>
    <div className="demo-grid">
      {highlights.map(([title,p,key,unit])=>
        <Link key={title} className="panel player" to={playerPath(p)} state={{from:'Accueil'}}>
          <Portrait player={p}/><small>{title}</small><h3>{p.name}</h3><b>{p[key]} {unit}</b>
        </Link>)}
    </div>
  </>
}
