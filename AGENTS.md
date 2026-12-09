# Working in hedgerow-data

The open plant dataset for [Hedgerow](https://github.com/hedgerow-garden/hedgerow).
Read `CONTRIBUTING.md` (data rules, ids, changelog, releases) before changing
anything. Planned work is the [Hedgerow roadmap](https://github.com/orgs/hedgerow-garden/projects/1) project: issues in
this repository and the app's, each with a horizon (Now, Next, Later).

- `npm run validate` and `npm test` must pass; `npm run format:check` too.
- A change to the data or schema adds a line under **Unreleased** in
  `CHANGELOG.md`.
- Values are facts in our own words; nothing is copied except Wikidata's
  taxonomy (CC0). Never copy from a share-alike or non-commercial source.
- Every value a crop has cites where it comes from: each field, from names
  and spacing to soil pH, crop coefficients, windows, varieties, and the
  facts in `notes`, is named in the crop's `references`; every crop cites
  Wikidata for `scientificName` and `family`. Never add or change a value
  without its reference.
- A guide, paper, database, or regulation is added to `references.yaml`
  before anything cites it, with what `schema/reference.schema.json`
  requires: `id`, `title`, `publisher`, `kind`, and an https `url` (or a
  `note` saying why there is none); `authors` and `year` where known. The
  validator fails on an
  entry that breaks its schema and on a citation of an id that is not there.
- Crops written before this rule are listed under `references` in
  `npm run report` until they are cited (#78); a crop you touch is cited in
  full in the same change.
- While working, watch for data gaps, performance gains, and pipeline or CI
  improvements outside the task at hand. Do not make them in the same change.
  Open an issue for each right away, in the repository whose files would
  change (the app's for app code): type Feature or Task, the `needs triage`
  label and its `area:` labels, saying what, why, rough size (S under a day, M
  a few days, L longer), and the pull request it was noticed in, and add it to
  the project (`gh project item-add 1 --owner hedgerow-garden --url <issue>`).
  List them in the pull request under **Noticed**, linking each issue. Bugs go
  in an issue too (type Bug, labels `bug` and `needs triage`).
