import { Subdivisions } from '../subdivisions.js'
import type { Country } from '../types.js'

export const KOR: Country = {
  name: 'Korea, Republic of',
  names: { native: '대한민국', en: 'South Korea' },
  e164: 82,
  fips: 'KS',
  alpha2: 'KR',
  alpha3: 'KOR',
  ioc: 'KOR',
  numeric: 410,
  undp: 'KOR',
  subdivisions: new Map([
    ['11', ['Seoul-teukbyeolsi', Subdivisions.SPECIAL_CITY, { local: 'Seoul', aliases: ['Seoul-T\'ǔkpyǒlshi'] }]],
    ['26', ['Busan-gwangyeoksi', Subdivisions.METROPOLITAN_CITY, { local: 'Busan', aliases: ['Busan Gwang\'yeogsi'] }]],
    ['27', ['Daegu-gwangyeoksi', Subdivisions.METROPOLITAN_CITY, { local: 'Daegu', aliases: ['Daegu Gwang\'yeogsi'] }]],
    ['28', ['Incheon-gwangyeoksi', Subdivisions.METROPOLITAN_CITY, { local: 'Incheon', aliases: ['Inch\'ǒn-Kwangyǒkshi'] }]],
    ['29', ['Gwangju-gwangyeoksi', Subdivisions.METROPOLITAN_CITY, { local: 'Gwangju', aliases: ['Gwangju Gwang\'yeogsi'] }]],
    ['30', ['Daejeon-gwangyeoksi', Subdivisions.METROPOLITAN_CITY, { local: 'Daejeon', aliases: ['Daejeon Gwang\'yeogsi'] }]],
    ['31', ['Ulsan-gwangyeoksi', Subdivisions.METROPOLITAN_CITY, { local: 'Ulsan', aliases: ['Ulsan Gwang\'yeogsi'] }]],
    ['41', ['Gyeonggi-do', Subdivisions.PROVINCE, { local: 'Gyeonggi' }]],
    ['42', ['Gangwon-teukbyeoljachido', Subdivisions.SPECIAL_SELF_GOVERNING_PROVINCE, { local: 'Gangwon', aliases: ['Gang\'weondo'] }]],
    ['43', ['Chungcheongbuk-do', Subdivisions.PROVINCE, { local: 'Chungbuk', en: 'North Chungcheong', aliases: ['Ch\'ungch\'ǒngbuk-do'] }]],
    ['44', ['Chungcheongnam-do', Subdivisions.PROVINCE, { local: 'Chungnam', en: 'South Chungcheong', aliases: ['Ch\'ungch\'ǒngnam-do'] }]],
    ['45', ['Jeollabuk-do', Subdivisions.PROVINCE, { local: 'Jeonbuk', en: 'North Jeolla', aliases: ['Chǒllabuk-do'] }]],
    ['46', ['Jeollanam-do', Subdivisions.PROVINCE, { local: 'Jeonnam', en: 'South Jeolla', aliases: ['Chǒllanam-do'] }]],
    ['47', ['Gyeongsangbuk-do', Subdivisions.PROVINCE, { local: 'Gyeongbuk', en: 'North Gyeongsang', aliases: ['Gyeongsangbugdo'] }]],
    ['48', ['Gyeongsangnam-do', Subdivisions.PROVINCE, { local: 'Gyeongnam', en: 'South Gyeongsang' }]],
    ['49', ['Jeju-teukbyeoljachido', Subdivisions.SPECIAL_SELF_GOVERNING_PROVINCE, { local: 'Jeju', aliases: ['Cheju-do'] }]],
    ['50', ['Sejong', Subdivisions.SPECIAL_SELF_GOVERNING_CITY]],
  ]),
}
