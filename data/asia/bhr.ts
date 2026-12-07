import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const BHR: Country = {
  name: 'Bahrain',
  e164: 973,
  fips: 'BA',
  alpha2: 'BH',
  alpha3: 'BHR',
  ioc: 'BRN',
  numeric: 48,
  subdivisions: new Map([
    ['13', ['Al ‘Āşimah', Subdivisions.GOVERNORATE, { ar: 'Al Manāmah' }]],
    ['14', ['Al Janūbīyah', Subdivisions.GOVERNORATE]],
    ['15', ['Al Muḩarraq', Subdivisions.GOVERNORATE]],
    ['17', ['Ash Shamālīyah', Subdivisions.GOVERNORATE]],
  ]),
}
