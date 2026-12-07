import { Bench } from 'tinybench'

import { country, subdivision } from '@mapquest/iso-3166'

const bench = new Bench({ throws: true, time: 100 })

bench
  .add('country: alpha-2', () => country('SE'))
  .add('country: alpha-3', () => country('USA'))
  .add('subdivision: alpha-2 and code', () => subdivision('SE', 'O'))
  .add('subdivision: alpha-3 and code', () => subdivision('USA', 'IN'))
  .add('subdivision: alpha-2 and name', () => subdivision('US', 'Indiana'))
  .add('subdivision: alpha-3 and name', () => subdivision('USA', 'Indiana'))
  .add('subdivision: full alpha-2 code', () => subdivision('SE-O'))
  .add('subdivision: full alpha-3 code', () => subdivision('SWE-O'))
  .add('subdivision: localized name', () => subdivision('CA', 'Nouvelle-Écosse'))
  .add('subdivision: missing code', () => subdivision('US-ZZ'))

await bench.run()
console.table(bench.table())
