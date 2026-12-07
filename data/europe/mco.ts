import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const MCO: Country = {
  name: 'Monaco',
  e164: 377,
  fips: 'MN',
  alpha2: 'MC',
  alpha3: 'MCO',
  ioc: 'MON',
  numeric: 492,
  subdivisions: new Map([
    ['CL', ['La Colle', Subdivisions.QUARTER]],
    ['CO', ['La Condamine', Subdivisions.QUARTER]],
    ['FO', ['Fontvieille', Subdivisions.QUARTER]],
    ['GA', ['La Gare', Subdivisions.QUARTER]],
    ['JE', ['Jardin Exotique', Subdivisions.QUARTER]],
    ['LA', ['Larvotto', Subdivisions.QUARTER]],
    ['MA', ['Malbousquet', Subdivisions.QUARTER]],
    ['MC', ['Monte-Carlo', Subdivisions.QUARTER]],
    ['MG', ['Moneghetti', Subdivisions.QUARTER]],
    ['MO', ['Monaco-Ville', Subdivisions.QUARTER]],
    ['MU', ['Moulins', Subdivisions.QUARTER]],
    ['PH', ['Port-Hercule', Subdivisions.QUARTER]],
    ['SD', ['Sainte-Dévote', Subdivisions.QUARTER]],
    ['SO', ['La Source', Subdivisions.QUARTER]],
    ['SP', ['Spélugues', Subdivisions.QUARTER]],
    ['SR', ['Saint-Roman', Subdivisions.QUARTER]],
    ['VR', ['Vallon de la Rousse', Subdivisions.QUARTER]],
  ]),
}
