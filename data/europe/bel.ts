import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const BEL: Country = {
  name: 'Belgium',
  e164: 32,
  fips: 'BE',
  alpha2: 'BE',
  alpha3: 'BEL',
  ioc: 'BEL',
  numeric: 56,
  subdivisions: new Map([
    ['BRU', ['Bruxelles-Capitale, Région de', Subdivisions.REGION, { nl: 'Brussels Hoofdstedelijk Gewest' }]],
    ['VAN', ['Antwerpen', Subdivisions.PROVINCE]],
    ['VBR', ['Vlaams-Brabant', Subdivisions.PROVINCE]],
    ['VLG', ['Vlaams Gewest', Subdivisions.REGION]],
    ['VLI', ['Limburg', Subdivisions.PROVINCE]],
    ['VOV', ['Oost-Vlaanderen', Subdivisions.PROVINCE]],
    ['VWV', ['West-Vlaanderen', Subdivisions.PROVINCE]],
    ['WAL', ['wallonne, Région', Subdivisions.REGION]],
    ['WBR', ['Brabant wallon', Subdivisions.PROVINCE]],
    ['WHT', ['Hainaut', Subdivisions.PROVINCE]],
    ['WLG', ['Liège', Subdivisions.PROVINCE]],
    ['WLX', ['Luxembourg', Subdivisions.PROVINCE]],
    ['WNA', ['Namur', Subdivisions.PROVINCE]],
  ]),
}
