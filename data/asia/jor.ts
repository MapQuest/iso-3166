import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const JOR: Country = {
  name: 'Jordan',
  e164: 962,
  fips: 'JO',
  alpha2: 'JO',
  alpha3: 'JOR',
  ioc: 'JOR',
  numeric: 400,
  subdivisions: new Map([
    ['AJ', ['‘Ajlūn', Subdivisions.GOVERNORATE]],
    ['AM', ['Al ‘A̅şimah', Subdivisions.GOVERNORATE, { local: '‘Ammān' }]],
    ['AQ', ['Al ‘Aqabah', Subdivisions.GOVERNORATE, { local: 'Aqaba' }]],
    ['AT', ['Aţ Ţafīlah', Subdivisions.GOVERNORATE]],
    ['AZ', ['Az Zarqā’', Subdivisions.GOVERNORATE]],
    ['BA', ['Al Balqā’', Subdivisions.GOVERNORATE]],
    ['IR', ['Irbid', Subdivisions.GOVERNORATE]],
    ['JA', ['Jarash', Subdivisions.GOVERNORATE]],
    ['KA', ['Al Karak', Subdivisions.GOVERNORATE]],
    ['MA', ['Al Mafraq', Subdivisions.GOVERNORATE]],
    ['MD', ['Mādabā', Subdivisions.GOVERNORATE]],
    ['MN', ['Ma‘ān', Subdivisions.GOVERNORATE]],
  ]),
}
