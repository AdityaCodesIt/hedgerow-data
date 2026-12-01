# Working in hedgerow-data

The open plant dataset for [Hedgerow](https://github.com/hedgerow-garden/hedgerow).
Read `CONTRIBUTING.md` (data rules, ids, changelog, releases) before changing
anything. Planned work is the [Hedgerow roadmap](https://github.com/orgs/hedgerow-garden/projects/1) project: issues in
this repository and the app's, each with a horizon (Now, Next, Later).

- `npm run validate` and `npm test` must pass; `npm run format:check` too.
- A change to the data or schema adds a line under **Unreleased** in
  `CHANGELOG.md`.
- Values come from CC0-compatible sources listed in `sources.yaml`, in our
  own words.
- While working, watch for data gaps, performance gains, and pipeline or CI
  improvements outside the task at hand. Do not make them in the same change.
  Open an issue for each right away, in the repository whose files would
  change (the app's for app code): type Feature or Task, the `needs triage`
  label and its `area:` labels, saying what, why, rough size (S under a day, M
  a few days, L longer), and the pull request it was noticed in, and add it to
  the project (`gh project item-add 1 --owner hedgerow-garden --url <issue>`).
  List them in the pull request under **Noticed**, linking each issue. Bugs go
  in an issue too (type Bug, labels `bug` and `needs triage`).
