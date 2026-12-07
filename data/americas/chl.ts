import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const CHL: Country = {
  name: 'Chile',
  e164: 56,
  fips: 'CI',
  alpha2: 'CL',
  alpha3: 'CHL',
  ioc: 'CHI',
  numeric: 152,
  undp: 'CHL',
  subdivisions: new Map([
    ['AI', ['Aisén del General Carlos Ibañez del Campo', Subdivisions.REGION, { es: 'Aysén' }]],
    ['AN', ['Antofagasta', Subdivisions.REGION]],
    ['AP', ['Arica y Parinacota', Subdivisions.REGION]],
    ['AR', ['La Araucanía', Subdivisions.REGION, { aliases: ['Araucanía'] }]],
    ['AT', ['Atacama', Subdivisions.REGION]],
    ['BI', ['Biobío', Subdivisions.REGION]],
    ['CO', ['Coquimbo', Subdivisions.REGION]],
    ['LI', ['Libertador General Bernardo O\'Higgins', Subdivisions.REGION]],
    ['LL', ['Los Lagos', Subdivisions.REGION]],
    ['LR', ['Los Ríos', Subdivisions.REGION]],
    ['MA', ['Magallanes', Subdivisions.REGION]],
    ['ML', ['Maule', Subdivisions.REGION]],
    ['NB', ['Ñuble', Subdivisions.REGION]],
    ['RM', ['Región Metropolitana de Santiago', Subdivisions.REGION]],
    ['TA', ['Tarapacá', Subdivisions.REGION]],
    ['VS', ['Valparaíso', Subdivisions.REGION]],
  ]),
}
