export const playerPath = player => '/players/' + player.name.normalize('NFD')
  .replace(/\p{M}/gu, '').toLowerCase().replaceAll(' ', '-')

export function age(birth, today = new Date()) {
  const [year, month, day] = birth.split('-').map(Number)
  const beforeBirthday = (today.getMonth()+1)*100 + today.getDate() < month*100 + day
  return today.getFullYear() - year - Number(beforeBirthday)
}

export const countries = {
  Spain:'Espagne', England:'Angleterre', Brazil:'Brésil', Netherlands:'Pays-Bas',
  Argentina:'Argentine', Egypt:'Égypte', Belgium:'Belgique', Germany:'Allemagne',
  Switzerland:'Suisse', Italy:'Italie', Guinea:'Guinée', Morocco:'Maroc',
}
