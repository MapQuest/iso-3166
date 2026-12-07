import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const ARE: Country = {
  name: 'United Arab Emirates',
  e164: 971,
  fips: 'AE',
  alpha2: 'AE',
  alpha3: 'ARE',
  ioc: 'UAE',
  numeric: 784,
  subdivisions: new Map([
    ['AJ', ['‘Ajmān', Subdivisions.EMIRATE]],
    ['AZ', ['Abū Z̧aby', Subdivisions.EMIRATE, { local: 'Abu Dhabi' }]],
    ['DU', ['Dubayy', Subdivisions.EMIRATE, { local: 'Dubai' }]],
    ['FU', ['Al Fujayrah', Subdivisions.EMIRATE, { local: 'Fujairah' }]],
    ['RK', ['Ra’s al Khaymah', Subdivisions.EMIRATE, { local: 'Ras Al Khaimah' }]],
    ['SH', ['Ash Shāriqah', Subdivisions.EMIRATE, { local: 'Sharjah' }]],
    ['UQ', ['Umm al Qaywayn', Subdivisions.EMIRATE, { local: 'Umm Al Quwain' }]],
  ]),
}
