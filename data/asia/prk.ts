import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const PRK: Country = {
  name: 'Korea (Democratic People\'s Republic of)',
  names: { native: '조선민주주의인민공화국', en: 'North Korea' },
  e164: 850,
  fips: 'KN',
  alpha2: 'KP',
  alpha3: 'PRK',
  ioc: 'PRK',
  numeric: 408,
  undp: 'PRK',
  subdivisions: new Map([
    ['01', ['Pyongyang', Subdivisions.CAPITAL_CITY]],
    ['02', ['South Pyongan', Subdivisions.PROVINCE, { aliases: ['P\'yǒngan-namdo'] }]],
    ['03', ['North Pyongan', Subdivisions.PROVINCE, { aliases: ['P\'yǒngan-bukto'] }]],
    ['04', ['Chagang', Subdivisions.PROVINCE, { ko: 'Chagang-do' }]],
    ['05', ['South Hwanghae', Subdivisions.PROVINCE, { aliases: ['Hwanghae-namdo'] }]],
    ['06', ['North Hwanghae', Subdivisions.PROVINCE, { aliases: ['Hwanghae-bukto'] }]],
    ['07', ['Kangweonto', Subdivisions.PROVINCE, { en: 'Kangwon' }]],
    ['08', ['South Hamgyong', Subdivisions.PROVINCE, { aliases: ['Hamgyǒng-namdo'] }]],
    ['09', ['North Hamgyong', Subdivisions.PROVINCE, { aliases: ['Hamgyǒng-bukto'] }]],
    ['10', ['Ryanggang', Subdivisions.PROVINCE, { ko: 'Ryangkangto' }]],
    ['13', ['Raseon', Subdivisions.SPECIAL_CITY, { en: 'Rason', aliases: ['Nasǒn'] }]],
    ['14', ['Nampho', Subdivisions.METROPOLITAN_CITY]],
    ['15', ['Kaeseong', Subdivisions.METROPOLITAN_CITY, { en: 'Kaesong' }]],
  ]),
}
