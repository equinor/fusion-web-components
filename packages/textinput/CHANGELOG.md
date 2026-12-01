# Change Log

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

### Patch Changes

- Updated dependencies [[`ba38e3c`](https://github.com/equinor/fusion-web-components/commit/ba38e3c22bb508d98281d5976202cf9907fa0165)]:
  - @equinor/fusion-wc-icon@2.4.0

## 1.1.4

### Patch Changes

- [#1775](https://github.com/equinor/fusion-web-components/pull/1775) [`546dd16`](https://github.com/equinor/fusion-web-components/commit/546dd168db71e881d7b7151478ef4adb62e6fb09) Thanks [@odinr](https://github.com/odinr)! - Resolved an issue where the `TextInputElement.firstUpdated` method did not call `super`, preventing the MDC foundation from initializing properly.

## 1.1.3

### Patch Changes

- [#1764](https://github.com/equinor/fusion-web-components/pull/1764) [`eb388db`](https://github.com/equinor/fusion-web-components/commit/eb388dbe5b5c9fb4b9d84811a26a1bb0ef725062) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Add support for autocomplete attribute

## 1.1.2

### Patch Changes

- [#1562](https://github.com/equinor/fusion-web-components/pull/1562) [`150cc60`](https://github.com/equinor/fusion-web-components/commit/150cc606abaf489cbc432326b36af68e45052054) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore(deps): bump lit from 3.1.3 to 3.2.0

- Updated dependencies [[`150cc60`](https://github.com/equinor/fusion-web-components/commit/150cc606abaf489cbc432326b36af68e45052054)]:
  - @equinor/fusion-wc-icon@2.3.1

## 1.1.1

### Patch Changes

- [#1461](https://github.com/equinor/fusion-web-components/pull/1461) [`0bc06db`](https://github.com/equinor/fusion-web-components/commit/0bc06dbf003e078bf73bf191a0de429ad443f836) Thanks [@eikeland](https://github.com/eikeland)! - Updates fusion-web-theme

## 1.1.0

### Minor Changes

- [#1072](https://github.com/equinor/fusion-web-components/pull/1072) [`67f5368`](https://github.com/equinor/fusion-web-components/commit/67f5368005022dad3c103cc1673e352d6efd65e0) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update lit from 2.7.0 to 3.0.2

### Patch Changes

- Updated dependencies [[`67f5368`](https://github.com/equinor/fusion-web-components/commit/67f5368005022dad3c103cc1673e352d6efd65e0)]:
  - @equinor/fusion-wc-icon@2.3.0

## 1.0.3

### Patch Changes

- [#1023](https://github.com/equinor/fusion-web-components/pull/1023) [`0aaa4ad`](https://github.com/equinor/fusion-web-components/commit/0aaa4ad08f505e3fbe1f90fe3b62cff0be6a8e3f) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Add `TextInputElementProps` and update exports to include changelog, readme etc

## 1.0.2

### Patch Changes

- Updated dependencies [[`68ecc45`](https://github.com/equinor/fusion-web-components/commit/68ecc45544fbb3de9db701831b50d669dce02133)]:
  - @equinor/fusion-wc-icon@2.2.0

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
  - @equinor/fusion-wc-core@2.0.0
  - @equinor/fusion-wc-icon@2.0.0

## 0.5.21

### Patch Changes

- [`c9413be`](https://github.com/equinor/fusion-web-components/commit/c9413beb02b168de63c2f978f121e80fe1b68614) Thanks [@odinr](https://github.com/odinr)! - update package.json

## 0.5.20

### Patch Changes

- [#806](https://github.com/equinor/fusion-web-components/pull/806) [`266cefd`](https://github.com/equinor/fusion-web-components/commit/266cefd493f898f440ce93e92e79964bbd33be59) Thanks [@odinr](https://github.com/odinr)! - move from lerna version to changeset

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.5.19](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.5.18...@equinor/fusion-wc-textinput@0.5.19) (2023-06-19)

**Note:** Version bump only for package @equinor/fusion-wc-textinput

## [0.5.18](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.5.17...@equinor/fusion-wc-textinput@0.5.18) (2023-03-24)

**Note:** Version bump only for package @equinor/fusion-wc-textinput

## [0.5.17](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.5.16...@equinor/fusion-wc-textinput@0.5.17) (2023-02-08)

**Note:** Version bump only for package @equinor/fusion-wc-textinput

## [0.5.16](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.5.15...@equinor/fusion-wc-textinput@0.5.16) (2023-02-07)

**Note:** Version bump only for package @equinor/fusion-wc-textinput

## [0.5.15](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.5.14...@equinor/fusion-wc-textinput@0.5.15) (2022-11-24)

**Note:** Version bump only for package @equinor/fusion-wc-textinput

## [0.5.14](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.5.13...@equinor/fusion-wc-textinput@0.5.14) (2022-11-07)

**Note:** Version bump only for package @equinor/fusion-wc-textinput

## [0.5.13](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.5.12...@equinor/fusion-wc-textinput@0.5.13) (2022-09-14)

**Note:** Version bump only for package @equinor/fusion-wc-textinput

## [0.5.12](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.5.11...@equinor/fusion-wc-textinput@0.5.12) (2022-02-24)

**Note:** Version bump only for package @equinor/fusion-wc-textinput

## [0.5.11](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.5.10...@equinor/fusion-wc-textinput@0.5.11) (2022-02-23)

**Note:** Version bump only for package @equinor/fusion-wc-textinput

## [0.5.10](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.5.9...@equinor/fusion-wc-textinput@0.5.10) (2022-02-18)

**Note:** Version bump only for package @equinor/fusion-wc-textinput

## [0.5.9](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.5.8...@equinor/fusion-wc-textinput@0.5.9) (2022-02-08)

### Bug Fixes

- add npm ignore to packages ([8a9f436](https://github.com/equinor/fusion-web-components/commit/8a9f436f4d38c0fec431d9388ce3098853f8babc))

## [0.5.8](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.5.7...@equinor/fusion-wc-textinput@0.5.8) (2022-02-08)

**Note:** Version bump only for package @equinor/fusion-wc-textinput

## [0.5.7](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.5.6...@equinor/fusion-wc-textinput@0.5.7) (2022-02-07)

**Note:** Version bump only for package @equinor/fusion-wc-textinput

## [0.5.6](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.5.5...@equinor/fusion-wc-textinput@0.5.6) (2022-02-07)

**Note:** Version bump only for package @equinor/fusion-wc-textinput

## [0.5.5](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.5.4...@equinor/fusion-wc-textinput@0.5.5) (2022-01-19)

**Note:** Version bump only for package @equinor/fusion-wc-textinput

## [0.5.4](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.5.3...@equinor/fusion-wc-textinput@0.5.4) (2021-10-29)

**Note:** Version bump only for package @equinor/fusion-wc-textinput

## [0.5.3](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.5.2...@equinor/fusion-wc-textinput@0.5.3) (2021-10-28)

### Bug Fixes

- updated packages ([b752691](https://github.com/equinor/fusion-web-components/commit/b75269105063dfbb150432bd86426e33d67ba869))

## [0.5.2](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.5.1...@equinor/fusion-wc-textinput@0.5.2) (2021-10-22)

**Note:** Version bump only for package @equinor/fusion-wc-textinput

## [0.5.1](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.5.0...@equinor/fusion-wc-textinput@0.5.1) (2021-10-21)

**Note:** Version bump only for package @equinor/fusion-wc-textinput

# [0.5.0](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.4.0...@equinor/fusion-wc-textinput@0.5.0) (2021-10-07)

### Features

- **textinput:** allow dense ([2640cfd](https://github.com/equinor/fusion-web-components/commit/2640cfdc13a6e61b901aff6de989e8a8ff13276f))

# [0.4.0](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.3.2...@equinor/fusion-wc-textinput@0.4.0) (2021-09-30)

### Features

- **textinput:** allow static error message ([60617b9](https://github.com/equinor/fusion-web-components/commit/60617b92caf79180b7b1c93be2fd57d981389d0a))

## [0.3.2](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.3.1...@equinor/fusion-wc-textinput@0.3.2) (2021-09-23)

### Bug Fixes

- fixed lit imports ([1c15f6b](https://github.com/equinor/fusion-web-components/commit/1c15f6b865b9e43193942610f881ed1bc74a623c))

## [0.3.1](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.3.0...@equinor/fusion-wc-textinput@0.3.1) (2021-09-23)

### Bug Fixes

- upgraded lit-element and lit-html to lit 2.0.0 with other packages ([93cd2f9](https://github.com/equinor/fusion-web-components/commit/93cd2f997d6045fd5ab69fe05ccee5acfa861ad7))

# [0.3.0](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.2.11...@equinor/fusion-wc-textinput@0.3.0) (2021-09-21)

### Features

- allow reset of validity message ([f03f5e0](https://github.com/equinor/fusion-web-components/commit/f03f5e06b11b42a792d922d602f8b400b8cebea0))

## [0.2.11](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.2.10...@equinor/fusion-wc-textinput@0.2.11) (2021-09-01)

**Note:** Version bump only for package @equinor/fusion-wc-textinput

## [0.2.10](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.2.9...@equinor/fusion-wc-textinput@0.2.10) (2021-08-13)

### Bug Fixes

- fixed dependencies... again... and fixed export of date ([7cefc47](https://github.com/equinor/fusion-web-components/commit/7cefc47b307e67c3a79c41579e07ece70c2e0728))

## [0.2.9](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.2.8...@equinor/fusion-wc-textinput@0.2.9) (2021-08-13)

### Bug Fixes

- fixed dependencies for all packages ([9a78b73](https://github.com/equinor/fusion-web-components/commit/9a78b73068685cd4d096fdea1e8501464c18a51c))

## [0.2.8](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.2.7...@equinor/fusion-wc-textinput@0.2.8) (2021-08-13)

### Bug Fixes

- upgraded packages ([edc5862](https://github.com/equinor/fusion-web-components/commit/edc58624c3921ef6c77020dd3a026f40ed1dd5f2))

## [0.2.7](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.2.6...@equinor/fusion-wc-textinput@0.2.7) (2021-08-12)

### Bug Fixes

- fixed type exports ([e7e19a5](https://github.com/equinor/fusion-web-components/commit/e7e19a59c3db40b20d29f9ea888614a188a2fcc4))
- replaced props interfaces with type ([39cc307](https://github.com/equinor/fusion-web-components/commit/39cc3078b3bb217587f5eb39020a312cb859bb96))

## [0.2.6](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.2.5...@equinor/fusion-wc-textinput@0.2.6) (2021-08-05)

### Bug Fixes

- fixed typing ([b6896e6](https://github.com/equinor/fusion-web-components/commit/b6896e6339ad625c02be505e1313a0619e4b8da1))

## [0.2.5](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.2.4...@equinor/fusion-wc-textinput@0.2.5) (2021-08-02)

### Bug Fixes

- fixed readme ([aab6598](https://github.com/equinor/fusion-web-components/commit/aab65980393fcbc276446939e2838adc90aeb367))
- fixed type ([416c4a8](https://github.com/equinor/fusion-web-components/commit/416c4a8464d703b02f8321f86320a212c4744604))
- fixed typing and upgraded packages ([107f9d2](https://github.com/equinor/fusion-web-components/commit/107f9d26ae710ba062906f1bf3466231885a6be9))

## [0.2.4](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.2.3...@equinor/fusion-wc-textinput@0.2.4) (2021-07-20)

### Bug Fixes

- fixed icon and ripple ([0f6bf17](https://github.com/equinor/fusion-web-components/commit/0f6bf17ad6bc4e537afbbac31d93f6ddd35ce096))

## [0.2.3](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.2.2...@equinor/fusion-wc-textinput@0.2.3) (2021-07-15)

**Note:** Version bump only for package @equinor/fusion-wc-textinput

## [0.2.2](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.2.1...@equinor/fusion-wc-textinput@0.2.2) (2021-07-01)

### Bug Fixes

- added export for styles ([aff5cf3](https://github.com/equinor/fusion-web-components/commit/aff5cf3799b7d10929136638ec7aed34a383e1cd))

## [0.2.1](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-textinput@0.2.0...@equinor/fusion-wc-textinput@0.2.1) (2021-06-16)

### Bug Fixes

- removed comment ([eeb4936](https://github.com/equinor/fusion-web-components/commit/eeb4936fd943c08811d108f1fbc8e28cd9e5f0c6))

# 0.2.0 (2021-06-16)

### Bug Fixes

- added stories and fixed readme ([f1c5d5d](https://github.com/equinor/fusion-web-components/commit/f1c5d5d8e5f7b8c8c07a90331452c4524df62ab7))
- fixed linting ([2197971](https://github.com/equinor/fusion-web-components/commit/2197971a81723f0ddff2154ecb91bb570a4c9186))
- made package public ([36631df](https://github.com/equinor/fusion-web-components/commit/36631df002af59cd76a0580a928ce9152adb8de7))

### Features

- added textinput component ([650bce0](https://github.com/equinor/fusion-web-components/commit/650bce09af151fe41589e3defa6ed894cb21186f))
