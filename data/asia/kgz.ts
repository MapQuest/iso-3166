import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const KGZ: Country = {
  name: 'Kyrgyzstan',
  names: { native: 'Кыргызстан' },
  e164: 996,
  fips: 'KG',
  alpha2: 'KG',
  alpha3: 'KGZ',
  ioc: 'KGZ',
  numeric: 417,
  undp: 'KGZ',
  subdivisions: new Map([
    ['B', ['Batken', Subdivisions.REGION]],
    ['C', ['Chuy', Subdivisions.REGION, { aliases: ['Chü'] }]],
    ['GB', ['Bishkek Shaary', Subdivisions.CITY, { en: 'Bishkek' }]],
    ['GO', ['Osh', Subdivisions.CITY, { ru: 'Gorod Oš' }]],
    ['J', ['Jalal-Abad', Subdivisions.REGION, { aliases: ['Džalal-Abadskaja oblast\''] }]],
    ['N', ['Naryn', Subdivisions.REGION]],
    ['O', ['Osh', Subdivisions.REGION]],
    ['T', ['Talas', Subdivisions.REGION]],
    ['Y', ['Issyk-Kul', Subdivisions.REGION, { ru: 'Issyk-Kul\'skaja oblast\'' }]],
  ]),
}
