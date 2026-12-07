import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const ARM: Country = {
  name: 'Armenia',
  e164: 374,
  fips: 'AM',
  alpha2: 'AM',
  alpha3: 'ARM',
  ioc: 'ARM',
  numeric: 51,
  subdivisions: new Map([
    ['AG', ['Aragac̣otn', Subdivisions.REGION]],
    ['AR', ['Ararat', Subdivisions.REGION]],
    ['AV', ['Armavir', Subdivisions.REGION]],
    ['ER', ['Erevan', Subdivisions.CITY]],
    ['GR', ['Geġark\'unik\'', Subdivisions.REGION]],
    ['KT', ['Kotayk\'', Subdivisions.REGION]],
    ['LO', ['Loṙi', Subdivisions.REGION]],
    ['SH', ['Širak', Subdivisions.REGION]],
    ['SU', ['Syunik\'', Subdivisions.REGION]],
    ['TV', ['Tavuš', Subdivisions.REGION]],
    ['VD', ['Vayoć Jor', Subdivisions.REGION]],
  ]),
}
