import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const NZL: Country = {
  name: 'New Zealand',
  names: { mi: 'Aotearoa' },
  e164: 64,
  fips: 'NZ',
  alpha2: 'NZ',
  alpha3: 'NZL',
  ioc: 'NZL',
  numeric: 554,
  undp: 'NZL',
  subdivisions: new Map([
    ['AUK', ['Auckland', Subdivisions.REGION]],
    ['BOP', ['Bay of Plenty', Subdivisions.REGION]],
    ['CAN', ['Canterbury', Subdivisions.REGION]],
    ['GIS', ['Gisborne', Subdivisions.REGION, { aliases: ['Gisborne District'] }]],
    ['HKB', ['Hawke\'s Bay', Subdivisions.REGION]],
    ['MBH', ['Marlborough', Subdivisions.REGION, { aliases: ['Marlborough District'] }]],
    ['MWT', ['Manawatū-Whanganui', Subdivisions.REGION, { aliases: ['Manawatu-Wanganui'] }]],
    ['NSN', ['Nelson', Subdivisions.REGION, { aliases: ['Nelson City'] }]],
    ['NTL', ['Northland', Subdivisions.REGION]],
    ['OTA', ['Otago', Subdivisions.REGION]],
    ['STL', ['Southland', Subdivisions.REGION]],
    ['TAS', ['Tasman', Subdivisions.REGION, { aliases: ['Tasman District'] }]],
    ['TKI', ['Taranaki', Subdivisions.REGION]],
    ['WGN', ['Greater Wellington', Subdivisions.REGION, { aliases: ['Wellington'] }]],
    ['WKO', ['Waikato', Subdivisions.REGION]],
    ['WTC', ['West Coast', Subdivisions.REGION]],
    ['CIT', ['Chatham Islands Territory', Subdivisions.SPECIAL_ISLAND_AUTHORITY]],
  ]),
}
