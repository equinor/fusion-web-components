# Change Log

## 3.0.0

### Major Changes

- [#2551](https://github.com/equinor/fusion-web-components/pull/2551) [`729d22d`](https://github.com/equinor/fusion-web-components/commit/729d22d856837b0b645ece6c171f112584f03a8c) Thanks [@chdefrene](https://github.com/chdefrene)! - Use EDS 2.x CSS colour variables so components follow light and dark colour schemes.
  
  Component colours now use `var(--eds-color-…)` semantic variables from `@equinor/eds-tokens` 2.x instead of static `@equinor/fusion-web-theme` colour values and hard-coded colours. No colour literals remain: default values of `--fwc-*` colour custom properties change accordingly, the focus colour follows the EDS 2.x focus token, and shadows use `--eds-elevation-low` and `--eds-elevation-high`.
  
  - Person type avatar colours, the failed-person avatar and markdown code syntax colours now use EDS semantic colours. `<fwc-person-avatar>` renders the failed-person avatar inline, so it follows colour scheme changes; the `resolveFailedAvatarUrl` image for other consumers resolves the colours from the document when it is generated. Failed avatars generated with a custom colour keep that colour. The new `isFailedAvatarUrl` helper identifies the default images.
  - `--fwc-avatar-shadow-color` is removed; override `--fwc-avatar-elevation` instead.
  - The ripple `--mdc-ripple-color` documentation now names the `<fwc-theme>` default.
  
  **Breaking:** components no longer include fallback colours. The host page must load `@equinor/eds-tokens/css/variables` (2.x), and should wrap components in `<fwc-theme>` to choose the colour scheme.

## 2.2.5

### Patch Changes

- [#2498](https://github.com/equinor/fusion-web-components/pull/2498) [`46958a1`](https://github.com/equinor/fusion-web-components/commit/46958a15623857825fe76c8a42e07c315a4118dd) Thanks [@chdefrene](https://github.com/chdefrene)! - Raise `@equinor/fusion-web-theme` to `^0.1.12`, which temporarily keeps native browser controls in light mode.
  
  Ref: equinor/fusion-core-tasks#2120

## 2.2.4

### Patch Changes

- [#2355](https://github.com/equinor/fusion-web-components/pull/2355) [`6762433`](https://github.com/equinor/fusion-web-components/commit/67624331ec9bb357e7309a3ef7f45d0be320efde) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update TypeScript to 7.0.2

## 2.2.3

### Patch Changes

- [#2273](https://github.com/equinor/fusion-web-components/pull/2273) [`de5b4d8`](https://github.com/equinor/fusion-web-components/commit/de5b4d8b4b4006767d7374204d35fa3603cc8be3) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Security patch to override:

  - `fast-uri` <=3.1.1 to 3.1.2

## 2.2.2

### Patch Changes

- [#2261](https://github.com/equinor/fusion-web-components/pull/2261) [`abd3915`](https://github.com/equinor/fusion-web-components/commit/abd39157a95fd9f2ce7f268a4dcf4512dcf0ee5d) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Security patch to override:

  - picomatch >= 4.0.0, < 4.0.4 to 4.0.4
  - serialize-javascript < 7.0.5 to 7.0.5

## 2.2.1

### Patch Changes

- [#2226](https://github.com/equinor/fusion-web-components/pull/2226) [`0c2033a`](https://github.com/equinor/fusion-web-components/commit/0c2033a983deece5461c141fcde6d71b6061f20f) Thanks [@odinr](https://github.com/odinr)! - Remove source maps from build output. Source maps were included in packages but referenced source files that were excluded from npm, making them broken and adding unnecessary size.

## 2.2.0

### Minor Changes

- [#2215](https://github.com/equinor/fusion-web-components/pull/2215) [`ba38e3c`](https://github.com/equinor/fusion-web-components/commit/ba38e3c22bb508d98281d5976202cf9907fa0165) Thanks [@chdefrene](https://github.com/chdefrene)! - Upgrade from TypeScript 5 to 6

## 2.1.2

### Patch Changes

- [#1562](https://github.com/equinor/fusion-web-components/pull/1562) [`150cc60`](https://github.com/equinor/fusion-web-components/commit/150cc606abaf489cbc432326b36af68e45052054) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore(deps): bump lit from 3.1.3 to 3.2.0

## 2.1.1

### Patch Changes

- [#1461](https://github.com/equinor/fusion-web-components/pull/1461) [`0bc06db`](https://github.com/equinor/fusion-web-components/commit/0bc06dbf003e078bf73bf191a0de429ad443f836) Thanks [@eikeland](https://github.com/eikeland)! - Updates fusion-web-theme

## 2.1.0

### Minor Changes

- [#1072](https://github.com/equinor/fusion-web-components/pull/1072) [`67f5368`](https://github.com/equinor/fusion-web-components/commit/67f5368005022dad3c103cc1673e352d6efd65e0) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update lit from 2.7.0 to 3.0.2

## 2.0.1

### Patch Changes

- [#1087](https://github.com/equinor/fusion-web-components/pull/1087) [`bfebb70`](https://github.com/equinor/fusion-web-components/commit/bfebb7056ab6f02fd68dc19700c133327ae13a46) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Add missing default height for skeleton

## 2.0.0

### Major Changes

- [#908](https://github.com/equinor/fusion-web-components/pull/908) [`c786e48`](https://github.com/equinor/fusion-web-components/commit/c786e48e725c06499960193e1a4a7a151f3c722f) Thanks [@odinr](https://github.com/odinr)! - updated skeleton element

  - cleaned up css
  - removed icon
  - removed skeleton wrapper _(DIY)_
  - updated stories

  **BREAKING CHANGES:** icon is now removed from skeleton (BYO in default `slot`)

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
  - @equinor/fusion-wc-core@2.0.0

## 0.2.26

### Patch Changes

- [`c9413be`](https://github.com/equinor/fusion-web-components/commit/c9413beb02b168de63c2f978f121e80fe1b68614) Thanks [@odinr](https://github.com/odinr)! - update package.json

## 0.2.25

### Patch Changes

- [#806](https://github.com/equinor/fusion-web-components/pull/806) [`266cefd`](https://github.com/equinor/fusion-web-components/commit/266cefd493f898f440ce93e92e79964bbd33be59) Thanks [@odinr](https://github.com/odinr)! - move from lerna version to changeset

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.2.14](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-skeleton@0.2.13...@equinor/fusion-wc-skeleton@0.2.14) (2022-02-08)

### Bug Fixes

- add npm ignore to packages ([8a9f436](https://github.com/equinor/fusion-web-components/commit/8a9f436f4d38c0fec431d9388ce3098853f8babc))

## [0.2.9](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-skeleton@0.2.8...@equinor/fusion-wc-skeleton@0.2.9) (2021-10-29)

### Bug Fixes

- fixed styling, documentation and refactoring ([e9d8164](https://github.com/equinor/fusion-web-components/commit/e9d816498e839419af1cbc86041584ee87e59d26))

## [0.2.7](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-skeleton@0.2.6...@equinor/fusion-wc-skeleton@0.2.7) (2021-10-28)

### Bug Fixes

- added documentation to avatar, renamed css variables and changed types to enum ([472d06b](https://github.com/equinor/fusion-web-components/commit/472d06b492642b87aea7c8d04fe2295f626ebb60))
- upgraded package and fixed typings ([72a2269](https://github.com/equinor/fusion-web-components/commit/72a226969cd30445d608cc98be1e61806886936d))

## [0.2.6](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-skeleton@0.2.5...@equinor/fusion-wc-skeleton@0.2.6) (2021-10-27)

### Bug Fixes

- added wrapper component and fixed spacing ([9e3186b](https://github.com/equinor/fusion-web-components/commit/9e3186b5065ef04c354931fffaf68a293d905388))

## [0.2.5](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-skeleton@0.2.4...@equinor/fusion-wc-skeleton@0.2.5) (2021-10-27)

### Bug Fixes

- fixed fluid ([7d255e1](https://github.com/equinor/fusion-web-components/commit/7d255e19609ca9d539e15d36b1c3216c6d046a21))

## [0.2.4](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-skeleton@0.2.3...@equinor/fusion-wc-skeleton@0.2.4) (2021-10-27)

### Bug Fixes

- changed render methods from public to protected and removed icon from text variant ([0d1f77f](https://github.com/equinor/fusion-web-components/commit/0d1f77fa509c8db3f79c5a4360425a19c949297e))

## [0.2.3](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-skeleton@0.2.2...@equinor/fusion-wc-skeleton@0.2.3) (2021-10-26)

### Bug Fixes

- added documentation and icon name attribute ([120732a](https://github.com/equinor/fusion-web-components/commit/120732a00448044f1b81694e3bd5496e324bc547))
- missing package ([6de44af](https://github.com/equinor/fusion-web-components/commit/6de44af69adb1b1ad99f81711995e75b86690fed))

# 0.2.0 (2021-10-01)

### Bug Fixes

- added docs ([f8b2fcf](https://github.com/equinor/fusion-web-components/commit/f8b2fcfeae46ce83526c9da0848002f96f20837b))
- fixed linting ([80db15d](https://github.com/equinor/fusion-web-components/commit/80db15d2aef631a5cbb46eab1c9b6ca9f886cce5))
- removed card component ([2e24e6c](https://github.com/equinor/fusion-web-components/commit/2e24e6c8aec443442d866378bab9e96fb7d0e845))

### Features

- added skeleton component ([24447d6](https://github.com/equinor/fusion-web-components/commit/24447d6e8c1714b3c08e887bcc398a4dca972e61))
