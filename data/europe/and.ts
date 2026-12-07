import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const AND: Country = {
  name: 'Andorra',
  e164: 376,
  fips: 'AN',
  alpha2: 'AD',
  alpha3: 'AND',
  ioc: 'AND',
  numeric: 20,
  subdivisions: new Map([
    ['02', ['Canillo', Subdivisions.PARISH]],
    ['03', ['Encamp', Subdivisions.PARISH]],
    ['04', ['La Massana', Subdivisions.PARISH]],
    ['05', ['Ordino', Subdivisions.PARISH]],
    ['06', ['Sant Julià de Lòria', Subdivisions.PARISH]],
    ['07', ['Andorra la Vella', Subdivisions.PARISH]],
    ['08', ['Escaldes-Engordany', Subdivisions.PARISH]],
  ]),
}
