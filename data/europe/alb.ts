import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const ALB: Country = {
  name: 'Albania',
  e164: 355,
  fips: 'AL',
  alpha2: 'AL',
  alpha3: 'ALB',
  ioc: 'ALB',
  numeric: 8,
  subdivisions: new Map([
    ['01', ['Berat', Subdivisions.COUNTY]],
    ['02', ['Durrës', Subdivisions.COUNTY]],
    ['03', ['Elbasan', Subdivisions.COUNTY]],
    ['04', ['Fier', Subdivisions.COUNTY]],
    ['05', ['Gjirokastër', Subdivisions.COUNTY]],
    ['06', ['Korçë', Subdivisions.COUNTY]],
    ['07', ['Kukës', Subdivisions.COUNTY]],
    ['08', ['Lezhë', Subdivisions.COUNTY]],
    ['09', ['Dibër', Subdivisions.COUNTY]],
    ['10', ['Shkodër', Subdivisions.COUNTY]],
    ['11', ['Tiranë', Subdivisions.COUNTY]],
    ['12', ['Vlorë', Subdivisions.COUNTY]],
  ]),
}
