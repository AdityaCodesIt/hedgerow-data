# Hedgerow Data

[![Validate](https://github.com/hedgerow-garden/hedgerow-data/actions/workflows/validate.yml/badge.svg)](https://github.com/hedgerow-garden/hedgerow-data/actions/workflows/validate.yml)
[![License: CC0-1.0](https://img.shields.io/badge/license-CC0--1.0-green)](LICENSE)

An open dataset of garden crops for home growers: sowing windows relative to
frost, spacing, crop families for rotation, growth habit, and companion pairs.
It is dedicated to the public domain under [CC0 1.0](LICENSE), so anyone can
use it for anything, no attribution required.

[Hedgerow](https://github.com/hedgerow-garden/hedgerow) uses it as its plant
catalog, but nothing here depends on that app.

## Layout

| Path                           | What it holds                                                                         |
| ------------------------------ | ------------------------------------------------------------------------------------- |
| `crops/<id>.yaml`              | One crop per file (what gardeners grow as one kind), varieties nested                 |
| `families.yaml`                | Botanical families, used for crop rotation                                            |
| `companions.yaml`              | Companion pairs: two crops, a kind, a reason, a source                                |
| `references.yaml`              | Every guide, paper, database, and regulation cited, by id, with its address           |
| `pests.yaml`                   | Pests and diseases for IPM: crops attacked, signs, when to scout, controls in order   |
| `sources.yaml`                 | Every source, with its license and URL                                                |
| `icons/<id>.svg`               | One icon per crop; the [style guide](icons/README.md) and [credits](icons/CREDITS.md) |
| `schema/crop.schema.json`      | JSON Schema for a crop file                                                           |
| `schema/source.schema.json`    | JSON Schema for an entry in `sources.yaml`                                            |
| `schema/reference.schema.json` | JSON Schema for an entry in `references.yaml`                                         |
| `scripts/catalog.mjs`          | Validates the data and builds the release file                                        |

Units are metric: centimetres and degrees Celsius. Sowing windows are in weeks
relative to the last spring frost or the first fall frost (negative means
before), with a minimum soil temperature as the fallback where there is no
frost.

## Releases

Each [release](https://github.com/hedgerow-garden/hedgerow-data/releases)
attaches `open-garden-catalog-<version>.json`, `open-garden-icons-<version>.zip`
(the crop icons in `icons/`, with their credits and style guide), their
SHA-256s, and a build provenance attestation covering both. Its notes come from [CHANGELOG.md](CHANGELOG.md), followed
by a generated list of the crops and fields that changed. Verify a download with:

```bash
gh attestation verify open-garden-catalog-<version>.json --owner hedgerow-garden
```

Releases up to v0.3.2 were signed before the repository moved to
hedgerow-garden, as `thedude459/open-garden-data`: verify those with
`--owner thedude459`.

Versions follow semver: minor versions add crops, fields, or list values; a
major version removes or renames something or changes what it means. Crop and
variety ids never change. Apps should skip records they cannot read rather
than refuse the file. See [CONTRIBUTING.md](CONTRIBUTING.md#what-counts-as-a-breaking-change).

## Working on the data

```bash
npm ci
npm run validate   # schema and cross-file checks
npm test
npm run build -- 0.1.0
```

See [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. The
[Hedgerow roadmap](https://github.com/orgs/hedgerow-garden/projects/1) shows which crops and fields are wanted next;
issues labelled
[`good first issue`](https://github.com/hedgerow-garden/hedgerow-data/labels/good%20first%20issue)
and [`help wanted`](https://github.com/hedgerow-garden/hedgerow-data/labels/help%20wanted)
are good places to start.

## Sources and license

The data is CC0 so anyone can use it, which means every value must come from
a source whose terms allow that: contributor curation in your own words, USDA
PLANTS (public domain), Wikidata (CC0), and OpenFarm's CC0 records, each
checked. Extension guides, papers, and seed packets are used for facts only,
written in our own words and cited in `references`. The full list, with
licenses, is in [sources.yaml](sources.yaml).

Not used: Growstuff, Permapeople, and Practical Plants (CC BY-SA would force
the whole dataset to share-alike), PFAF (restrictive terms), and Perenual
(needs a key; its zone and sowing data is thin).

The dataset lives apart from the app so its license, contributors, and
releases are its own: gardeners can fix a sowing window without touching
TypeScript, and other apps can use it without Hedgerow.
