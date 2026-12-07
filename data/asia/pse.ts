import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const PSE: Country = {
  name: 'Palestine, State of',
  names: { en: 'Palestine' },
  e164: 970,
  alpha2: 'PS',
  alpha3: 'PSE',
  ioc: 'PLE',
  numeric: 275,
  subdivisions: new Map([
    ['BTH', ['Bethlehem', Subdivisions.GOVERNORATE, { ar: 'Bayt Laḩm' }]],
    ['DEB', ['Deir El Balah', Subdivisions.GOVERNORATE, { ar: 'Dayr al Balaḩ' }]],
    ['GZA', ['Gaza', Subdivisions.GOVERNORATE]],
    ['HBN', ['Hebron', Subdivisions.GOVERNORATE, { ar: 'Al Khalīl' }]],
    ['JEM', ['Jerusalem', Subdivisions.GOVERNORATE, { ar: 'Al Quds' }]],
    ['JEN', ['Jenin', Subdivisions.GOVERNORATE, { ar: 'Janīn' }]],
    ['JRH', ['Jericho and Al Aghwar', Subdivisions.GOVERNORATE, { aliases: ['Arīḩā wa al Aghwār'] }]],
    ['KYS', ['Khan Yunis', Subdivisions.GOVERNORATE]],
    ['NBS', ['Nablus', Subdivisions.GOVERNORATE]],
    ['NGZ', ['North Gaza', Subdivisions.GOVERNORATE]],
    ['QQA', ['Qalqilya', Subdivisions.GOVERNORATE]],
    ['RBH', ['Ramallah', Subdivisions.GOVERNORATE]],
    ['RFH', ['Rafah', Subdivisions.GOVERNORATE]],
    ['SLT', ['Salfit', Subdivisions.GOVERNORATE]],
    ['TBS', ['Tubas', Subdivisions.GOVERNORATE]],
    ['TKM', ['Tulkarm', Subdivisions.GOVERNORATE]],
  ]),
}
