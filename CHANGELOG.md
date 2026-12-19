# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- Rebuilt the public portfolio: editorial home page, expanded about page with
  career, stack, operations, open-source projects and all certificates,
  refreshed project list and detail pages, a new contact page, navigation and
  footer.
- The newsletter page now only describes what the newsletter actually covers.
- Neutral wording for the GitHub App integration in the governance
  documentation (`RELEASING.md`, staged workflow notes).

### Added

- Bilingual public interface (German/English) stored in a `locale` cookie,
  with both dictionaries in `lib/i18n.ts` and a parity test.
- Release and governance baseline: this changelog, `RELEASING.md`,
  GitHub release-note categories (`.github/release.yml`), issue and pull
  request templates, and the staged closed-issue checkbox guard
  (`.github/closed-issue-checkbox-guard.workflow.yml`, activation is an
  owner step because the GitHub App integration cannot write workflows).

## [1.0] - 2025-04-17

Initial GitHub release "Portfolio - Initial Release" (tag `v1.0`,
`package.json` version `1.0.0`). Future releases use full SemVer tags
`vX.Y.Z`; see `RELEASING.md`.
