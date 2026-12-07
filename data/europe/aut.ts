import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const AUT: Country = {
  name: 'Austria',
  e164: 43,
  fips: 'AU',
  alpha2: 'AT',
  alpha3: 'AUT',
  ioc: 'AUT',
  numeric: 40,
  subdivisions: new Map([
    ['1', ['Burgenland', Subdivisions.STATE]],
    ['2', ['Kärnten', Subdivisions.STATE]],
    ['3', ['Niederösterreich', Subdivisions.STATE]],
    ['4', ['Oberösterreich', Subdivisions.STATE]],
    ['5', ['Salzburg', Subdivisions.STATE]],
    ['6', ['Steiermark', Subdivisions.STATE]],
    ['7', ['Tirol', Subdivisions.STATE]],
    ['8', ['Vorarlberg', Subdivisions.STATE]],
    ['9', ['Wien', Subdivisions.STATE]],
  ]),
}
