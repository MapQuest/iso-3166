import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const SAU: Country = {
  name: 'Saudi Arabia',
  e164: 966,
  fips: 'SA',
  alpha2: 'SA',
  alpha3: 'SAU',
  ioc: 'KSA',
  numeric: 682,
  subdivisions: new Map([
    ['01', ['Ar Riyāḑ', Subdivisions.REGION]],
    ['02', ['Makkah al Mukarramah', Subdivisions.REGION]],
    ['03', ['Al Madīnah al Munawwarah', Subdivisions.REGION]],
    ['04', ['Ash Sharqīyah', Subdivisions.REGION]],
    ['05', ['Al Qaşīm', Subdivisions.REGION]],
    ['06', ['Ḩā\'il', Subdivisions.REGION]],
    ['07', ['Tabūk', Subdivisions.REGION]],
    ['08', ['Al Ḩudūd ash Shamālīyah', Subdivisions.REGION]],
    ['09', ['Jāzān', Subdivisions.REGION]],
    ['10', ['Najrān', Subdivisions.REGION]],
    ['11', ['Al Bāḩah', Subdivisions.REGION]],
    ['12', ['Al Jawf', Subdivisions.REGION]],
    ['14', ['\'Asīr', Subdivisions.REGION]],
  ]),
}
