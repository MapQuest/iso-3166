import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const LIE: Country = {
  name: 'Liechtenstein',
  e164: 423,
  fips: 'LS',
  alpha2: 'LI',
  alpha3: 'LIE',
  ioc: 'LIE',
  numeric: 438,
  subdivisions: new Map([
    ['01', ['Balzers', Subdivisions.COMMUNE]],
    ['02', ['Eschen', Subdivisions.COMMUNE]],
    ['03', ['Gamprin', Subdivisions.COMMUNE]],
    ['04', ['Mauren', Subdivisions.COMMUNE]],
    ['05', ['Planken', Subdivisions.COMMUNE]],
    ['06', ['Ruggell', Subdivisions.COMMUNE]],
    ['07', ['Schaan', Subdivisions.COMMUNE]],
    ['08', ['Schellenberg', Subdivisions.COMMUNE]],
    ['09', ['Triesen', Subdivisions.COMMUNE]],
    ['10', ['Triesenberg', Subdivisions.COMMUNE]],
    ['11', ['Vaduz', Subdivisions.COMMUNE]],
  ]),
}
