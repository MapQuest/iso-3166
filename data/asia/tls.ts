import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const TLS: Country = {
  name: 'Timor-Leste',
  names: { en: 'East Timor' },
  e164: 670,
  fips: 'TT',
  alpha2: 'TL',
  alpha3: 'TLS',
  ioc: 'TLS',
  numeric: 626,
  undp: 'TLS',
  subdivisions: new Map([
    ['AL', ['Aileu', Subdivisions.MUNICIPALITY]],
    ['AN', ['Ainaro', Subdivisions.MUNICIPALITY]],
    ['BA', ['Baucau', Subdivisions.MUNICIPALITY]],
    ['BO', ['Bobonaro', Subdivisions.MUNICIPALITY]],
    ['CO', ['Cova Lima', Subdivisions.MUNICIPALITY]],
    ['DI', ['Díli', Subdivisions.MUNICIPALITY]],
    ['ER', ['Ermera', Subdivisions.MUNICIPALITY]],
    ['LA', ['Lautem', Subdivisions.MUNICIPALITY]],
    ['LI', ['Liquiçá', Subdivisions.MUNICIPALITY, { tet: 'Likisá' }]],
    ['MF', ['Manufahi', Subdivisions.MUNICIPALITY]],
    ['MT', ['Manatuto', Subdivisions.MUNICIPALITY]],
    ['OE', ['Oecusse', Subdivisions.SPECIAL_ADMINISTRATIVE_REGION, { aliases: ['Oecussi'] }]],
    ['VI', ['Viqueque', Subdivisions.MUNICIPALITY, { tet: 'Vikeke' }]],
  ]),
}
