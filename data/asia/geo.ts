import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const GEO: Country = {
  name: 'Georgia',
  e164: 995,
  fips: 'GG',
  alpha2: 'GE',
  alpha3: 'GEO',
  ioc: 'GEO',
  numeric: 268,
  subdivisions: new Map([
    ['AB', ['Abkhazia', Subdivisions.AUTONOMOUS_REPUBLIC]],
    ['AJ', ['Ajaria', Subdivisions.AUTONOMOUS_REPUBLIC]],
    ['GU', ['Guria', Subdivisions.REGION]],
    ['IM', ['Imereti', Subdivisions.REGION]],
    ['KA', ['K\'akheti', Subdivisions.REGION]],
    ['KK', ['Kvemo Kartli', Subdivisions.REGION]],
    ['MM', ['Mtskheta-Mtianeti', Subdivisions.REGION]],
    ['RL', ['Rach\'a-Lechkhumi-Kvemo Svaneti', Subdivisions.REGION]],
    ['SJ', ['Samtskhe-Javakheti', Subdivisions.REGION]],
    ['SK', ['Shida Kartli', Subdivisions.REGION]],
    ['SZ', ['Samegrelo-Zemo Svaneti', Subdivisions.REGION]],
    ['TB', ['Tbilisi', Subdivisions.CITY]],
  ]),
}
