import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const PRT: Country = {
  name: 'Portugal',
  e164: 351,
  fips: 'PO',
  alpha2: 'PT',
  alpha3: 'PRT',
  ioc: 'POR',
  numeric: 620,
  subdivisions: new Map([
    ['01', ['Aveiro', Subdivisions.DISTRICT]],
    ['02', ['Beja', Subdivisions.DISTRICT]],
    ['03', ['Braga', Subdivisions.DISTRICT]],
    ['04', ['Bragança', Subdivisions.DISTRICT]],
    ['05', ['Castelo Branco', Subdivisions.DISTRICT]],
    ['06', ['Coimbra', Subdivisions.DISTRICT]],
    ['07', ['Évora', Subdivisions.DISTRICT]],
    ['08', ['Faro', Subdivisions.DISTRICT]],
    ['09', ['Guarda', Subdivisions.DISTRICT]],
    ['10', ['Leiria', Subdivisions.DISTRICT]],
    ['11', ['Lisboa', Subdivisions.DISTRICT]],
    ['12', ['Portalegre', Subdivisions.DISTRICT]],
    ['13', ['Porto', Subdivisions.DISTRICT]],
    ['14', ['Santarém', Subdivisions.DISTRICT]],
    ['15', ['Setúbal', Subdivisions.DISTRICT]],
    ['16', ['Viana do Castelo', Subdivisions.DISTRICT]],
    ['17', ['Vila Real', Subdivisions.DISTRICT]],
    ['18', ['Viseu', Subdivisions.DISTRICT]],
    ['20', ['Região Autónoma dos Açores', Subdivisions.AUTONOMOUS_REGION]],
    ['30', ['Região Autónoma da Madeira', Subdivisions.AUTONOMOUS_REGION]],
  ]),
}
