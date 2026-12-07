import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const LBN: Country = {
  name: 'Lebanon',
  e164: 961,
  fips: 'LE',
  alpha2: 'LB',
  alpha3: 'LBN',
  ioc: 'LIB',
  numeric: 422,
  subdivisions: new Map([
    ['AK', ['‘Akkār', Subdivisions.GOVERNORATE, { aliases: ['Aakkâr'] }]],
    ['AS', ['Ash Shimāl', Subdivisions.GOVERNORATE]],
    ['BA', ['Bayrūt', Subdivisions.GOVERNORATE]],
    ['BH', ['B‘alabak-Al Hirmil', Subdivisions.GOVERNORATE, { en: 'Baalbek-Hermel' }]],
    ['BI', ['Al Biqā‘', Subdivisions.GOVERNORATE]],
    ['JA', ['Al Janūb', Subdivisions.GOVERNORATE]],
    ['JL', ['Jabal Lubnān', Subdivisions.GOVERNORATE]],
    ['NA', ['An Nabaţīyah', Subdivisions.GOVERNORATE]],
  ]),
}
