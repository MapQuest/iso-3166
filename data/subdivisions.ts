/**
 * ISO 3166-2 subdivision type classifications.
 *
 * Enumerates the administrative division categories used across
 * sovereign states and dependent territories in the ISO 3166-2 standard.
 */
export const Subdivisions = {
  /** A city administered separately from Ethiopia's regional states (e.g. Addis Ababa) */
  ADMINISTRATION: 'Administration',
  /** An atoll administered as a subdivision (e.g. atolls of the Maldives) */
  ADMINISTRATIVE_ATOLL: 'Administrative Atoll',
  /** An administrative precinct (e.g. subdivisions of Wallis and Futuna) */
  ADMINISTRATIVE_PRECINCT: 'Administrative Precinct',
  /** A region used for territorial administration (e.g. Boké in Guinea) */
  ADMINISTRATIVE_REGION: 'Administrative Region',
  /** A Russian federal subject designated a krai (e.g. Kamchatka) */
  ADMINISTRATIVE_TERRITORY: 'Administrative Territory',
  /** ISO category for Svalbard and Jan Mayen as subdivisions of Norway */
  ARCTIC_REGION: 'Arctic Region',
  /** ISO category for Sierra Leone's Western Area, distinct from its provinces */
  AREA: 'Area',
  /** A city with regional status in its own right (e.g. Moscow) */
  AUTONOMOUS_CITY: 'Autonomous City',
  /** Spain's designation in ISO for Ceuta and Melilla, distinct from its autonomous communities */
  AUTONOMOUS_CITY_IN_NORTH_AFRICA: 'Autonomous City In North Africa',
  /** A self-governing region of Spain (e.g. Andalusia) */
  AUTONOMOUS_COMMUNITY: 'Autonomous Community',
  /** A district with autonomous status (e.g. Abidjan in Côte d'Ivoire) */
  AUTONOMOUS_DISTRICT: 'Autonomous District',
  /** A municipality classified as autonomous (e.g. Phnom Penh in Cambodia) */
  AUTONOMOUS_MUNICIPALITY: 'Autonomous Municipality',
  /** A province with its own legislative powers (e.g. Trento in Italy) */
  AUTONOMOUS_PROVINCE: 'Autonomous Province',
  /** A self-governing region with legislative autonomy (e.g. Åland Islands in Finland) */
  AUTONOMOUS_REGION: 'Autonomous Region',
  /** A self-governing republic within a country (e.g. Naxçıvan in Azerbaijan) */
  AUTONOMOUS_REPUBLIC: 'Autonomous Republic',
  /** ISO category for Bissau, administered separately from Guinea-Bissau's regions */
  AUTONOMOUS_SECTOR: 'Autonomous Sector',
  /** A territorial subdivision with statutory autonomy (e.g. Gagauzia in Moldova) */
  AUTONOMOUS_TERRITORIAL_UNIT: 'Autonomous Territorial Unit',
  /** A municipal subdivision typically used in large cities (e.g. boroughs of New York City) */
  BOROUGH: 'Borough',
  /** A constituent state in Switzerland or an administrative district in Luxembourg */
  CANTON: 'Canton',
  /** A subdivision classified as a capital (e.g. Asunción in Paraguay) */
  CAPITAL: 'Capital',
  /** A city classified as a capital city (e.g. Ulaanbaatar in Mongolia) */
  CAPITAL_CITY: 'Capital City',
  /** A district containing the national capital (e.g. Bogotá in Colombia) */
  CAPITAL_DISTRICT: 'Capital District',
  /** A territory classified as a capital territory (e.g. Honiara in Solomon Islands) */
  CAPITAL_TERRITORY: 'Capital Territory',
  /** A chain of islands administered as a subdivision (e.g. the Ralik chain) */
  CHAIN_OF_ISLANDS: 'Chain (of Islands)',
  /** An incorporated urban area with its own local government (e.g. Busan in South Korea) */
  CITY: 'City',
  /** The City of London, governed by its corporation rather than a borough council */
  CITY_CORPORATION: 'City Corporation',
  /** A municipality designated for a city rather than a surrounding district (e.g. Kaunas in Lithuania) */
  CITY_MUNICIPALITY: 'City Municipality',
  /** A Hungarian city that also carries out county-level functions (e.g. Debrecen) */
  CITY_WITH_COUNTY_RIGHTS: 'City With County Rights',
  /** A local government unit comparable to a municipality (e.g. Balzers in Liechtenstein) */
  COMMUNE: 'Commune',
  /** A Scottish local government area served by a single council */
  COUNCIL_AREA: 'Council Area',
  /** A constituent country within a larger state (e.g. Aruba in the Netherlands) */
  COUNTRY: 'Country',
  /** A regional administrative division common in the US, UK, and Ireland */
  COUNTY: 'County',
  /** A body that carries out regional functions locally in Friuli Venezia Giulia, Italy */
  DECENTRALIZED_REGIONAL_ENTITY: 'Decentralized Regional Entity',
  /** A top-level administrative division used in France, Colombia, and other countries */
  DEPARTMENT: 'Department',
  /** A territory under the jurisdiction of another state but not fully incorporated (e.g. Tokelau) */
  DEPENDENCY: 'Dependency',
  /** A general-purpose administrative subdivision (e.g. districts of Bangladesh) */
  DISTRICT: 'District',
  /** A Lithuanian municipality covering a district rather than a city alone */
  DISTRICT_MUNICIPALITY: 'District Municipality',
  /** ISO category for Brčko, a self-governing district in Bosnia and Herzegovina */
  DISTRICT_WITH_SPECIAL_STATUS: 'District With Special Status',
  /** Districts administered directly by the republic (e.g. in Tajikistan) */
  DISTRICTS_UNDER_REPUBLIC_ADMINISTRATION: 'Districts Under Republic Administration',
  /** An administrative unit used in countries like Bangladesh and Pakistan */
  DIVISION: 'Division',
  /** ISO category distinguishing Gribingui and Sangha from ordinary prefectures in the Central African Republic */
  ECONOMIC_PREFECTURE: 'Economic Prefecture',
  /** A territory ruled by an emir (e.g. Dubai in the United Arab Emirates) */
  EMIRATE: 'Emirate',
  /** One of the two constituent units of Bosnia and Herzegovina */
  ENTITY: 'Entity',
  /** The Alsace authority that exercises departmental powers across Bas-Rhin and Haut-Rhin */
  EUROPEAN_COLLECTIVITY: 'European Collectivity',
  /** A territory classified as a federal capital territory (e.g. Islamabad in Pakistan) */
  FEDERAL_CAPITAL_TERRITORY: 'Federal Capital Territory',
  /** A dependency classified as federal (e.g. Dependencias Federales in Venezuela) */
  FEDERAL_DEPENDENCY: 'Federal Dependency',
  /** A district classified as federal (e.g. Distrito Federal in Brazil) */
  FEDERAL_DISTRICT: 'Federal District',
  /** A subdivision classified as a federal entity (e.g. Ciudad de México) */
  FEDERAL_ENTITY: 'Federal Entity',
  /** A territory classified as federal (e.g. Kuala Lumpur in Malaysia) */
  FEDERAL_TERRITORY: 'Federal Territory',
  /** A province-level grouping of municipalities in Sicily (e.g. Agrigento) */
  FREE_MUNICIPAL_CONSORTIUM: 'Free Municipal Consortium',
  /** A distinct geographic part of a territory (e.g. Ascension in the Saint Helena territory) */
  GEOGRAPHICAL_ENTITY: 'Geographical Entity',
  /** A grouping based on geography (e.g. the windward islands of Cabo Verde) */
  GEOGRAPHICAL_REGION: 'Geographical Region',
  /** A geographic grouping assigned a subdivision code (e.g. Jawa in Indonesia) */
  GEOGRAPHICAL_UNIT: 'Geographical Unit',
  /** An administrative division headed by a governor (e.g. Alexandria in Egypt) */
  GOVERNORATE: 'Governorate',
  /** ISO category for the island groups of Kiribati */
  GROUP_OF_ISLANDS: 'Group of Islands (20 Inhabited Islands)',
  /** A region classified as indigenous (e.g. Guna Yala in Panama) */
  INDIGENOUS_REGION: 'Indigenous Region',
  /** An island or atoll forming its own administrative unit (e.g. islands of the Maldives) */
  ISLAND: 'Island',
  /** A governing body for a specific island */
  ISLAND_COUNCIL: 'Island Council',
  /** A cluster of islands administered as a single unit (e.g. island groups of Kiribati) */
  ISLAND_GROUP: 'Island Group',
  /** ISO category for the United States Minor Outlying Islands */
  ISLANDS_GROUPS_OF_ISLANDS: 'Islands, Groups of Islands',
  /** A subdivision designated as a kingdom */
  KINGDOM: 'Kingdom',
  /** A federated state in Germany or Austria (e.g. Bayern, Niedersachsen) */
  LAND: 'Land',
  /** A Maltese locality governed by an elected council */
  LOCAL_COUNCIL: 'Local Council',
  /** A local government district of Greater London, distinct from the City of London */
  LONDON_BOROUGH: 'London Borough',
  /** An urban administrative district in a metropolitan area (e.g. metropolitan boroughs in the UK) */
  METROPOLITAN: 'Metropolitan District',
  /** A subdivision classified as a metropolitan administration (e.g. Bangkok in Thailand) */
  METROPOLITAN_ADMINISTRATION: 'Metropolitan Administration',
  /** A city classified as metropolitan (e.g. Busan in South Korea) */
  METROPOLITAN_CITY: 'Metropolitan City',
  /** A territorial authority in European France with a distinct legal status (e.g. Corsica) */
  METROPOLITAN_COLLECTIVITY_WITH_SPECIAL_STATUS: 'Metropolitan Collectivity With Special Status',
  /** A department in the European part of France, including Corsica */
  METROPOLITAN_DEPARTMENT: 'Metropolitan Department',
  /** A region in the European part of France rather than overseas (e.g. Brittany) */
  METROPOLITAN_REGION: 'Metropolitan Region',
  /** A self-governing local administrative unit (e.g. municipalities in Brazil or Mexico) */
  MUNICIPALITY: 'Municipality',
  /** A first-level administrative region, such as the Brest region of Belarus */
  OBLAST: 'Oblast',
  /** A remote territory under a state's sovereignty (e.g. US Minor Outlying Islands) */
  OUTLYING_AREA: 'Outlying Area',
  /** A French overseas subdivision governed under its own statute (e.g. French Polynesia) */
  OVERSEAS_COLLECTIVITY: 'Overseas Collectivity',
  /** ISO category for New Caledonia, whose status differs from France's other overseas collectivities */
  OVERSEAS_COLLECTIVITY_WITH_SPECIAL_STATUS: 'Overseas Collectivity With Special Status',
  /** A French overseas collectivity organized as a department (e.g. Guadeloupe) */
  OVERSEAS_DEPARTMENTAL_COLLECTIVITY: 'Overseas Departmental Collectivity',
  /** ISO category for the French Southern Territories, distinct from overseas departments */
  OVERSEAS_TERRITORY: 'Overseas Territory',
  /** A single overseas authority exercising both regional and departmental powers (e.g. Martinique) */
  OVERSEAS_UNIQUE_TERRITORIAL_COLLECTIVITY: 'Overseas Unique Territorial Collectivity',
  /** ISO category for Gilgit-Baltistan and Azad Jammu and Kashmir */
  PAKISTAN_ADMINISTERED_AREA: 'Pakistan Administered Area',
  /** A church-based administrative division used in some Caribbean nations (e.g. parishes of Jamaica) */
  PARISH: 'Parish',
  /** ISO term for a Libyan district known as a sha'biyah (e.g. Benghazi) */
  POPULARATE: 'Popularate',
  /** A top-level administrative division used in Japan */
  PREFECTURE: 'Prefecture',
  /** A major administrative subdivision (e.g. provinces of Canada, China, or Argentina) */
  PROVINCE: 'Province',
  /** A named district within a city (e.g. Fontvieille in Monaco) */
  QUARTER: 'Quarter',
  /** A district-level administrative division (e.g. Abşeron in Azerbaijan) */
  RAYON: 'Rayon',
  /** A broad administrative area, often grouping smaller divisions (e.g. regions of France or Ghana) */
  REGION: 'Region',
  /** A constituent state of Ethiopia's federation (e.g. Afar) */
  REGIONAL_STATE: 'Regional State',
  /** A constituent administrative division designated as a republic within a country */
  REPUBLIC: 'Republic',
  /** A municipality designated as rural rather than urban (e.g. an Estonian vald) */
  RURAL_MUNICIPALITY: 'Rural Municipality',
  /** ISO category for Mount Athos, the self-governing monastic territory in Greece */
  SELF_GOVERNED_PART: 'Self-Governed Part',
  /** A city classified as a special administrative city (e.g. Phatthaya in Thailand) */
  SPECIAL_ADMINISTRATIVE_CITY: 'Special Administrative City',
  /** A territory with a high degree of autonomy (e.g. Hong Kong, Macau) */
  SPECIAL_ADMINISTRATIVE_REGION: 'Special Administrative Region',
  /** A city with special administrative status (e.g. Seoul in South Korea) */
  SPECIAL_CITY: 'Special City',
  /** An island subdivision with a special authority (e.g. Chatham Islands in New Zealand) */
  SPECIAL_ISLAND_AUTHORITY: 'Special Island Authority',
  /** A municipality with special administrative status (e.g. Bonaire) */
  SPECIAL_MUNICIPALITY: 'Special Municipality',
  /** A region classified as special (e.g. Yogyakarta in Indonesia) */
  SPECIAL_REGION: 'Special Region',
  /** A city classified as special self-governing (e.g. Sejong in South Korea) */
  SPECIAL_SELF_GOVERNING_CITY: 'Special Self-Governing City',
  /** A province classified as special self-governing (e.g. Jeju in South Korea) */
  SPECIAL_SELF_GOVERNING_PROVINCE: 'Special Self-Governing Province',
  /** A constituent political entity within a federation (e.g. US states, Australian states) */
  STATE: 'State',
  /** A Latvian city with a national designation (e.g. Daugavpils) */
  STATE_CITY: 'State City',
  /** Moldova's ISO category for the territory on the left bank of the Dniester */
  TERRITORIAL_UNIT: 'Territorial Unit',
  /** A geographic area under a state's jurisdiction, often with limited self-governance (e.g. Northern Territory in Australia) */
  TERRITORY: 'Territory',
  /** A town listed as a subdivision in its own right (e.g. Jwaneng in Botswana) */
  TOWN: 'Town',
  /** A local governing body at the town level (e.g. town councils of Brunei) */
  TOWN_COUNCIL: 'Town Council',
  /** An English county where county and district councils divide local government functions */
  TWO_TIER_COUNTY: 'Two-Tier County',
  /** A territory classified as a union territory (e.g. Puducherry in India) */
  UNION_TERRITORY: 'Union Territory',
  /** A single-tier local authority combining county and district functions (e.g. unitary authorities in England) */
  UNITARY: 'Unitary Authority',
  /** ISO category for Niamey, Niger's capital, distinct from the surrounding regions */
  URBAN_COMMUNITY: 'Urban Community',
  /** A municipality designated as urban rather than rural (e.g. Tallinn in Estonia) */
  URBAN_MUNICIPALITY: 'Urban Municipality',
  /** A small rural settlement forming its own administrative unit (e.g. village councils of Brunei) */
  VILLAGE: 'Village',
  /** A first-level administrative region of Poland (e.g. Dolnośląskie) */
  VOIVODSHIP: 'Voivodship',
  /** A subdivision classified as a ward (e.g. Tobago in Trinidad and Tobago) */
  WARD: 'Ward',
  /** A large administrative area typically used in Ethiopia */
  ZONE: 'Zone',
} as const

/** Union of all recognized ISO 3166-2 subdivision type string values */
export type SubdivisionType = typeof Subdivisions[keyof typeof Subdivisions]
