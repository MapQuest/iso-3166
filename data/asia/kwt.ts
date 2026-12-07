import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const KWT: Country = {
  name: 'Kuwait',
  e164: 965,
  fips: 'KU',
  alpha2: 'KW',
  alpha3: 'KWT',
  ioc: 'KUW',
  numeric: 414,
  subdivisions: new Map([
    ['AH', ['Al Aḩmadī', Subdivisions.GOVERNORATE]],
    ['FA', ['Al Farwānīyah', Subdivisions.GOVERNORATE]],
    ['HA', ['Ḩawallī', Subdivisions.GOVERNORATE]],
    ['JA', ['Al Jahrā’', Subdivisions.GOVERNORATE]],
    ['KU', ['Al ‘Āşimah', Subdivisions.GOVERNORATE, { local: 'Al Kuwayt' }]],
    ['MU', ['Mubārak al Kabīr', Subdivisions.GOVERNORATE]],
  ]),
}
