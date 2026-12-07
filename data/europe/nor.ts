import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const NOR: Country = {
  name: 'Norway',
  e164: 47,
  fips: 'NO',
  alpha2: 'NO',
  alpha3: 'NOR',
  ioc: 'NOR',
  numeric: 578,
  subdivisions: new Map([
    ['03', ['Oslo', Subdivisions.COUNTY]],
    ['11', ['Rogaland', Subdivisions.COUNTY]],
    ['15', ['Møre og Romsdal', Subdivisions.COUNTY]],
    ['18', ['Nordland', Subdivisions.COUNTY]],
    ['21', ['Svalbard (Arctic Region)', Subdivisions.ARCTIC_REGION, { aliases: ['Svalbard'] }]],
    ['22', ['Jan Mayen (Arctic Region)', Subdivisions.ARCTIC_REGION, { aliases: ['Jan Mayen'] }]],
    ['30', ['Viken', Subdivisions.COUNTY]],
    ['34', ['Innlandet', Subdivisions.COUNTY]],
    ['38', ['Vestfold og Telemark', Subdivisions.COUNTY]],
    ['42', ['Agder', Subdivisions.COUNTY]],
    ['46', ['Vestland', Subdivisions.COUNTY]],
    ['50', ['Trøndelag', Subdivisions.COUNTY, { sma: 'Trööndelage' }]],
    ['54', ['Troms og Finnmark', Subdivisions.COUNTY, { 'se-Latn': 'Romssa ja Finnmárkku' }]],
  ]),
}
