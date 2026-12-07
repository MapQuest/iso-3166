import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const FIN: Country = {
  name: 'Finland',
  e164: 358,
  fips: 'FI',
  alpha2: 'FI',
  alpha3: 'FIN',
  ioc: 'FIN',
  numeric: 246,
  subdivisions: new Map([
    ['01', ['Landskapet Åland', Subdivisions.REGION, { fi: 'Ahvenanmaan maakunta' }]],
    ['02', ['Etelä-Karjala', Subdivisions.REGION]],
    ['03', ['Etelä-Pohjanmaa', Subdivisions.REGION]],
    ['04', ['Etelä-Savo', Subdivisions.REGION]],
    ['05', ['Kainuu', Subdivisions.REGION]],
    ['06', ['Kanta-Häme', Subdivisions.REGION, { sv: 'Egentliga Tavastland' }]],
    ['07', ['Keski-Pohjanmaa', Subdivisions.REGION]],
    ['08', ['Keski-Suomi', Subdivisions.REGION]],
    ['09', ['Kymenlaakso', Subdivisions.REGION]],
    ['10', ['Lappi', Subdivisions.REGION]],
    ['11', ['Pirkanmaa', Subdivisions.REGION, { sv: 'Birkaland' }]],
    ['12', ['Pohjanmaa', Subdivisions.REGION, { sv: 'Österbotten' }]],
    ['13', ['Pohjois-Karjala', Subdivisions.REGION, { sv: 'Norra Karelen' }]],
    ['14', ['Pohjois-Pohjanmaa', Subdivisions.REGION, { sv: 'Norra Österbotten' }]],
    ['15', ['Pohjois-Savo', Subdivisions.REGION, { sv: 'Norra Savolax' }]],
    ['16', ['Päijät-Häme', Subdivisions.REGION, { sv: 'Päijänne-Tavastland' }]],
    ['17', ['Satakunta', Subdivisions.REGION, { aliases: ['Satakunda'] }]],
    ['18', ['Uusimaa', Subdivisions.REGION, { sv: 'Nyland' }]],
    ['19', ['Varsinais-Suomi', Subdivisions.REGION, { sv: 'Egentliga Finland' }]],
  ]),
}
