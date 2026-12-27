// Generates src/data/globe-points.json: evenly spaced points that fall on land.
import { readFileSync, writeFileSync } from 'node:fs'
import { feature } from 'topojson-client'
import { geoContains } from 'd3-geo'

const topo = JSON.parse(readFileSync('node_modules/world-atlas/land-110m.json', 'utf8'))
const land = feature(topo, topo.objects.land)
const N = 9000
const out = []
for (let i = 0; i < N; i++) {
  const y = 1 - (2 * (i + 0.5)) / N
  const lat = (Math.asin(y) * 180) / Math.PI
  const lon = (((i * 137.50776405) % 360) + 360) % 360 - 180
  if (lat > -60 && geoContains(land, [lon, lat])) out.push(Math.round(lon * 10), Math.round(lat * 10))
}
writeFileSync('src/data/globe-points.json', JSON.stringify(out))
console.log(out.length / 2, 'land points')
