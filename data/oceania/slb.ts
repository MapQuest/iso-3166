import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const SLB: Country = {
  name: 'Solomon Islands',
  e164: 677,
  fips: 'BP',
  alpha2: 'SB',
  alpha3: 'SLB',
  ioc: 'SOL',
  numeric: 90,
  undp: 'SLB',
  subdivisions: new Map([
    ['CE', ['Central', Subdivisions.PROVINCE]],
    ['CH', ['Choiseul', Subdivisions.PROVINCE]],
    ['CT', ['Capital Territory (Honiara)', Subdivisions.CAPITAL_TERRITORY, { aliases: ['Capital Territory'] }]],
    ['GU', ['Guadalcanal', Subdivisions.PROVINCE]],
    ['IS', ['Isabel', Subdivisions.PROVINCE]],
    ['MK', ['Makira-Ulawa', Subdivisions.PROVINCE]],
    ['ML', ['Malaita', Subdivisions.PROVINCE]],
    ['RB', ['Rennell and Bellona', Subdivisions.PROVINCE]],
    ['TE', ['Temotu', Subdivisions.PROVINCE]],
    ['WE', ['Western', Subdivisions.PROVINCE]],
  ]),
}
