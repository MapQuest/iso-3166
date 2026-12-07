import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const SYR: Country = {
  name: 'Syrian Arab Republic',
  names: { en: 'Syria' },
  e164: 963,
  fips: 'SY',
  alpha2: 'SY',
  alpha3: 'SYR',
  ioc: 'SYR',
  numeric: 760,
  subdivisions: new Map([
    ['DI', ['Dimashq', Subdivisions.PROVINCE]],
    ['DR', ['Dar\'ā', Subdivisions.PROVINCE]],
    ['DY', ['Dayr az Zawr', Subdivisions.PROVINCE]],
    ['HA', ['Al Ḩasakah', Subdivisions.PROVINCE]],
    ['HI', ['Ḩimş', Subdivisions.PROVINCE]],
    ['HL', ['Ḩalab', Subdivisions.PROVINCE]],
    ['HM', ['Ḩamāh', Subdivisions.PROVINCE]],
    ['ID', ['Idlib', Subdivisions.PROVINCE]],
    ['LA', ['Al Lādhiqīyah', Subdivisions.PROVINCE]],
    ['QU', ['Al Qunayţirah', Subdivisions.PROVINCE]],
    ['RA', ['Ar Raqqah', Subdivisions.PROVINCE]],
    ['RD', ['Rīf Dimashq', Subdivisions.PROVINCE]],
    ['SU', ['As Suwaydā\'', Subdivisions.PROVINCE]],
    ['TA', ['Ţarţūs', Subdivisions.PROVINCE]],
  ]),
}
