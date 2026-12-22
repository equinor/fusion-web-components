# Change Log

## 2.0.1

### Patch Changes

- [#2594](https://github.com/equinor/fusion-web-components/pull/2594) [`ed40901`](https://github.com/equinor/fusion-web-components/commit/ed40901c2720a8126f69e384998242c58ac85d52) Thanks [@fusion-greenkeeper](https://github.com/apps/fusion-greenkeeper)! - Update Fusion web theme dependency to 0.2.0.

## 2.0.0

### Major Changes

- [#2551](https://github.com/equinor/fusion-web-components/pull/2551) [`729d22d`](https://github.com/equinor/fusion-web-components/commit/729d22d856837b0b645ece6c171f112584f03a8c) Thanks [@chdefrene](https://github.com/chdefrene)! - Use EDS 2.x CSS colour variables so components follow light and dark colour schemes.
  
  Component colours now use `var(--eds-color-…)` semantic variables from `@equinor/eds-tokens` 2.x instead of static `@equinor/fusion-web-theme` colour values and hard-coded colours. No colour literals remain: default values of `--fwc-*` colour custom properties change accordingly, the focus colour follows the EDS 2.x focus token, and shadows use `--eds-elevation-low` and `--eds-elevation-high`.
  
  - Person type avatar colours, the failed-person avatar and markdown code syntax colours now use EDS semantic colours. `<fwc-person-avatar>` renders the failed-person avatar inline, so it follows colour scheme changes; the `resolveFailedAvatarUrl` image for other consumers resolves the colours from the document when it is generated. Failed avatars generated with a custom colour keep that colour. The new `isFailedAvatarUrl` helper identifies the default images.
  - `--fwc-avatar-shadow-color` is removed; override `--fwc-avatar-elevation` instead.
  - The ripple `--mdc-ripple-color` documentation now names the `<fwc-theme>` default.
  
  **Breaking:** components no longer include fallback colours. The host page must load `@equinor/eds-tokens/css/variables` (2.x), and should wrap components in `<fwc-theme>` to choose the colour scheme.

### Patch Changes

- Updated dependencies [[`729d22d`](https://github.com/equinor/fusion-web-components/commit/729d22d856837b0b645ece6c171f112584f03a8c)]:
  - @equinor/fusion-wc-checkbox@2.0.0
  - @equinor/fusion-wc-divider@2.0.0
  - @equinor/fusion-wc-radio@2.0.0

## 1.2.5

### Patch Changes

- [#2498](https://github.com/equinor/fusion-web-components/pull/2498) [`46958a1`](https://github.com/equinor/fusion-web-components/commit/46958a15623857825fe76c8a42e07c315a4118dd) Thanks [@chdefrene](https://github.com/chdefrene)! - Raise `@equinor/fusion-web-theme` to `^0.1.12`, which temporarily keeps native browser controls in light mode.
  
  Ref: equinor/fusion-core-tasks#2120

## 1.2.4

### Patch Changes

- [#2355](https://github.com/equinor/fusion-web-components/pull/2355) [`6762433`](https://github.com/equinor/fusion-web-components/commit/67624331ec9bb357e7309a3ef7f45d0be320efde) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update TypeScript to 7.0.2

## 1.2.3

### Patch Changes

- [#2273](https://github.com/equinor/fusion-web-components/pull/2273) [`de5b4d8`](https://github.com/equinor/fusion-web-components/commit/de5b4d8b4b4006767d7374204d35fa3603cc8be3) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Security patch to override:

  - `fast-uri` <=3.1.1 to 3.1.2

## 1.2.2

### Patch Changes

- [#2261](https://github.com/equinor/fusion-web-components/pull/2261) [`abd3915`](https://github.com/equinor/fusion-web-components/commit/abd39157a95fd9f2ce7f268a4dcf4512dcf0ee5d) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Security patch to override:

  - picomatch >= 4.0.0, < 4.0.4 to 4.0.4
  - serialize-javascript < 7.0.5 to 7.0.5

## 1.2.1

### Patch Changes

- [#2226](https://github.com/equinor/fusion-web-components/pull/2226) [`0c2033a`](https://github.com/equinor/fusion-web-components/commit/0c2033a983deece5461c141fcde6d71b6061f20f) Thanks [@odinr](https://github.com/odinr)! - Remove source maps from build output. Source maps were included in packages but referenced source files that were excluded from npm, making them broken and adding unnecessary size.

## 1.2.0

### Minor Changes

- [#2215](https://github.com/equinor/fusion-web-components/pull/2215) [`ba38e3c`](https://github.com/equinor/fusion-web-components/commit/ba38e3c22bb508d98281d5976202cf9907fa0165) Thanks [@chdefrene](https://github.com/chdefrene)! - Upgrade from TypeScript 5 to 6

### Patch Changes

- Updated dependencies [[`ba38e3c`](https://github.com/equinor/fusion-web-components/commit/ba38e3c22bb508d98281d5976202cf9907fa0165)]:
  - @equinor/fusion-wc-checkbox@1.2.0
  - @equinor/fusion-wc-divider@1.2.0
  - @equinor/fusion-wc-radio@1.2.0
  - @equinor/fusion-wc-icon@2.4.0

## 1.1.4

### Patch Changes

- [#1858](https://github.com/equinor/fusion-web-components/pull/1858) [`44e2503`](https://github.com/equinor/fusion-web-components/commit/44e2503f51a98131963d29200ed295416c0fa452) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Updating package exports to be supportive of latest node versions and clients using bundler as moduleresolution

## 1.1.3

### Patch Changes

- [#1562](https://github.com/equinor/fusion-web-components/pull/1562) [`150cc60`](https://github.com/equinor/fusion-web-components/commit/150cc606abaf489cbc432326b36af68e45052054) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore(deps): bump lit from 3.1.3 to 3.2.0

- Updated dependencies [[`150cc60`](https://github.com/equinor/fusion-web-components/commit/150cc606abaf489cbc432326b36af68e45052054)]:
  - @equinor/fusion-wc-checkbox@1.1.2
  - @equinor/fusion-wc-divider@1.1.2
  - @equinor/fusion-wc-icon@2.3.1
  - @equinor/fusion-wc-radio@1.1.2

## 1.1.2

### Patch Changes

- [#1461](https://github.com/equinor/fusion-web-components/pull/1461) [`0bc06db`](https://github.com/equinor/fusion-web-components/commit/0bc06dbf003e078bf73bf191a0de429ad443f836) Thanks [@eikeland](https://github.com/eikeland)! - Updates fusion-web-theme

- Updated dependencies [[`0bc06db`](https://github.com/equinor/fusion-web-components/commit/0bc06dbf003e078bf73bf191a0de429ad443f836)]:
  - @equinor/fusion-wc-checkbox@1.1.1
  - @equinor/fusion-wc-divider@1.1.1
  - @equinor/fusion-wc-radio@1.1.1

## 1.1.1

### Patch Changes

- [#1310](https://github.com/equinor/fusion-web-components/pull/1310) [`69c55ae`](https://github.com/equinor/fusion-web-components/commit/69c55ae9d183c841470ddddafb29c337643ec04a) Thanks [@eikeland](https://github.com/eikeland)! - Export components from fwc-list

## 1.1.0

### Minor Changes

- [#1072](https://github.com/equinor/fusion-web-components/pull/1072) [`67f5368`](https://github.com/equinor/fusion-web-components/commit/67f5368005022dad3c103cc1673e352d6efd65e0) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update lit from 2.7.0 to 3.0.2

### Patch Changes

- [#1072](https://github.com/equinor/fusion-web-components/pull/1072) [`67f5368`](https://github.com/equinor/fusion-web-components/commit/67f5368005022dad3c103cc1673e352d6efd65e0) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update types to handle lit 3.0.2 + use @queryAssignedElements instead of @queryAssignedNodes

- Updated dependencies [[`67f5368`](https://github.com/equinor/fusion-web-components/commit/67f5368005022dad3c103cc1673e352d6efd65e0)]:
  - @equinor/fusion-wc-checkbox@1.1.0
  - @equinor/fusion-wc-divider@1.1.0
  - @equinor/fusion-wc-radio@1.1.0
  - @equinor/fusion-wc-icon@2.3.0

## 1.0.5

### Patch Changes

- [#1066](https://github.com/equinor/fusion-web-components/pull/1066) [`e514ba1`](https://github.com/equinor/fusion-web-components/commit/e514ba11f3cfcdea293e1ad94ea6c8d01e7ffd16) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Update exports to include changelog, readme etc

## 1.0.4

### Patch Changes

- Updated dependencies [[`4b3c985`](https://github.com/equinor/fusion-web-components/commit/4b3c9852192fc800a883570948e6b80e2d62ebad), [`fddbde6`](https://github.com/equinor/fusion-web-components/commit/fddbde66a29a981df88aeb041c37512bf8f8c7b4)]:
  - @equinor/fusion-wc-divider@1.0.1
  - @equinor/fusion-wc-radio@1.0.1

## 1.0.3

### Patch Changes

- [#973](https://github.com/equinor/fusion-web-components/pull/973) [`6c5c55e`](https://github.com/equinor/fusion-web-components/commit/6c5c55e9af7bfa107b74ce4791a884b1081a6f63) Thanks [@odinr](https://github.com/odinr)! - minor tweaks to markup and css

- Updated dependencies [[`68ecc45`](https://github.com/equinor/fusion-web-components/commit/68ecc45544fbb3de9db701831b50d669dce02133)]:
  - @equinor/fusion-wc-icon@2.2.0

## 1.0.2

### Patch Changes

- Updated dependencies [[`c786e48`](https://github.com/equinor/fusion-web-components/commit/c786e48e725c06499960193e1a4a7a151f3c722f)]:
  - @equinor/fusion-wc-checkbox@1.0.1

## 1.0.1

### Patch Changes

- Updated dependencies [[`aeed5b1`](https://github.com/equinor/fusion-web-components/commit/aeed5b1d0bf8f540ec86ad1e28d09b1c2d0348a9)]:
  - @equinor/fusion-wc-icon@2.1.0

## 1.0.0

### Major Changes

- [#868](https://github.com/equinor/fusion-web-components/pull/868) [`a31dd11`](https://github.com/equinor/fusion-web-components/commit/a31dd11a7b8f5515cc62344849b2ce765861267a) Thanks [@odinr](https://github.com/odinr)! - initial update to pnpm

  - update all packages to use workspace for local packages
  - fix all missing references
  - cleanup root scripts
  - update lerna config

  > moved to major since so many packages had missing deps (resolved threw peer deps)
  >
  > this might alter render and cause 'correct' behavior, but current relays on 'wrong'

### Patch Changes

- Updated dependencies [[`a31dd11`](https://github.com/equinor/fusion-web-components/commit/a31dd11a7b8f5515cc62344849b2ce765861267a)]:
  - @equinor/fusion-wc-checkbox@1.0.0
  - @equinor/fusion-wc-divider@1.0.0
  - @equinor/fusion-wc-radio@1.0.0
  - @equinor/fusion-wc-core@2.0.0
  - @equinor/fusion-wc-icon@2.0.0

## 0.4.1

### Patch Changes

- [`c9413be`](https://github.com/equinor/fusion-web-components/commit/c9413beb02b168de63c2f978f121e80fe1b68614) Thanks [@odinr](https://github.com/odinr)! - update package.json

## 0.4.0

### Minor Changes

- [#806](https://github.com/equinor/fusion-web-components/pull/806) [`266cefd`](https://github.com/equinor/fusion-web-components/commit/266cefd493f898f440ce93e92e79964bbd33be59) Thanks [@odinr](https://github.com/odinr)! - re-aligned list item to mdc base

  - added base padding of list padding
  - added padding for list items
  - added background color to list items
  - added interactive color for list item
  - reset render function (now overrides slots `graphic` and `meta`)

### Patch Changes

- [#806](https://github.com/equinor/fusion-web-components/pull/806) [`266cefd`](https://github.com/equinor/fusion-web-components/commit/266cefd493f898f440ce93e92e79964bbd33be59) Thanks [@odinr](https://github.com/odinr)! - move from lerna version to changeset

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.3.5](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.3.4...@equinor/fusion-wc-list@0.3.5) (2023-06-19)

**Note:** Version bump only for package @equinor/fusion-wc-list

## [0.3.4](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.3.3...@equinor/fusion-wc-list@0.3.4) (2023-03-24)

**Note:** Version bump only for package @equinor/fusion-wc-list

## [0.3.3](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.3.2...@equinor/fusion-wc-list@0.3.3) (2023-02-08)

**Note:** Version bump only for package @equinor/fusion-wc-list

## [0.3.2](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.3.1...@equinor/fusion-wc-list@0.3.2) (2023-02-07)

**Note:** Version bump only for package @equinor/fusion-wc-list

## [0.3.1](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.3.0...@equinor/fusion-wc-list@0.3.1) (2022-11-24)

**Note:** Version bump only for package @equinor/fusion-wc-list

# [0.3.0](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.2.2...@equinor/fusion-wc-list@0.3.0) (2022-11-08)

### Features

- **searchabledropdown:** multiple selections and section and icons ([7adf375](https://github.com/equinor/fusion-web-components/commit/7adf375fee31430d627bd8bb0b205c1079b2dc9b))

## [0.2.2](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.2.1...@equinor/fusion-wc-list@0.2.2) (2022-11-07)

**Note:** Version bump only for package @equinor/fusion-wc-list

## [0.2.1](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.2.0...@equinor/fusion-wc-list@0.2.1) (2022-09-14)

**Note:** Version bump only for package @equinor/fusion-wc-list

# [0.2.0](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.24...@equinor/fusion-wc-list@0.2.0) (2022-03-21)

### Features

- **menu:** initial menu component creation ([17dbdf1](https://github.com/equinor/fusion-web-components/commit/17dbdf103086a85b98698ad7e5ce9322f80b005a))

## [0.1.24](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.23...@equinor/fusion-wc-list@0.1.24) (2022-02-24)

**Note:** Version bump only for package @equinor/fusion-wc-list

## [0.1.23](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.22...@equinor/fusion-wc-list@0.1.23) (2022-02-23)

**Note:** Version bump only for package @equinor/fusion-wc-list

## [0.1.22](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.21...@equinor/fusion-wc-list@0.1.22) (2022-02-18)

**Note:** Version bump only for package @equinor/fusion-wc-list

## [0.1.21](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.20...@equinor/fusion-wc-list@0.1.21) (2022-02-08)

### Bug Fixes

- add npm ignore to packages ([8a9f436](https://github.com/equinor/fusion-web-components/commit/8a9f436f4d38c0fec431d9388ce3098853f8babc))

## [0.1.20](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.19...@equinor/fusion-wc-list@0.1.20) (2022-02-08)

**Note:** Version bump only for package @equinor/fusion-wc-list

## [0.1.19](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.18...@equinor/fusion-wc-list@0.1.19) (2022-02-07)

**Note:** Version bump only for package @equinor/fusion-wc-list

## [0.1.18](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.17...@equinor/fusion-wc-list@0.1.18) (2022-02-07)

**Note:** Version bump only for package @equinor/fusion-wc-list

## [0.1.17](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.16...@equinor/fusion-wc-list@0.1.17) (2022-01-19)

**Note:** Version bump only for package @equinor/fusion-wc-list

## [0.1.16](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.15...@equinor/fusion-wc-list@0.1.16) (2021-12-17)

### Bug Fixes

- **List:** Add overflow hidden to list element ([cadd0e1](https://github.com/equinor/fusion-web-components/commit/cadd0e15596fd67b72823bf7f926cc96332055be))

## [0.1.15](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.14...@equinor/fusion-wc-list@0.1.15) (2021-10-29)

**Note:** Version bump only for package @equinor/fusion-wc-list

## [0.1.14](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.13...@equinor/fusion-wc-list@0.1.14) (2021-10-28)

**Note:** Version bump only for package @equinor/fusion-wc-list

## [0.1.13](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.12...@equinor/fusion-wc-list@0.1.13) (2021-10-28)

### Bug Fixes

- updated packages ([b752691](https://github.com/equinor/fusion-web-components/commit/b75269105063dfbb150432bd86426e33d67ba869))

## [0.1.12](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.11...@equinor/fusion-wc-list@0.1.12) (2021-10-27)

**Note:** Version bump only for package @equinor/fusion-wc-list

## [0.1.11](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.10...@equinor/fusion-wc-list@0.1.11) (2021-10-22)

**Note:** Version bump only for package @equinor/fusion-wc-list

## [0.1.10](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.9...@equinor/fusion-wc-list@0.1.10) (2021-10-22)

### Bug Fixes

- added docs and fixed several bugs with refactoring ([85348c9](https://github.com/equinor/fusion-web-components/commit/85348c9ca4a3520b208375012e94cbec5064286a))

## [0.1.9](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.8...@equinor/fusion-wc-list@0.1.9) (2021-10-21)

**Note:** Version bump only for package @equinor/fusion-wc-list

## [0.1.8](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.7...@equinor/fusion-wc-list@0.1.8) (2021-10-20)

### Bug Fixes

- fixed exports and refactored package structure ([268d905](https://github.com/equinor/fusion-web-components/commit/268d9055d4cb652d063fdfe729fcbeedf1c37f49))

## [0.1.7](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.6...@equinor/fusion-wc-list@0.1.7) (2021-10-19)

### Bug Fixes

- fixed tag exports ([0da0968](https://github.com/equinor/fusion-web-components/commit/0da0968d9fe46a1e529b6c35fc16be02b6616be5))

## [0.1.6](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.5...@equinor/fusion-wc-list@0.1.6) (2021-10-07)

**Note:** Version bump only for package @equinor/fusion-wc-list

## [0.1.5](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.4...@equinor/fusion-wc-list@0.1.5) (2021-10-05)

**Note:** Version bump only for package @equinor/fusion-wc-list

## [0.1.4](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.3...@equinor/fusion-wc-list@0.1.4) (2021-09-30)

**Note:** Version bump only for package @equinor/fusion-wc-list

## [0.1.3](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.2...@equinor/fusion-wc-list@0.1.3) (2021-09-29)

### Bug Fixes

- fixed readme ([6cd63ed](https://github.com/equinor/fusion-web-components/commit/6cd63edcd860620e7ef095d35d63159a1eb10bd9))

## [0.1.2](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-list@0.1.1...@equinor/fusion-wc-list@0.1.2) (2021-09-23)

### Bug Fixes

- import of lit ([44137af](https://github.com/equinor/fusion-web-components/commit/44137afb8005ca17af94f14dabe4a427c31391df))

## 0.1.1 (2021-09-23)

### Bug Fixes

- upgraded lit-element and lit-html and fixed styling for graphics ([85e1b4b](https://github.com/equinor/fusion-web-components/commit/85e1b4b92eea208fb4cf4918777b9e36637949cf))
