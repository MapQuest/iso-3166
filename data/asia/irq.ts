import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const IRQ: Country = {
  name: 'Iraq',
  e164: 964,
  fips: 'IZ',
  alpha2: 'IQ',
  alpha3: 'IRQ',
  ioc: 'IRQ',
  numeric: 368,
  subdivisions: new Map([
    ['AN', ['Al Anbār', Subdivisions.GOVERNORATE]],
    ['AR', ['Arbīl', Subdivisions.GOVERNORATE]],
    ['BA', ['Al Başrah', Subdivisions.GOVERNORATE]],
    ['BB', ['Bābil', Subdivisions.GOVERNORATE]],
    ['BG', ['Baghdād', Subdivisions.GOVERNORATE]],
    ['DA', ['Dahūk', Subdivisions.GOVERNORATE]],
    ['DI', ['Diyālá', Subdivisions.GOVERNORATE]],
    ['DQ', ['Dhī Qār', Subdivisions.GOVERNORATE]],
    ['KA', ['Karbalā’', Subdivisions.GOVERNORATE]],
    ['KI', ['Kirkūk', Subdivisions.GOVERNORATE]],
    ['KR', ['Iqlīm Kūrdistān', Subdivisions.REGION, { 'ku-Latn': 'Herêm-î Kurdistan' }]],
    ['MA', ['Maysān', Subdivisions.GOVERNORATE]],
    ['MU', ['Al Muthanná', Subdivisions.GOVERNORATE]],
    ['NA', ['An Najaf', Subdivisions.GOVERNORATE]],
    ['NI', ['Nīnawá', Subdivisions.GOVERNORATE]],
    ['QA', ['Al Qādisīyah', Subdivisions.GOVERNORATE]],
    ['SD', ['Şalāḩ ad Dīn', Subdivisions.GOVERNORATE]],
    ['SU', ['As Sulaymānīyah', Subdivisions.GOVERNORATE]],
    ['WA', ['Wāsiţ', Subdivisions.GOVERNORATE]],
  ]),
}
