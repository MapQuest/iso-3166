import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const QAT: Country = {
  name: 'Qatar',
  e164: 974,
  fips: 'QA',
  alpha2: 'QA',
  alpha3: 'QAT',
  ioc: 'QAT',
  numeric: 634,
  subdivisions: new Map([
    ['DA', ['Ad Dawḩah', Subdivisions.MUNICIPALITY]],
    ['KH', ['Al Khawr wa adh Dhakhīrah', Subdivisions.MUNICIPALITY]],
    ['MS', ['Ash Shamāl', Subdivisions.MUNICIPALITY]],
    ['RA', ['Ar Rayyān', Subdivisions.MUNICIPALITY]],
    ['SH', ['Ash Shīḩānīyah', Subdivisions.MUNICIPALITY]],
    ['US', ['Umm Şalāl', Subdivisions.MUNICIPALITY]],
    ['WA', ['Al Wakrah', Subdivisions.MUNICIPALITY]],
    ['ZA', ['Az̧ Z̧a‘āyin', Subdivisions.MUNICIPALITY]],
  ]),
}
