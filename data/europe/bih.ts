import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const BIH: Country = {
  name: 'Bosnia and Herzegovina',
  e164: 387,
  fips: 'BK',
  alpha2: 'BA',
  alpha3: 'BIH',
  ioc: 'BIH',
  numeric: 70,
  subdivisions: new Map([
    ['BIH', ['Federacija Bosne i Hercegovine', Subdivisions.ENTITY]],
    ['BRC', ['Brčko distrikt', Subdivisions.DISTRICT_WITH_SPECIAL_STATUS]],
    ['SRP', ['Republika Srpska', Subdivisions.ENTITY]],
  ]),
}
