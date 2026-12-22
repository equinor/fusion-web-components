# Change Log

## 2.0.1

### Patch Changes

- [#2594](https://github.com/equinor/fusion-web-components/pull/2594) [`ed40901`](https://github.com/equinor/fusion-web-components/commit/ed40901c2720a8126f69e384998242c58ac85d52) Thanks [@fusion-greenkeeper](https://github.com/apps/fusion-greenkeeper)! - Update Fusion web theme dependency to 0.2.0.

## 2.0.0

### Major Changes

- [#2551](https://github.com/equinor/fusion-web-components/pull/2551) [`729d22d`](https://github.com/equinor/fusion-web-components/commit/729d22d856837b0b645ece6c171f112584f03a8c) Thanks [@chdefrene](https://github.com/chdefrene)! - Add a `color-scheme` attribute to `<fwc-theme>` and remove the forced light mode.
  
  - Without a `color-scheme` attribute, `<fwc-theme>` inherits the scheme from `data-color-scheme` on `<html>` or an ancestor, or from `prefers-color-scheme`. It writes no attribute and attaches no listener.
  - `color-scheme="light" | "dark" | "system"` overrides the scheme for children and writes the resolved value to the host `data-color-scheme` attribute. `system` follows `prefers-color-scheme` and updates live. Removing the attribute restores inheritance.
  - EDS semantic colour aliases are re-declared on the host so a dark scheme works inside a light page and vice versa.
  - Theme variables (`--fwc-theme-*`, `--mdc-theme-*`) now use EDS 2.x CSS custom properties, and the host sets `color: var(--eds-color-text-neutral-strong)`.
  
  **Breaking:** `<fwc-theme>` no longer forces light mode; by default it inherits the document colour scheme, which follows the system preference unless `<html>` sets `data-color-scheme`. The host page must load `@equinor/eds-tokens/css/variables` (2.x). Set `color-scheme="light"` to keep the previous behaviour.

## 1.2.6

### Patch Changes

- [#2512](https://github.com/equinor/fusion-web-components/pull/2512) [`fcb768f`](https://github.com/equinor/fusion-web-components/commit/fcb768f190d5e6b40b3ce9236d236b1d9ff8c552) Thanks [@chdefrene](https://github.com/chdefrene)! - Force light color scheme in `fwc-theme` until Fusion supports dark mode.
  
  Always set `data-color-scheme="light"` on the element when connected, so EDS variables never resolve to dark values from the OS/browser `prefers-color-scheme: dark` preference.
  
  Ref: equinor/fusion-core-tasks#2120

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

## 0.2.35

### Patch Changes

- [`c9413be`](https://github.com/equinor/fusion-web-components/commit/c9413beb02b168de63c2f978f121e80fe1b68614) Thanks [@odinr](https://github.com/odinr)! - update package.json

## 0.2.34

### Patch Changes

- [#806](https://github.com/equinor/fusion-web-components/pull/806) [`266cefd`](https://github.com/equinor/fusion-web-components/commit/266cefd493f898f440ce93e92e79964bbd33be59) Thanks [@odinr](https://github.com/odinr)! - move from lerna version to changeset

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.2.33](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.32...@equinor/fusion-wc-theme@0.2.33) (2023-06-19)

**Note:** Version bump only for package @equinor/fusion-wc-theme

## [0.2.32](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.31...@equinor/fusion-wc-theme@0.2.32) (2023-06-16)

### Bug Fixes

- update font ([5ca2a9b](https://github.com/equinor/fusion-web-components/commit/5ca2a9b11ca8412e970f7621fefbfcff6628d123))

## [0.2.31](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.30...@equinor/fusion-wc-theme@0.2.31) (2023-03-24)

**Note:** Version bump only for package @equinor/fusion-wc-theme

## [0.2.30](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.29...@equinor/fusion-wc-theme@0.2.30) (2023-02-08)

**Note:** Version bump only for package @equinor/fusion-wc-theme

## [0.2.29](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.28...@equinor/fusion-wc-theme@0.2.29) (2022-12-09)

### Bug Fixes

- **fwc-style:** font family ([10b71d4](https://github.com/equinor/fusion-web-components/commit/10b71d4549e4098cd6f0d25450b9e4f94d728334))

## [0.2.28](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.27...@equinor/fusion-wc-theme@0.2.28) (2022-11-24)

**Note:** Version bump only for package @equinor/fusion-wc-theme

## [0.2.27](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.26...@equinor/fusion-wc-theme@0.2.27) (2022-11-07)

**Note:** Version bump only for package @equinor/fusion-wc-theme

## [0.2.26](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.25...@equinor/fusion-wc-theme@0.2.26) (2022-09-14)

**Note:** Version bump only for package @equinor/fusion-wc-theme

## [0.2.25](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.24...@equinor/fusion-wc-theme@0.2.25) (2022-02-24)

**Note:** Version bump only for package @equinor/fusion-wc-theme

## [0.2.24](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.23...@equinor/fusion-wc-theme@0.2.24) (2022-02-23)

**Note:** Version bump only for package @equinor/fusion-wc-theme

## [0.2.23](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.22...@equinor/fusion-wc-theme@0.2.23) (2022-02-18)

**Note:** Version bump only for package @equinor/fusion-wc-theme

## [0.2.22](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.21...@equinor/fusion-wc-theme@0.2.22) (2022-02-08)

### Bug Fixes

- add npm ignore to packages ([8a9f436](https://github.com/equinor/fusion-web-components/commit/8a9f436f4d38c0fec431d9388ce3098853f8babc))

## [0.2.21](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.20...@equinor/fusion-wc-theme@0.2.21) (2022-02-08)

**Note:** Version bump only for package @equinor/fusion-wc-theme

## [0.2.20](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.19...@equinor/fusion-wc-theme@0.2.20) (2022-02-07)

**Note:** Version bump only for package @equinor/fusion-wc-theme

## [0.2.19](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.18...@equinor/fusion-wc-theme@0.2.19) (2021-10-29)

### Bug Fixes

- fixed ripple docs and types ([6a12c96](https://github.com/equinor/fusion-web-components/commit/6a12c968f95d9a268a1a9de4678c09828687ed47))

## [0.2.18](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.17...@equinor/fusion-wc-theme@0.2.18) (2021-10-28)

### Bug Fixes

- updated packages ([b752691](https://github.com/equinor/fusion-web-components/commit/b75269105063dfbb150432bd86426e33d67ba869))

## [0.2.17](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.16...@equinor/fusion-wc-theme@0.2.17) (2021-10-22)

**Note:** Version bump only for package @equinor/fusion-wc-theme

## [0.2.16](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.15...@equinor/fusion-wc-theme@0.2.16) (2021-10-21)

**Note:** Version bump only for package @equinor/fusion-wc-theme

## [0.2.15](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.14...@equinor/fusion-wc-theme@0.2.15) (2021-09-30)

**Note:** Version bump only for package @equinor/fusion-wc-theme

## [0.2.14](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.13...@equinor/fusion-wc-theme@0.2.14) (2021-09-23)

### Bug Fixes

- upgraded lit-element and lit-html to lit 2.0.0 with other packages ([93cd2f9](https://github.com/equinor/fusion-web-components/commit/93cd2f997d6045fd5ab69fe05ccee5acfa861ad7))

## [0.2.13](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.12...@equinor/fusion-wc-theme@0.2.13) (2021-09-08)

### Bug Fixes

- add rel to link ([621cc0d](https://github.com/equinor/fusion-web-components/commit/621cc0d60dd76ce45961abfa55dca100d5ae6959))
- **theme:** wrap content ([b29212e](https://github.com/equinor/fusion-web-components/commit/b29212e44d30bd84ed5bb2d44bf9f2b88c92c437))

## [0.2.12](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.11...@equinor/fusion-wc-theme@0.2.12) (2021-09-01)

**Note:** Version bump only for package @equinor/fusion-wc-theme

## [0.2.11](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.10...@equinor/fusion-wc-theme@0.2.11) (2021-08-13)

### Bug Fixes

- fixed dependencies... again... and fixed export of date ([7cefc47](https://github.com/equinor/fusion-web-components/commit/7cefc47b307e67c3a79c41579e07ece70c2e0728))
- fixed deps... ([d9eebcb](https://github.com/equinor/fusion-web-components/commit/d9eebcb1d637e9c2bb64f465c9378f1fea17c973))

## [0.2.10](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.9...@equinor/fusion-wc-theme@0.2.10) (2021-08-13)

### Bug Fixes

- fixed dependencies for all packages ([9a78b73](https://github.com/equinor/fusion-web-components/commit/9a78b73068685cd4d096fdea1e8501464c18a51c))

## [0.2.9](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.8...@equinor/fusion-wc-theme@0.2.9) (2021-08-13)

### Bug Fixes

- upgraded packages ([edc5862](https://github.com/equinor/fusion-web-components/commit/edc58624c3921ef6c77020dd3a026f40ed1dd5f2))

## [0.2.8](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.7...@equinor/fusion-wc-theme@0.2.8) (2021-08-12)

### Bug Fixes

- fixed type exports ([e7e19a5](https://github.com/equinor/fusion-web-components/commit/e7e19a59c3db40b20d29f9ea888614a188a2fcc4))
- replaced props interfaces with type ([39cc307](https://github.com/equinor/fusion-web-components/commit/39cc3078b3bb217587f5eb39020a312cb859bb96))

## [0.2.7](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.6...@equinor/fusion-wc-theme@0.2.7) (2021-07-20)

### Bug Fixes

- fixed icon and ripple ([0f6bf17](https://github.com/equinor/fusion-web-components/commit/0f6bf17ad6bc4e537afbbac31d93f6ddd35ce096))

## [0.2.6](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.5...@equinor/fusion-wc-theme@0.2.6) (2021-07-05)

### Bug Fixes

- fixed colors and added icon font to theme ([d543b87](https://github.com/equinor/fusion-web-components/commit/d543b87224db4609695e20c11d79363ccf8d4b14))

## [0.2.5](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.4...@equinor/fusion-wc-theme@0.2.5) (2021-06-16)

### Bug Fixes

- added Equinor font to theme ([f3bab72](https://github.com/equinor/fusion-web-components/commit/f3bab72d6d9d7a5da07701223b7ed6e20a18b586))

## [0.2.4](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.3...@equinor/fusion-wc-theme@0.2.4) (2021-06-16)

### Bug Fixes

- fixed linting ([ce77a7b](https://github.com/equinor/fusion-web-components/commit/ce77a7bcf493e6d05b4201513b8676906130d235))

## [0.2.3](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.2...@equinor/fusion-wc-theme@0.2.3) (2021-06-16)

### Bug Fixes

- removed private flag for packages ([3943b55](https://github.com/equinor/fusion-web-components/commit/3943b555441b8d8007ddedb795b54ac6009e7a04))

## [0.2.2](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.1...@equinor/fusion-wc-theme@0.2.2) (2021-06-16)

### Bug Fixes

- fixed theming ([984f727](https://github.com/equinor/fusion-web-components/commit/984f72745c2012fe6141c8cd786c45d349b36a8a))

## [0.2.1](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-theme@0.2.0...@equinor/fusion-wc-theme@0.2.1) (2021-06-16)

### Bug Fixes

- added typography and fixed colors ([3c31787](https://github.com/equinor/fusion-web-components/commit/3c31787dc0b2ff7a6ee5af05036a3547aeb4e442))
- fixed readme ([c4434e8](https://github.com/equinor/fusion-web-components/commit/c4434e8489acb0829af0261c75917c310d69875b))

# 0.2.0 (2021-06-15)

### Bug Fixes

- added fusion web theme tokens ([755ce55](https://github.com/equinor/fusion-web-components/commit/755ce55ff27b6853e52ec6537e68efe237114344))
- added global props ([1370b85](https://github.com/equinor/fusion-web-components/commit/1370b8524646919f8572d5e7f12d6dfba4f20726))
- added readme ([c2dd4a9](https://github.com/equinor/fusion-web-components/commit/c2dd4a9557cbfeaa8bd559ae5ce80998782ac77c))
- added ripple variable ([c0e6a78](https://github.com/equinor/fusion-web-components/commit/c0e6a78cac2bda23e3897db0d46074129a2b7ac6))
- changed way of loading styles ([8c84a5c](https://github.com/equinor/fusion-web-components/commit/8c84a5cdecdf64c0523b8842c2f2d7592b3906c3))
- fixed style definition ([0e75961](https://github.com/equinor/fusion-web-components/commit/0e75961a378ba12d994d9737b1dbb5f729c68dfd))
- fixed version and added theme to local packages ([b961c06](https://github.com/equinor/fusion-web-components/commit/b961c0608647a8f664f135f4e0d37b794ffee296))
- fixed wrong varaible color ([4012da5](https://github.com/equinor/fusion-web-components/commit/4012da5aecc14b5df519fec12edd7280258b740e))
- removed duplicate css variable ([7415b2d](https://github.com/equinor/fusion-web-components/commit/7415b2d6cedc6b08ae7a1b036831f85711bd5bb6))
- renamed fusionTheme to fusionMDCStyle ([42cf9d8](https://github.com/equinor/fusion-web-components/commit/42cf9d8f867b637d0baebda4c213ee340b41c303))

### Features

- added fusion theme css wrapper ([9d5ae6d](https://github.com/equinor/fusion-web-components/commit/9d5ae6ddd0f6ed2ba4148d6b5adbe44ea6bca633))
