import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const SMR: Country = {
  name: 'San Marino',
  e164: 378,
  fips: 'SM',
  alpha2: 'SM',
  alpha3: 'SMR',
  ioc: 'SMR',
  numeric: 674,
  subdivisions: new Map([
    ['01', ['Acquaviva', Subdivisions.MUNICIPALITY]],
    ['02', ['Chiesanuova', Subdivisions.MUNICIPALITY]],
    ['03', ['Domagnano', Subdivisions.MUNICIPALITY]],
    ['04', ['Faetano', Subdivisions.MUNICIPALITY]],
    ['05', ['Fiorentino', Subdivisions.MUNICIPALITY]],
    ['06', ['Borgo Maggiore', Subdivisions.MUNICIPALITY]],
    ['07', ['Città di San Marino', Subdivisions.MUNICIPALITY, { local: 'San Marino' }]],
    ['08', ['Montegiardino', Subdivisions.MUNICIPALITY]],
    ['09', ['Serravalle', Subdivisions.MUNICIPALITY]],
  ]),
}
