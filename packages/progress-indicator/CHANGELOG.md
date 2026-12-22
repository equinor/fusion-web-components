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

## 1.1.2

### Patch Changes

- [#1562](https://github.com/equinor/fusion-web-components/pull/1562) [`150cc60`](https://github.com/equinor/fusion-web-components/commit/150cc606abaf489cbc432326b36af68e45052054) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore(deps): bump lit from 3.1.3 to 3.2.0

## 1.1.1

### Patch Changes

- [#1461](https://github.com/equinor/fusion-web-components/pull/1461) [`0bc06db`](https://github.com/equinor/fusion-web-components/commit/0bc06dbf003e078bf73bf191a0de429ad443f836) Thanks [@eikeland](https://github.com/eikeland)! - Updates fusion-web-theme

## 1.1.0

### Minor Changes

- [#1072](https://github.com/equinor/fusion-web-components/pull/1072) [`67f5368`](https://github.com/equinor/fusion-web-components/commit/67f5368005022dad3c103cc1673e352d6efd65e0) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update lit from 2.7.0 to 3.0.2

## 1.0.1

### Patch Changes

- [#1030](https://github.com/equinor/fusion-web-components/pull/1030) [`0b6fe1a`](https://github.com/equinor/fusion-web-components/commit/0b6fe1a577087327122de16e7006fa7c1d7ec0ab) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Update exports to include changelog, readme etc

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

## 0.4.11

### Patch Changes

- [`c9413be`](https://github.com/equinor/fusion-web-components/commit/c9413beb02b168de63c2f978f121e80fe1b68614) Thanks [@odinr](https://github.com/odinr)! - update package.json

## 0.4.10

### Patch Changes

- [#806](https://github.com/equinor/fusion-web-components/pull/806) [`266cefd`](https://github.com/equinor/fusion-web-components/commit/266cefd493f898f440ce93e92e79964bbd33be59) Thanks [@odinr](https://github.com/odinr)! - move from lerna version to changeset

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.4.9](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-progress-indicator@0.4.8...@equinor/fusion-wc-progress-indicator@0.4.9) (2023-06-19)

**Note:** Version bump only for package @equinor/fusion-wc-progress-indicator

## [0.4.8](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-progress-indicator@0.4.7...@equinor/fusion-wc-progress-indicator@0.4.8) (2023-03-24)

**Note:** Version bump only for package @equinor/fusion-wc-progress-indicator

## [0.4.7](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-progress-indicator@0.4.6...@equinor/fusion-wc-progress-indicator@0.4.7) (2023-02-08)

**Note:** Version bump only for package @equinor/fusion-wc-progress-indicator

## [0.4.6](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-progress-indicator@0.4.5...@equinor/fusion-wc-progress-indicator@0.4.6) (2022-11-24)

**Note:** Version bump only for package @equinor/fusion-wc-progress-indicator

## [0.4.5](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-progress-indicator@0.4.4...@equinor/fusion-wc-progress-indicator@0.4.5) (2022-11-07)

**Note:** Version bump only for package @equinor/fusion-wc-progress-indicator

## [0.4.4](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-progress-indicator@0.4.3...@equinor/fusion-wc-progress-indicator@0.4.4) (2022-09-14)

**Note:** Version bump only for package @equinor/fusion-wc-progress-indicator

## [0.4.3](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-progress-indicator@0.4.2...@equinor/fusion-wc-progress-indicator@0.4.3) (2022-03-07)

### Bug Fixes

- **star:** use correct css variable for svg size ([ea59aad](https://github.com/equinor/fusion-web-components/commit/ea59aad0946fb980b9e8ee0081a2099d8d872f3b))

## [0.4.2](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-progress-indicator@0.4.1...@equinor/fusion-wc-progress-indicator@0.4.2) (2022-02-24)

**Note:** Version bump only for package @equinor/fusion-wc-progress-indicator

## [0.4.1](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-progress-indicator@0.4.0...@equinor/fusion-wc-progress-indicator@0.4.1) (2022-02-23)

**Note:** Version bump only for package @equinor/fusion-wc-progress-indicator

# [0.4.0](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-progress-indicator@0.3.0...@equinor/fusion-wc-progress-indicator@0.4.0) (2022-02-21)

### Bug Fixes

- **dots:** removed default prop values ([cf0cd79](https://github.com/equinor/fusion-web-components/commit/cf0cd7954ad9e843608dd23991daac58c5dfb69a))

### Features

- **dots:** dots progress indicator component ([34eebf2](https://github.com/equinor/fusion-web-components/commit/34eebf2e1b2f0a2379b38037ff594dbf61280ecd))

# [0.3.0](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-progress-indicator@0.2.2...@equinor/fusion-wc-progress-indicator@0.3.0) (2022-02-18)

### Bug Fixes

- **circular:** removed unused code and cleaned ([d7af467](https://github.com/equinor/fusion-web-components/commit/d7af46786e4fec0a1017ba2c55e1fc910f60eed7))
- make styling more dynamic ([29d48e4](https://github.com/equinor/fusion-web-components/commit/29d48e4bf41219111415f2da762baf67abb5707d))

### Features

- **circular:** added circular progress indicator ([0465646](https://github.com/equinor/fusion-web-components/commit/0465646c412429c7be42819fbcaaefb68548e9e1))
- **circular:** colors of loader added ([f124c6f](https://github.com/equinor/fusion-web-components/commit/f124c6fef580b5b026e47243c961dfb928cb93ff))
- **circular:** default args for story ([568baba](https://github.com/equinor/fusion-web-components/commit/568babac61959a342c95ff46c14a3b8f504eb7cd))
- **circular:** sizes ([f4ce1a8](https://github.com/equinor/fusion-web-components/commit/f4ce1a84f52f9d4990b1db64a14812b6c6532121))
- **circular:** Sizes in small, medium etc ([d2305fc](https://github.com/equinor/fusion-web-components/commit/d2305fc525c609c9947cfdcc01518c8b217e5a2d))

## [0.2.2](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-progress-indicator@0.2.1...@equinor/fusion-wc-progress-indicator@0.2.2) (2022-02-08)

### Bug Fixes

- add npm ignore to packages ([8a9f436](https://github.com/equinor/fusion-web-components/commit/8a9f436f4d38c0fec431d9388ce3098853f8babc))

## [0.2.1](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-progress-indicator@0.2.0...@equinor/fusion-wc-progress-indicator@0.2.1) (2022-02-08)

### Bug Fixes

- export default class ([04083b0](https://github.com/equinor/fusion-web-components/commit/04083b06c0475de2a9d7ef8cf8b0f50be8fe42d4))

# 0.2.0 (2022-02-08)

### Features

- rename loader to progress-indicator ([5459d2d](https://github.com/equinor/fusion-web-components/commit/5459d2d6f890447f7d741b17fcdd6604ff8c6ff5))

## [0.1.1](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-loader@0.1.0...@equinor/fusion-wc-loader@0.1.1) (2022-02-07)

### Bug Fixes

- **loader:** remove logging ([2208185](https://github.com/equinor/fusion-web-components/commit/22081856e05d34cce57ee54963bd125cf7fa6a73))

# 0.1.0 (2022-02-07)

### Bug Fixes

- **loader:** copy paste touch up ([5bc4e76](https://github.com/equinor/fusion-web-components/commit/5bc4e76d1475b4e18bb84c4487ada806b3d3333b))

### Features

- add loading element ([09bbc8e](https://github.com/equinor/fusion-web-components/commit/09bbc8ead8a0b0d1573e78d1ff5f21d363aa5db7))
