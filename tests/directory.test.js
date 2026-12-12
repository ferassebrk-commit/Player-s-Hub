import test from 'node:test'
import assert from 'node:assert/strict'
import { championships, directory } from '../src/data/directory.js'

test('Les cinq championnats couvrent les quarante fiches',()=>{
  const ids = Object.keys(championships).flatMap(league=>directory({league}).map(p=>p.id))
  assert.equal(ids.length,40)
  assert.equal(new Set(ids).size,40)
})

test('Les filtres du répertoire se combinent avec la recherche',()=>{
  const criteria={country:'Maroc',league:'fra.1',position:'Défenseur',club:'Paris SG',q:'hak'}
  assert.deepEqual(directory(criteria).map(p=>p.name),['Hakimi'])
  assert.deepEqual(directory({...criteria,league:'eng.1'}),[])
  assert.equal(directory({q:'mbappe'})[0].name,'Mbappé')
})
