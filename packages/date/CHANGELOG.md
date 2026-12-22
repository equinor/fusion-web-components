# Change Log

## 1.2.6

### Patch Changes

- [#2594](https://github.com/equinor/fusion-web-components/pull/2594) [`ed40901`](https://github.com/equinor/fusion-web-components/commit/ed40901c2720a8126f69e384998242c58ac85d52) Thanks [@fusion-greenkeeper](https://github.com/apps/fusion-greenkeeper)! - Update Fusion web theme dependency to 0.2.0.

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

## 1.1.3

### Patch Changes

- [#1562](https://github.com/equinor/fusion-web-components/pull/1562) [`150cc60`](https://github.com/equinor/fusion-web-components/commit/150cc606abaf489cbc432326b36af68e45052054) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore(deps): bump lit from 3.1.3 to 3.2.0

## 1.1.2

### Patch Changes

- [#1305](https://github.com/equinor/fusion-web-components/pull/1305) [`0395f58`](https://github.com/equinor/fusion-web-components/commit/0395f589161138309c05698935d410578d5e4f3f) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update date-fns from 2.30.0 to 3.3.1

## 1.1.1

### Patch Changes

- [#1461](https://github.com/equinor/fusion-web-components/pull/1461) [`0bc06db`](https://github.com/equinor/fusion-web-components/commit/0bc06dbf003e078bf73bf191a0de429ad443f836) Thanks [@eikeland](https://github.com/eikeland)! - Updates fusion-web-theme

## 1.1.0

### Minor Changes

- [#1072](https://github.com/equinor/fusion-web-components/pull/1072) [`67f5368`](https://github.com/equinor/fusion-web-components/commit/67f5368005022dad3c103cc1673e352d6efd65e0) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update lit from 2.7.0 to 3.0.2

### Patch Changes

- [#1072](https://github.com/equinor/fusion-web-components/pull/1072) [`67f5368`](https://github.com/equinor/fusion-web-components/commit/67f5368005022dad3c103cc1673e352d6efd65e0) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update types to handle lit 3.0.2 + use @queryAssignedElements instead of @queryAssignedNodes

## 1.0.1

### Patch Changes

- [#1048](https://github.com/equinor/fusion-web-components/pull/1048) [`0f8f817`](https://github.com/equinor/fusion-web-components/commit/0f8f817cf482f5581b44649ad7c8a133a70dbd6d) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Add component class comment

- [#1047](https://github.com/equinor/fusion-web-components/pull/1047) [`fbffccd`](https://github.com/equinor/fusion-web-components/commit/fbffccdf3b9dd46190d40f934a651dacb70c0efe) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - - Update exports to include changelog, readme etc
  - Add component class comment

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

## 0.2.29

### Patch Changes

- [`c9413be`](https://github.com/equinor/fusion-web-components/commit/c9413beb02b168de63c2f978f121e80fe1b68614) Thanks [@odinr](https://github.com/odinr)! - update package.json

## 0.2.28

### Patch Changes

- [#806](https://github.com/equinor/fusion-web-components/pull/806) [`266cefd`](https://github.com/equinor/fusion-web-components/commit/266cefd493f898f440ce93e92e79964bbd33be59) Thanks [@odinr](https://github.com/odinr)! - move from lerna version to changeset

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.2.27](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.26...@equinor/fusion-wc-date@0.2.27) (2023-06-19)

**Note:** Version bump only for package @equinor/fusion-wc-date

## [0.2.26](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.25...@equinor/fusion-wc-date@0.2.26) (2023-03-24)

**Note:** Version bump only for package @equinor/fusion-wc-date

## [0.2.25](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.24...@equinor/fusion-wc-date@0.2.25) (2023-02-08)

**Note:** Version bump only for package @equinor/fusion-wc-date

## [0.2.24](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.23...@equinor/fusion-wc-date@0.2.24) (2022-11-24)

**Note:** Version bump only for package @equinor/fusion-wc-date

## [0.2.23](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.22...@equinor/fusion-wc-date@0.2.23) (2022-11-07)

**Note:** Version bump only for package @equinor/fusion-wc-date

## [0.2.22](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.21...@equinor/fusion-wc-date@0.2.22) (2022-09-14)

**Note:** Version bump only for package @equinor/fusion-wc-date

## [0.2.21](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.20...@equinor/fusion-wc-date@0.2.21) (2022-02-24)

**Note:** Version bump only for package @equinor/fusion-wc-date

## [0.2.20](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.19...@equinor/fusion-wc-date@0.2.20) (2022-02-23)

**Note:** Version bump only for package @equinor/fusion-wc-date

## [0.2.19](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.18...@equinor/fusion-wc-date@0.2.19) (2022-02-18)

**Note:** Version bump only for package @equinor/fusion-wc-date

## [0.2.18](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.17...@equinor/fusion-wc-date@0.2.18) (2022-02-08)

### Bug Fixes

- add npm ignore to packages ([8a9f436](https://github.com/equinor/fusion-web-components/commit/8a9f436f4d38c0fec431d9388ce3098853f8babc))

## [0.2.17](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.16...@equinor/fusion-wc-date@0.2.17) (2022-02-08)

**Note:** Version bump only for package @equinor/fusion-wc-date

## [0.2.16](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.15...@equinor/fusion-wc-date@0.2.16) (2022-02-07)

**Note:** Version bump only for package @equinor/fusion-wc-date

## [0.2.15](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.14...@equinor/fusion-wc-date@0.2.15) (2021-10-28)

### Bug Fixes

- updated packages ([b752691](https://github.com/equinor/fusion-web-components/commit/b75269105063dfbb150432bd86426e33d67ba869))

## [0.2.14](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.13...@equinor/fusion-wc-date@0.2.14) (2021-10-22)

**Note:** Version bump only for package @equinor/fusion-wc-date

## [0.2.13](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.12...@equinor/fusion-wc-date@0.2.13) (2021-10-21)

**Note:** Version bump only for package @equinor/fusion-wc-date

## [0.2.12](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.11...@equinor/fusion-wc-date@0.2.12) (2021-09-30)

**Note:** Version bump only for package @equinor/fusion-wc-date

## [0.2.11](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.10...@equinor/fusion-wc-date@0.2.11) (2021-09-29)

### Bug Fixes

- fixed props reflection for styling ([35ac052](https://github.com/equinor/fusion-web-components/commit/35ac0525ee58df621a831c323459234009e0000c))

## [0.2.10](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.9...@equinor/fusion-wc-date@0.2.10) (2021-09-23)

### Bug Fixes

- fixed lit imports ([c9c75e2](https://github.com/equinor/fusion-web-components/commit/c9c75e26c2edf1e6df2230777f45a843528741dc))

## [0.2.9](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.8...@equinor/fusion-wc-date@0.2.9) (2021-09-23)

### Bug Fixes

- fixed lit imports ([1c15f6b](https://github.com/equinor/fusion-web-components/commit/1c15f6b865b9e43193942610f881ed1bc74a623c))

## [0.2.8](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.7...@equinor/fusion-wc-date@0.2.8) (2021-09-23)

### Bug Fixes

- upgraded lit-element and lit-html to lit 2.0.0 with other packages ([93cd2f9](https://github.com/equinor/fusion-web-components/commit/93cd2f997d6045fd5ab69fe05ccee5acfa861ad7))

## [0.2.7](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.6...@equinor/fusion-wc-date@0.2.7) (2021-09-01)

### Bug Fixes

- cleaning up readme ([f63fb61](https://github.com/equinor/fusion-web-components/commit/f63fb61b145cf10cb31ae0d556c6f56af0a59b42))
- fixed readme ([b451434](https://github.com/equinor/fusion-web-components/commit/b451434e5452f470f7269d2b7064a746f61d6194))
- support Date properties ([3978bf7](https://github.com/equinor/fusion-web-components/commit/3978bf70dc856a9fb69a9fa262e7ebfd7994eecf))

## [0.2.6](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.5...@equinor/fusion-wc-date@0.2.6) (2021-08-13)

### Bug Fixes

- fixed dependencies... again... and fixed export of date ([7cefc47](https://github.com/equinor/fusion-web-components/commit/7cefc47b307e67c3a79c41579e07ece70c2e0728))

## [0.2.5](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.4...@equinor/fusion-wc-date@0.2.5) (2021-08-13)

### Bug Fixes

- fixed locale and type exports ([aa14787](https://github.com/equinor/fusion-web-components/commit/aa14787d229b8a2956991ba940a10e5174356bb9))

## [0.2.4](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.3...@equinor/fusion-wc-date@0.2.4) (2021-08-13)

### Bug Fixes

- fixed dependencies for all packages ([9a78b73](https://github.com/equinor/fusion-web-components/commit/9a78b73068685cd4d096fdea1e8501464c18a51c))

## [0.2.3](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.2...@equinor/fusion-wc-date@0.2.3) (2021-08-13)

### Bug Fixes

- upgraded packages ([edc5862](https://github.com/equinor/fusion-web-components/commit/edc58624c3921ef6c77020dd3a026f40ed1dd5f2))

## [0.2.2](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.1...@equinor/fusion-wc-date@0.2.2) (2021-08-12)

### Bug Fixes

- added Locale to export ([285b835](https://github.com/equinor/fusion-web-components/commit/285b8351be7abf1495272ac4c7e26ef4dea84575))

## [0.2.1](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-date@0.2.0...@equinor/fusion-wc-date@0.2.1) (2021-08-12)

### Bug Fixes

- fixed type exports ([e7e19a5](https://github.com/equinor/fusion-web-components/commit/e7e19a59c3db40b20d29f9ea888614a188a2fcc4))
- fixed type exports ([1615169](https://github.com/equinor/fusion-web-components/commit/1615169cd67e4381a2c505fbbf9a887bab4f64aa))

# 0.2.0 (2021-08-12)

### Bug Fixes

- added better support for formats and fixed readme ([5fcb48b](https://github.com/equinor/fusion-web-components/commit/5fcb48bd0c0a7192d8d9765b9e42b8de39bd5e9e))
- added capitalize attriubute and fixed readme ([07efa8f](https://github.com/equinor/fusion-web-components/commit/07efa8f784e5397a77095d14ab1ceffffc67dfab))
- added separator example to readme ([682ecab](https://github.com/equinor/fusion-web-components/commit/682ecaba71f1682249078d612f9899dd5d42e5da))
- added separator sløt ([667408b](https://github.com/equinor/fusion-web-components/commit/667408b5d031e9aeffb00ce5d733cf3ea5f38de7))
- changed props from interface to type ([74faeac](https://github.com/equinor/fusion-web-components/commit/74faeacb7a425ce2bac660084e01500a764ecb1e))
- fixed eslint ([2559ef8](https://github.com/equinor/fusion-web-components/commit/2559ef83f1ea2b963a6c4d494cca5a509b702fdb))
- fixed example in readme ([89741ee](https://github.com/equinor/fusion-web-components/commit/89741eebfba5a52bcd1dd4dcd08fb8ad00b6a991))
- fixed examples in readme ([b2c1e2f](https://github.com/equinor/fusion-web-components/commit/b2c1e2f42dc426fbe28da13d83d49f5e10c09e84))
- fixed headers in readme ([9029e0d](https://github.com/equinor/fusion-web-components/commit/9029e0d58779875782a7f040084deaed7ca78916))
- fixed locale from attribute to property, fixed missing return type and added typedoc for updated ([83485f3](https://github.com/equinor/fusion-web-components/commit/83485f31d4c809bf6f529f1599af6db1ea203943))
- fixed pipe in table ([a5ccdae](https://github.com/equinor/fusion-web-components/commit/a5ccdae6f2b146486038f0384ff100602413143e))
- fixed property names and added support for datetime variant in daterange ([4a5da06](https://github.com/equinor/fusion-web-components/commit/4a5da06662a26266c59eaa7066b15cfd05a34334))
- fixed readme ([3fa896c](https://github.com/equinor/fusion-web-components/commit/3fa896c44bc989975dce7e417f5e4f924654fec3))
- fixed readme and added exports for types ([a492c3d](https://github.com/equinor/fusion-web-components/commit/a492c3db825882631f1fedf0b38f144596449914))
- fixed readme and added mapping from value to enum for format ([add657e](https://github.com/equinor/fusion-web-components/commit/add657e66d418e0b30db3434b44489a70cfc2516))

### Features

- added date component ([78b2317](https://github.com/equinor/fusion-web-components/commit/78b231795da1a9b8d4d8830e1a83f2e195be7267))
- split date into two components and improved functionality. Replaced Date type for string. Improved README and storybook. ([bd254fc](https://github.com/equinor/fusion-web-components/commit/bd254fce6598886d7a89c0329f7bd472a5b6a789))
