import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const HTI: Country = {
  name: 'Haiti',
  names: { ht: 'Ayiti', fr: 'Haïti' },
  e164: 509,
  fips: 'HA',
  alpha2: 'HT',
  alpha3: 'HTI',
  ioc: 'HAI',
  numeric: 332,
  undp: 'HTI',
  subdivisions: new Map([
    ['AR', ['Artibonite', Subdivisions.DEPARTMENT]],
    ['CE', ['Centre', Subdivisions.DEPARTMENT]],
    ['GA', ['Grande’Anse', Subdivisions.DEPARTMENT, { aliases: ['Grandans'] }]],
    ['NI', ['Nippes', Subdivisions.DEPARTMENT, { ht: 'Nip' }]],
    ['ND', ['Nord', Subdivisions.DEPARTMENT, { en: 'North' }]],
    ['NE', ['Nord-Est', Subdivisions.DEPARTMENT, { en: 'Northeast', ht: 'Nòdès' }]],
    ['NO', ['Nord-Ouest', Subdivisions.DEPARTMENT, { en: 'Northwest', ht: 'Nòdwès' }]],
    ['OU', ['Ouest', Subdivisions.DEPARTMENT, { en: 'West', ht: 'Lwès' }]],
    ['SD', ['Sud', Subdivisions.DEPARTMENT, { en: 'South', ht: 'Sid' }]],
    ['SE', ['Sud-Est', Subdivisions.DEPARTMENT, { en: 'Southeast', ht: 'Sidès' }]],
  ]),
}
