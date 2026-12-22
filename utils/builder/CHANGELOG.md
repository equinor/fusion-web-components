# Change Log

## 3.1.3

### Patch Changes

- [#2558](https://github.com/equinor/fusion-web-components/pull/2558) [`a46cf28`](https://github.com/equinor/fusion-web-components/commit/a46cf284806cabf36fb63ca4428da71ddbec1b95) Thanks [@odinr](https://github.com/odinr)! - Update filesize dependency.

- [#2558](https://github.com/equinor/fusion-web-components/pull/2558) [`a46cf28`](https://github.com/equinor/fusion-web-components/commit/a46cf284806cabf36fb63ca4428da71ddbec1b95) Thanks [@odinr](https://github.com/odinr)! - Update builder bundling dependencies.

## 3.1.2

### Patch Changes

- [#2273](https://github.com/equinor/fusion-web-components/pull/2273) [`de5b4d8`](https://github.com/equinor/fusion-web-components/commit/de5b4d8b4b4006767d7374204d35fa3603cc8be3) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Security patch to override:

  - `fast-uri` <=3.1.1 to 3.1.2

## 3.1.1

### Patch Changes

- [#2261](https://github.com/equinor/fusion-web-components/pull/2261) [`abd3915`](https://github.com/equinor/fusion-web-components/commit/abd39157a95fd9f2ce7f268a4dcf4512dcf0ee5d) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Security patch to override:

  - picomatch >= 4.0.0, < 4.0.4 to 4.0.4
  - serialize-javascript < 7.0.5 to 7.0.5

## 3.1.0

### Minor Changes

- [#2215](https://github.com/equinor/fusion-web-components/pull/2215) [`ba38e3c`](https://github.com/equinor/fusion-web-components/commit/ba38e3c22bb508d98281d5976202cf9907fa0165) Thanks [@chdefrene](https://github.com/chdefrene)! - Upgrade from TypeScript 5 to 6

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

## 2.1.3

### Patch Changes

- [#806](https://github.com/equinor/fusion-web-components/pull/806) [`266cefd`](https://github.com/equinor/fusion-web-components/commit/266cefd493f898f440ce93e92e79964bbd33be59) Thanks [@odinr](https://github.com/odinr)! - move from lerna version to changeset

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.1.2](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-builder@2.1.1...@equinor/fusion-wc-builder@2.1.2) (2023-06-19)

**Note:** Version bump only for package @equinor/fusion-wc-builder

## [2.1.1](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-builder@2.0.0...@equinor/fusion-wc-builder@2.1.1) (2023-03-24)

### Bug Fixes

- **wc-builder:** moved plugin-json to --dev ([b4302f3](https://github.com/equinor/fusion-web-components/commit/b4302f3549e26450e93e5261315f6df28bc3f9e3))
- **wc-builder:** update and added plugin-json ([1f4e6ad](https://github.com/equinor/fusion-web-components/commit/1f4e6ad0fa76c28808cf9300e45e23c54549ede9))

# [2.0.0](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-builder@1.0.11...@equinor/fusion-wc-builder@2.0.0) (2022-11-24)

### Features

- **Searchable-dropdown:** variants for difrent uses and better style handling ([3eaba04](https://github.com/equinor/fusion-web-components/commit/3eaba049381158f2d39b336cd505461645314e56))

### BREAKING CHANGES

- **Searchable-dropdown:** new attributes and styles in resolver and element

## [1.0.11](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-builder@1.0.10...@equinor/fusion-wc-builder@1.0.11) (2022-09-14)

**Note:** Version bump only for package @equinor/fusion-wc-builder

## [1.0.10](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-builder@1.0.9...@equinor/fusion-wc-builder@1.0.10) (2022-02-23)

**Note:** Version bump only for package @equinor/fusion-wc-builder

## [1.0.9](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-builder@1.0.8...@equinor/fusion-wc-builder@1.0.9) (2022-02-18)

**Note:** Version bump only for package @equinor/fusion-wc-builder

## [1.0.8](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-builder@1.0.7...@equinor/fusion-wc-builder@1.0.8) (2022-02-08)

**Note:** Version bump only for package @equinor/fusion-wc-builder

## [1.0.7](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-builder@1.0.6...@equinor/fusion-wc-builder@1.0.7) (2022-02-08)

**Note:** Version bump only for package @equinor/fusion-wc-builder

## [1.0.6](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-builder@1.0.5...@equinor/fusion-wc-builder@1.0.6) (2021-10-28)

### Bug Fixes

- updated packages ([b752691](https://github.com/equinor/fusion-web-components/commit/b75269105063dfbb150432bd86426e33d67ba869))

## [1.0.5](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-builder@1.0.4...@equinor/fusion-wc-builder@1.0.5) (2021-10-22)

**Note:** Version bump only for package @equinor/fusion-wc-builder

## [1.0.4](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-builder@1.0.3...@equinor/fusion-wc-builder@1.0.4) (2021-10-21)

### Bug Fixes

- fixed color and styling issues ([3afbdac](https://github.com/equinor/fusion-web-components/commit/3afbdac6a6f63938395b9619f5ad06895a42379a))

## [1.0.3](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-builder@1.0.2...@equinor/fusion-wc-builder@1.0.3) (2021-09-23)

### Bug Fixes

- upgraded lit-element and lit-html to lit 2.0.0 with other packages ([93cd2f9](https://github.com/equinor/fusion-web-components/commit/93cd2f997d6045fd5ab69fe05ccee5acfa861ad7))

## [1.0.2](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-builder@1.0.1...@equinor/fusion-wc-builder@1.0.2) (2021-08-13)

### Bug Fixes

- fixed dependencies... again... and fixed export of date ([7cefc47](https://github.com/equinor/fusion-web-components/commit/7cefc47b307e67c3a79c41579e07ece70c2e0728))

## 1.0.1 (2021-03-26)

**Note:** Version bump only for package @equinor/fusion-wc-builder
