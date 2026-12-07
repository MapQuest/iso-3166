import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const OMN: Country = {
  name: 'Oman',
  e164: 968,
  fips: 'MU',
  alpha2: 'OM',
  alpha3: 'OMN',
  ioc: 'OMA',
  numeric: 512,
  subdivisions: new Map([
    ['BJ', ['Janūb al Bāţinah', Subdivisions.GOVERNORATE]],
    ['BS', ['Shamāl al Bāţinah', Subdivisions.GOVERNORATE]],
    ['BU', ['Al Buraymī', Subdivisions.GOVERNORATE]],
    ['DA', ['Ad Dākhilīyah', Subdivisions.GOVERNORATE]],
    ['MA', ['Masqaţ', Subdivisions.GOVERNORATE, { local: 'Muscat' }]],
    ['MU', ['Musandam', Subdivisions.GOVERNORATE]],
    ['SJ', ['Janūb ash Sharqīyah', Subdivisions.GOVERNORATE]],
    ['SS', ['Shamāl ash Sharqīyah', Subdivisions.GOVERNORATE]],
    ['WU', ['Al Wusţá', Subdivisions.GOVERNORATE]],
    ['ZA', ['Az̧ Z̧āhirah', Subdivisions.GOVERNORATE]],
    ['ZU', ['Z̧ufār', Subdivisions.GOVERNORATE, { local: 'Dhofar' }]],
  ]),
}
