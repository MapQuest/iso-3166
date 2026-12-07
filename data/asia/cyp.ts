import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const CYP: Country = {
  name: 'Cyprus',
  e164: 357,
  fips: 'CY',
  alpha2: 'CY',
  alpha3: 'CYP',
  ioc: 'CYP',
  numeric: 196,
  subdivisions: new Map([
    ['01', ['Lefkosia', Subdivisions.DISTRICT, { tr: 'Lefkoşa' }]],
    ['02', ['Lemesos', Subdivisions.DISTRICT]],
    ['03', ['Larnaka', Subdivisions.DISTRICT]],
    ['04', ['Ammochostos', Subdivisions.DISTRICT]],
    ['05', ['Pafos', Subdivisions.DISTRICT, { tr: 'Baf' }]],
    ['06', ['Keryneia', Subdivisions.DISTRICT, { tr: 'Girne' }]],
  ]),
}
