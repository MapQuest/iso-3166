import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const SVK: Country = {
  name: 'Slovakia',
  e164: 421,
  fips: 'LO',
  alpha2: 'SK',
  alpha3: 'SVK',
  ioc: 'SVK',
  numeric: 703,
  subdivisions: new Map([
    ['BC', ['Banskobystrický kraj', Subdivisions.REGION]],
    ['BL', ['Bratislavský kraj', Subdivisions.REGION]],
    ['KI', ['Košický kraj', Subdivisions.REGION]],
    ['NI', ['Nitriansky kraj', Subdivisions.REGION]],
    ['PV', ['Prešovský kraj', Subdivisions.REGION]],
    ['TA', ['Trnavský kraj', Subdivisions.REGION]],
    ['TC', ['Trenčiansky kraj', Subdivisions.REGION]],
    ['ZI', ['Žilinský kraj', Subdivisions.REGION]],
  ]),
}
