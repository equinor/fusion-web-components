# Change Log

## 4.0.0

### Major Changes

- [#2551](https://github.com/equinor/fusion-web-components/pull/2551) [`729d22d`](https://github.com/equinor/fusion-web-components/commit/729d22d856837b0b645ece6c171f112584f03a8c) Thanks [@chdefrene](https://github.com/chdefrene)! - Use EDS 2.x CSS colour variables so components follow light and dark colour schemes.
  
  Component colours now use `var(--eds-color-…)` semantic variables from `@equinor/eds-tokens` 2.x instead of static `@equinor/fusion-web-theme` colour values and hard-coded colours. No colour literals remain: default values of `--fwc-*` colour custom properties change accordingly, the focus colour follows the EDS 2.x focus token, and shadows use `--eds-elevation-low` and `--eds-elevation-high`.
  
  - Person type avatar colours, the failed-person avatar and markdown code syntax colours now use EDS semantic colours. `<fwc-person-avatar>` renders the failed-person avatar inline, so it follows colour scheme changes; the `resolveFailedAvatarUrl` image for other consumers resolves the colours from the document when it is generated. Failed avatars generated with a custom colour keep that colour. The new `isFailedAvatarUrl` helper identifies the default images.
  - `--fwc-avatar-shadow-color` is removed; override `--fwc-avatar-elevation` instead.
  - The ripple `--mdc-ripple-color` documentation now names the `<fwc-theme>` default.
  
  **Breaking:** components no longer include fallback colours. The host page must load `@equinor/eds-tokens/css/variables` (2.x), and should wrap components in `<fwc-theme>` to choose the colour scheme.

## 3.2.4

### Patch Changes

- [#2355](https://github.com/equinor/fusion-web-components/pull/2355) [`6762433`](https://github.com/equinor/fusion-web-components/commit/67624331ec9bb357e7309a3ef7f45d0be320efde) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update TypeScript to 7.0.2

## 3.2.3

### Patch Changes

- [#2273](https://github.com/equinor/fusion-web-components/pull/2273) [`de5b4d8`](https://github.com/equinor/fusion-web-components/commit/de5b4d8b4b4006767d7374204d35fa3603cc8be3) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Security patch to override:

  - `fast-uri` <=3.1.1 to 3.1.2

## 3.2.2

### Patch Changes

- [#2261](https://github.com/equinor/fusion-web-components/pull/2261) [`abd3915`](https://github.com/equinor/fusion-web-components/commit/abd39157a95fd9f2ce7f268a4dcf4512dcf0ee5d) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Security patch to override:

  - picomatch >= 4.0.0, < 4.0.4 to 4.0.4
  - serialize-javascript < 7.0.5 to 7.0.5

## 3.2.1

### Patch Changes

- [#2226](https://github.com/equinor/fusion-web-components/pull/2226) [`0c2033a`](https://github.com/equinor/fusion-web-components/commit/0c2033a983deece5461c141fcde6d71b6061f20f) Thanks [@odinr](https://github.com/odinr)! - Remove source maps from build output. Source maps were included in packages but referenced source files that were excluded from npm, making them broken and adding unnecessary size.

## 3.2.0

### Minor Changes

- [#2215](https://github.com/equinor/fusion-web-components/pull/2215) [`ba38e3c`](https://github.com/equinor/fusion-web-components/commit/ba38e3c22bb508d98281d5976202cf9907fa0165) Thanks [@chdefrene](https://github.com/chdefrene)! - Upgrade from TypeScript 5 to 6

## 3.1.1

### Patch Changes

- [#1562](https://github.com/equinor/fusion-web-components/pull/1562) [`150cc60`](https://github.com/equinor/fusion-web-components/commit/150cc606abaf489cbc432326b36af68e45052054) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore(deps): bump lit from 3.1.3 to 3.2.0

## 3.1.0

### Minor Changes

- [#1072](https://github.com/equinor/fusion-web-components/pull/1072) [`67f5368`](https://github.com/equinor/fusion-web-components/commit/67f5368005022dad3c103cc1673e352d6efd65e0) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update lit from 2.7.0 to 3.0.2

## 3.0.0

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

## 2.0.1

### Patch Changes

- [`c9413be`](https://github.com/equinor/fusion-web-components/commit/c9413beb02b168de63c2f978f121e80fe1b68614) Thanks [@odinr](https://github.com/odinr)! - update package.json

## 2.0.0

### Patch Changes

- [#806](https://github.com/equinor/fusion-web-components/pull/806) [`266cefd`](https://github.com/equinor/fusion-web-components/commit/266cefd493f898f440ce93e92e79964bbd33be59) Thanks [@odinr](https://github.com/odinr)! - move from lerna version to changeset

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.0.29](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.28...@equinor/fusion-wc-picture@1.0.29) (2023-06-19)

**Note:** Version bump only for package @equinor/fusion-wc-picture

## [1.0.28](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.27...@equinor/fusion-wc-picture@1.0.28) (2023-03-24)

**Note:** Version bump only for package @equinor/fusion-wc-picture

## [1.0.27](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.26...@equinor/fusion-wc-picture@1.0.27) (2023-02-08)

**Note:** Version bump only for package @equinor/fusion-wc-picture

## [1.0.26](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.25...@equinor/fusion-wc-picture@1.0.26) (2022-11-24)

**Note:** Version bump only for package @equinor/fusion-wc-picture

## [1.0.25](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.24...@equinor/fusion-wc-picture@1.0.25) (2022-11-07)

**Note:** Version bump only for package @equinor/fusion-wc-picture

## [1.0.24](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.23...@equinor/fusion-wc-picture@1.0.24) (2022-09-14)

**Note:** Version bump only for package @equinor/fusion-wc-picture

## [1.0.23](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.22...@equinor/fusion-wc-picture@1.0.23) (2022-02-24)

**Note:** Version bump only for package @equinor/fusion-wc-picture

## [1.0.22](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.21...@equinor/fusion-wc-picture@1.0.22) (2022-02-23)

**Note:** Version bump only for package @equinor/fusion-wc-picture

## [1.0.21](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.20...@equinor/fusion-wc-picture@1.0.21) (2022-02-18)

**Note:** Version bump only for package @equinor/fusion-wc-picture

## [1.0.20](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.19...@equinor/fusion-wc-picture@1.0.20) (2022-02-08)

### Bug Fixes

- add npm ignore to packages ([8a9f436](https://github.com/equinor/fusion-web-components/commit/8a9f436f4d38c0fec431d9388ce3098853f8babc))

## [1.0.19](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.18...@equinor/fusion-wc-picture@1.0.19) (2022-02-08)

**Note:** Version bump only for package @equinor/fusion-wc-picture

## [1.0.18](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.17...@equinor/fusion-wc-picture@1.0.18) (2022-02-07)

**Note:** Version bump only for package @equinor/fusion-wc-picture

## [1.0.17](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.16...@equinor/fusion-wc-picture@1.0.17) (2021-10-28)

### Bug Fixes

- updated packages ([b752691](https://github.com/equinor/fusion-web-components/commit/b75269105063dfbb150432bd86426e33d67ba869))

## [1.0.16](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.15...@equinor/fusion-wc-picture@1.0.16) (2021-10-27)

### Bug Fixes

- changed render methods from public to protected and removed icon from text variant ([0d1f77f](https://github.com/equinor/fusion-web-components/commit/0d1f77fa509c8db3f79c5a4360425a19c949297e))

## [1.0.15](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.14...@equinor/fusion-wc-picture@1.0.15) (2021-10-22)

**Note:** Version bump only for package @equinor/fusion-wc-picture

## [1.0.14](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.13...@equinor/fusion-wc-picture@1.0.14) (2021-10-21)

**Note:** Version bump only for package @equinor/fusion-wc-picture

## [1.0.13](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.12...@equinor/fusion-wc-picture@1.0.13) (2021-09-30)

**Note:** Version bump only for package @equinor/fusion-wc-picture

## [1.0.12](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.11...@equinor/fusion-wc-picture@1.0.12) (2021-09-23)

**Note:** Version bump only for package @equinor/fusion-wc-picture

## [1.0.11](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.10...@equinor/fusion-wc-picture@1.0.11) (2021-09-23)

**Note:** Version bump only for package @equinor/fusion-wc-picture

## [1.0.10](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.9...@equinor/fusion-wc-picture@1.0.10) (2021-09-23)

### Bug Fixes

- fixed lit imports ([1c15f6b](https://github.com/equinor/fusion-web-components/commit/1c15f6b865b9e43193942610f881ed1bc74a623c))

## [1.0.9](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.8...@equinor/fusion-wc-picture@1.0.9) (2021-09-23)

### Bug Fixes

- fixed linting ([d0c6567](https://github.com/equinor/fusion-web-components/commit/d0c656728b87438ec0279512547986b5d05be03d))
- fixed linting ([ca6a86e](https://github.com/equinor/fusion-web-components/commit/ca6a86ebda14f6c85cb58f125778e94847b70b1d))
- upgraded lit-element and lit-html to lit 2.0.0 with other packages ([93cd2f9](https://github.com/equinor/fusion-web-components/commit/93cd2f997d6045fd5ab69fe05ccee5acfa861ad7))

## [1.0.8](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.7...@equinor/fusion-wc-picture@1.0.8) (2021-09-01)

**Note:** Version bump only for package @equinor/fusion-wc-picture

## [1.0.7](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.6...@equinor/fusion-wc-picture@1.0.7) (2021-08-13)

### Bug Fixes

- fixed dependencies... again... and fixed export of date ([7cefc47](https://github.com/equinor/fusion-web-components/commit/7cefc47b307e67c3a79c41579e07ece70c2e0728))
- fixed deps... ([d9eebcb](https://github.com/equinor/fusion-web-components/commit/d9eebcb1d637e9c2bb64f465c9378f1fea17c973))

## [1.0.6](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.5...@equinor/fusion-wc-picture@1.0.6) (2021-08-13)

### Bug Fixes

- fixed dependencies for all packages ([9a78b73](https://github.com/equinor/fusion-web-components/commit/9a78b73068685cd4d096fdea1e8501464c18a51c))

## [1.0.5](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.4...@equinor/fusion-wc-picture@1.0.5) (2021-08-13)

### Bug Fixes

- upgraded packages ([edc5862](https://github.com/equinor/fusion-web-components/commit/edc58624c3921ef6c77020dd3a026f40ed1dd5f2))

## [1.0.4](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.3...@equinor/fusion-wc-picture@1.0.4) (2021-08-12)

### Bug Fixes

- replaced props interfaces with type ([39cc307](https://github.com/equinor/fusion-web-components/commit/39cc3078b3bb217587f5eb39020a312cb859bb96))

## [1.0.3](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.2...@equinor/fusion-wc-picture@1.0.3) (2021-06-16)

### Bug Fixes

- fixed linting ([ce77a7b](https://github.com/equinor/fusion-web-components/commit/ce77a7bcf493e6d05b4201513b8676906130d235))

## [1.0.2](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-picture@1.0.1...@equinor/fusion-wc-picture@1.0.2) (2021-03-30)

### Bug Fixes

- update package deps ([24f71cd](https://github.com/equinor/fusion-web-components/commit/24f71cdb8f2ce709dcd7be534e3ddaea6496311f))

## 1.0.1 (2021-03-26)

**Note:** Version bump only for package @equinor/fusion-wc-picture
