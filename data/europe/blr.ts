import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const BLR: Country = {
  name: 'Belarus',
  e164: 375,
  fips: 'BO',
  alpha2: 'BY',
  alpha3: 'BLR',
  ioc: 'BLR',
  numeric: 112,
  subdivisions: new Map([
    ['BR', ['Bresckaja voblasć', Subdivisions.OBLAST]],
    ['HM', ['Horad Minsk', Subdivisions.CITY, { 'ru-Latn': 'Gorod Minsk' }]],
    ['HO', ['Homieĺskaja voblasć', Subdivisions.OBLAST, { 'ru-Latn': 'Gomel\'skaja oblast\'' }]],
    ['HR', ['Hrodzienskaja voblasć', Subdivisions.OBLAST, { 'ru-Latn': 'Grodnenskaja oblast\'' }]],
    ['MA', ['Mahilioŭskaja voblasć', Subdivisions.OBLAST]],
    ['MI', ['Minskaja voblasć', Subdivisions.OBLAST, { 'ru-Latn': 'Minskaja oblast\'' }]],
    ['VI', ['Viciebskaja voblasć', Subdivisions.OBLAST]],
  ]),
}
