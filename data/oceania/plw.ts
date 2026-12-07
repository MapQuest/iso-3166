import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const PLW: Country = {
  name: 'Palau',
  names: { native: 'Belau' },
  e164: 680,
  fips: 'PS',
  alpha2: 'PW',
  alpha3: 'PLW',
  ioc: 'PLW',
  numeric: 585,
  undp: 'PLW',
  subdivisions: new Map([
    ['002', ['Aimeliik', Subdivisions.STATE]],
    ['004', ['Airai', Subdivisions.STATE]],
    ['010', ['Angaur', Subdivisions.STATE]],
    ['050', ['Hatohobei', Subdivisions.STATE, { aliases: ['Hatobohei'] }]],
    ['100', ['Kayangel', Subdivisions.STATE]],
    ['150', ['Koror', Subdivisions.STATE]],
    ['212', ['Melekeok', Subdivisions.STATE]],
    ['214', ['Ngaraard', Subdivisions.STATE]],
    ['218', ['Ngarchelong', Subdivisions.STATE]],
    ['222', ['Ngardmau', Subdivisions.STATE]],
    ['224', ['Ngatpang', Subdivisions.STATE]],
    ['226', ['Ngchesar', Subdivisions.STATE]],
    ['227', ['Ngeremlengui', Subdivisions.STATE]],
    ['228', ['Ngiwal', Subdivisions.STATE]],
    ['350', ['Peleliu', Subdivisions.STATE]],
    ['370', ['Sonsorol', Subdivisions.STATE]],
  ]),
}
