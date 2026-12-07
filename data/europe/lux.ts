import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const LUX: Country = {
  name: 'Luxembourg',
  e164: 352,
  fips: 'LU',
  alpha2: 'LU',
  alpha3: 'LUX',
  ioc: 'LUX',
  numeric: 442,
  subdivisions: new Map([
    ['CA', ['Capellen', Subdivisions.CANTON]],
    ['CL', ['Clervaux', Subdivisions.CANTON]],
    ['DI', ['Diekirch', Subdivisions.CANTON]],
    ['EC', ['Echternach', Subdivisions.CANTON]],
    ['ES', ['Esch-sur-Alzette', Subdivisions.CANTON]],
    ['GR', ['Grevenmacher', Subdivisions.CANTON]],
    ['LU', ['Luxembourg', Subdivisions.CANTON]],
    ['ME', ['Mersch', Subdivisions.CANTON]],
    ['RD', ['Redange', Subdivisions.CANTON]],
    ['RM', ['Remich', Subdivisions.CANTON]],
    ['VD', ['Vianden', Subdivisions.CANTON]],
    ['WI', ['Wiltz', Subdivisions.CANTON]],
  ]),
}
