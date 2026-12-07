# @mapquest/iso-3166

> Lookup information about ISO 3166 countries and ISO 3166-2 subdivisions.

Version 2 is a complete rewrite: an ESM-only, TypeScript-first package covering all 249 ISO 3166-1 countries and territories, with tree-shakeable regional data packs and fast, cached lookups by code or name.

## Quickstart

```sh
npm install @mapquest/iso-3166
```

The package is ESM-only and ships its own TypeScript types. The main entry point registers every country at import time, so `country` and `subdivision` work immediately. If bundle size is a concern, see [Tree shaking](#tree-shaking) to register only the countries you need.

```js
import { country, subdivision } from '@mapquest/iso-3166'

country('JP')
// { name: 'Japan', names: { native: '日本' }, alpha2: 'JP', alpha3: 'JPN',
//   numeric: 392, e164: 81, ioc: 'JPN', fips: 'JA', undp: 'JPN',
//   subdivisions: Map(47) { ... } }

subdivision('JP-27')
// { name: 'Osaka', type: 'Prefecture', code: 'JP-27', regionCode: '27',
//   country: /* the registered Japan Country object */ }
```

## Tree shaking

For smaller bundles, import from `/core`, which registers nothing, and register only the data you use. Register once during initialization rather than on every request. Don't also import the main entry point anywhere in your app: it registers and retains all countries, even alongside selective imports.

```js
import { country, register, subdivision } from '@mapquest/iso-3166/core'
import * as asia from '@mapquest/iso-3166/asia'

register(asia)
country('JP')
subdivision('JP-27')
```

Import individual countries by name so bundlers can drop the rest of the pack:

```js
import { register, subdivision } from '@mapquest/iso-3166/core'
import { JPN } from '@mapquest/iso-3166/asia'

register(JPN)
subdivision('JP-27')
```

`register` accepts any mix of `Country` objects and packs, so custom countries can be registered the same way. Use `/regions` for whole packs: selecting a country through a namespace such as `asia.JPN` can retain the entire pack in a bundle.

### Data packs

Packs follow the [UN M49 geographic classification](https://unstats.un.org/unsd/methodology/m49/) and are used for organization only; M49 adds no fields to country records.

| Entry point | Contents |
| --- | --- |
| `@mapquest/iso-3166` | All countries, pre-registered |
| `@mapquest/iso-3166/core` | `country`, `subdivision`, `register`, `Subdivisions` and types, with no data |
| `@mapquest/iso-3166/africa` | Africa (includes the French Southern Territories) |
| `@mapquest/iso-3166/americas` | Americas (includes Bouvet Island and South Georgia and the South Sandwich Islands) |
| `@mapquest/iso-3166/antarctica` | Antarctica, which M49 does not assign to a region |
| `@mapquest/iso-3166/asia` | Asia |
| `@mapquest/iso-3166/europe` | Europe |
| `@mapquest/iso-3166/oceania` | Oceania |
| `@mapquest/iso-3166/regions` | All six packs as namespaces (`africa`, `americas`, ...) |

Each pack exports countries by alpha-3 code (`JPN`, `USA`, ...).

## API

### `country(query)`

Looks up a country by ISO 3166-1 alpha-2 code, alpha-3 code, name, localized name, or name alias. Returns the registered `Country`, or `undefined` if not found.

```js
country('JP')
country('JPN')
country('Japan')
country('Le Canada') // French name
country('United Nations') // undefined
```

### `subdivision(code)`

Looks up a subdivision by full ISO 3166-2 code. The country prefix may be alpha-2 or alpha-3. Input must be a country prefix, a hyphen, and a one-to-three-character alphanumeric subdivision code.

```js
subdivision('JP-27')
subdivision('JPN-27')
subdivision('UN-1') // undefined
```

### `subdivision(country, subdivision)`

Looks up a subdivision by country (code, name, localized name, or alias) and then by the subdivision's code without the country prefix, name, localized name, or name alias.

```js
subdivision('US', 'IN')
subdivision('USA', 'Indiana')
subdivision('Le Canada', 'Nouvelle-Écosse')
```

Like `country`, `subdivision` returns `undefined` when there is no match, including for countries without subdivision data.

### `register(...items)`

Registers `Country` objects or packs (modules or objects whose named exports are `Country` objects) with the lookup registry. Available from `/core`; the main entry point does not re-export it because it has already registered everything.

### Return types

```ts
interface Subdivision {
  name: string // ISO subdivision name
  type: SubdivisionType // e.g. 'Prefecture', 'State'
  code: string // full ISO 3166-2 code, e.g. 'JP-27'
  regionCode: string // code without the country prefix, e.g. '27'
  country: Country // the registered parent country
}
```

`Country` has the following fields; only `name`, `alpha2`, and `alpha3` are always present:

| Field | Description |
| --- | --- |
| `name` | ISO 3166-1 English short name |
| `names` | Alternate names; see [Names](#names) |
| `alpha2`, `alpha3` | ISO 3166-1 alpha-2 and alpha-3 codes |
| `numeric` | ISO 3166-1 numeric code |
| `e164` | ITU-T E.164 international calling code |
| `fips` | FIPS 10-4 code |
| `ioc` | International Olympic Committee code |
| `undp` | UNDP code |
| `subdivisions` | `Map` of ISO 3166-2 subdivisions keyed by code without the country prefix |

`e164` and `undp` are omitted when unavailable or unverified, not inferred from other identifiers.

`Country.subdivisions` holds compact tuples of `[name, type, names?]`:

```js
country('JP')?.subdivisions?.get('27')
// ['Osaka', 'Prefecture']
```

The `Subdivisions` constant lists the available subdivision types, and the `Country`, `Subdivision`, `Locality`, `LocalizedNames`, `CountryPack`, and `SubdivisionType` types are exported from both entry points.

Subdivision results are shared, cached objects typed as `Readonly<Subdivision>`. Treat them and their parent country as read-only.

### Names

Subdivision and country names are optional `names` objects keyed by:

- `native`: the official endonym in the primary official language, when it differs from the ISO short name (e.g. `{ native: 'Deutschland' }`).
- A BCP 47 language tag (`en`, `fr`, `mi`, ...): a translation, or an established name in that language. `names.en` holds the everyday English name when the ISO name differs (e.g. `name: 'Viet Nam'`, `names: { en: 'Vietnam' }`).
- `local` (subdivisions only): a variant explicitly listed in ISO 3166-2's "Local variant" column. For example, Chungcheongbuk-do has `{ local: 'Chungbuk', en: 'North Chungcheong' }`. A value that is both a local variant and an English name is stored once, under `local`.
- `aliases`: language-independent alternative names and spellings, as a string array.

Every one of these is searchable, but lookups always return the primary ISO name. Tuples stay `[name, type, names?]` with no placeholder needed when only aliases are present:

```ts
['ESM', ['Es-Semara', Subdivisions.PROVINCE, { aliases: ['Es Smara', 'Smara'] }]]
```

Punctuation, spacing, case, and diacritic variants are handled by normalization and don't need aliases.

## Migrating from v1

| v1 | v2 |
| --- | --- |
| `iso3166.subdivision(...)` / `iso3166.country(...)` | `subdivision(...)` / `country(...)` named imports |
| Returns `null` when not found | Returns `undefined` |
| Subdivision `countryName`, `countryCode` | `result.country.name`, `result.country.alpha2` |
| Country `sub` object keyed by full code | `Country.subdivisions` `Map` of tuples keyed by code without the country prefix |
| `iso3166.data`, `iso3166.codes` | Removed; use `country()` and its `alpha2`/`alpha3` fields |
| Subdivision `code` is the alpha-2 prefixed ISO code | Unchanged |
| CommonJS | ESM only |

## References

- [ISO 3166 country codes](https://www.iso.org/iso-3166-country-codes.html)
- [ISO 3166-1 on Wikipedia](https://en.wikipedia.org/wiki/ISO_3166-1) (alpha-2, alpha-3, and numeric country codes)
- [ISO 3166-2 on Wikipedia](https://en.wikipedia.org/wiki/ISO_3166-2) (subdivision codes)
- [UN M49 geographic classification](https://unstats.un.org/unsd/methodology/m49/)

## Credits

Originally forked from [iso-3166-2](https://github.com/olahol/iso-3166-2.js) by [Ola Holmström](https://github.com/olahol). Version 2 is a complete rewrite maintained by MapQuest.
