import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const GRC: Country = {
  name: 'Greece',
  e164: 30,
  fips: 'GR',
  alpha2: 'GR',
  alpha3: 'GRC',
  ioc: 'GRE',
  numeric: 300,
  subdivisions: new Map([
    ['69', ['Ágion Óros', Subdivisions.SELF_GOVERNED_PART]],
    ['A', ['Anatolikí Makedonía kai Thráki', Subdivisions.ADMINISTRATIVE_REGION]],
    ['B', ['Kentrikí Makedonía', Subdivisions.ADMINISTRATIVE_REGION]],
    ['C', ['Dytikí Makedonía', Subdivisions.ADMINISTRATIVE_REGION]],
    ['D', ['Ípeiros', Subdivisions.ADMINISTRATIVE_REGION]],
    ['E', ['Thessalía', Subdivisions.ADMINISTRATIVE_REGION]],
    ['F', ['Ionía Nísia', Subdivisions.ADMINISTRATIVE_REGION]],
    ['G', ['Dytikí Elláda', Subdivisions.ADMINISTRATIVE_REGION]],
    ['H', ['Stereá Elláda', Subdivisions.ADMINISTRATIVE_REGION]],
    ['I', ['Attikí', Subdivisions.ADMINISTRATIVE_REGION]],
    ['J', ['Pelopónnisos', Subdivisions.ADMINISTRATIVE_REGION]],
    ['K', ['Vóreio Aigaío', Subdivisions.ADMINISTRATIVE_REGION]],
    ['L', ['Nótio Aigaío', Subdivisions.ADMINISTRATIVE_REGION]],
    ['M', ['Kríti', Subdivisions.ADMINISTRATIVE_REGION]],
  ]),
}
