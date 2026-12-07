import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const ISR: Country = {
  name: 'Israel',
  e164: 972,
  fips: 'IS',
  alpha2: 'IL',
  alpha3: 'ISR',
  ioc: 'ISR',
  numeric: 376,
  subdivisions: new Map([
    ['D', ['Al Janūbī', Subdivisions.DISTRICT, { local: 'Southern', aliases: ['Southern District'] }]],
    ['HA', ['Ḩayfā', Subdivisions.DISTRICT, { local: 'Haifa', 'he-Latn': 'H̱efa' }]],
    ['JM', ['Al Quds', Subdivisions.DISTRICT, { local: 'Jerusalem' }]],
    ['M', ['Al Awsaţ', Subdivisions.DISTRICT, { local: 'Central', aliases: ['Central District'] }]],
    ['TA', ['Tall Abīb', Subdivisions.DISTRICT, { local: 'Tell Abīb', he: 'Tel Aviv' }]],
    ['Z', ['Ash Shamālī', Subdivisions.DISTRICT, { local: 'Northern', aliases: ['Northern District'] }]],
  ]),
}
