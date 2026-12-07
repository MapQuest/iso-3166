import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const DNK: Country = {
  name: 'Denmark',
  e164: 45,
  fips: 'DA',
  alpha2: 'DK',
  alpha3: 'DNK',
  ioc: 'DEN',
  numeric: 208,
  subdivisions: new Map([
    ['81', ['Nordjylland', Subdivisions.REGION]],
    ['82', ['Midtjylland', Subdivisions.REGION]],
    ['83', ['Syddanmark', Subdivisions.REGION]],
    ['84', ['Hovedstaden', Subdivisions.REGION]],
    ['85', ['Sjælland', Subdivisions.REGION]],
  ]),
}
