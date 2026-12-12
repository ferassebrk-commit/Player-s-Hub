$ErrorActionPreference='Stop'
$tables=Get-Content src/data/tables.json -Raw | ConvertFrom-Json -AsHashtable
$teams=foreach($code in $tables.Keys){
  foreach($row in $tables[$code]){[pscustomobject]@{code=$code;id=$row.id}}
}
$teams += [pscustomobject]@{code='por.1';id=437},[pscustomobject]@{code='aut.1';id=519}
$result=$teams | ForEach-Object -Parallel {
  $ErrorActionPreference='Stop'
  $id=$_.id
  $base="https://site.api.espn.com/apis/site/v2/sports/soccer/$($_.code)/teams/$id"
  $r=Invoke-RestMethod "$base/roster?season=2024" -TimeoutSec 20 -MaximumRetryCount 1
  $s=Invoke-RestMethod "$base/schedule?season=2024" -TimeoutSec 20 -MaximumRetryCount 1
  $venues=foreach($game in $s.events){
    $c=$game.competitions[0]
    if(($c.competitors | Where-Object homeAway -eq home).id -eq $id -and $c.venue.fullName){$c.venue}
  }
  $venue=($venues | Group-Object fullName | Sort-Object Count -Descending | Select-Object -First 1).Group | Select-Object -First 1
  $players=foreach($p in $r.athletes){
    if($p.displayName){[ordered]@{id=[int]$p.id;name=$p.displayName;role=$p.position.abbreviation}}
  }
  [pscustomobject]@{id=$id;name=$r.team.displayName;stadium=$venue.fullName;city=$venue.address.city;players=@($players)}
} -ThrottleLimit 4
if($result.Count -ne $teams.Count){throw "Incomplete import"}
$result | Sort-Object id | ConvertTo-Json -Depth 5 -Compress | Set-Content src/data/clubs.json -Encoding utf8
