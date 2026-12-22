# Change Log

## 3.0.1

### Patch Changes

- [#2594](https://github.com/equinor/fusion-web-components/pull/2594) [`ed40901`](https://github.com/equinor/fusion-web-components/commit/ed40901c2720a8126f69e384998242c58ac85d52) Thanks [@fusion-greenkeeper](https://github.com/apps/fusion-greenkeeper)! - Update Fusion web theme dependency to 0.2.0.

## 3.0.0

### Major Changes

- [#2551](https://github.com/equinor/fusion-web-components/pull/2551) [`729d22d`](https://github.com/equinor/fusion-web-components/commit/729d22d856837b0b645ece6c171f112584f03a8c) Thanks [@chdefrene](https://github.com/chdefrene)! - Use EDS 2.x CSS colour variables so components follow light and dark colour schemes.
  
  Component colours now use `var(--eds-color-…)` semantic variables from `@equinor/eds-tokens` 2.x instead of static `@equinor/fusion-web-theme` colour values and hard-coded colours. No colour literals remain: default values of `--fwc-*` colour custom properties change accordingly, the focus colour follows the EDS 2.x focus token, and shadows use `--eds-elevation-low` and `--eds-elevation-high`.
  
  - Person type avatar colours, the failed-person avatar and markdown code syntax colours now use EDS semantic colours. `<fwc-person-avatar>` renders the failed-person avatar inline, so it follows colour scheme changes; the `resolveFailedAvatarUrl` image for other consumers resolves the colours from the document when it is generated. Failed avatars generated with a custom colour keep that colour. The new `isFailedAvatarUrl` helper identifies the default images.
  - `--fwc-avatar-shadow-color` is removed; override `--fwc-avatar-elevation` instead.
  - The ripple `--mdc-ripple-color` documentation now names the `<fwc-theme>` default.
  
  **Breaking:** components no longer include fallback colours. The host page must load `@equinor/eds-tokens/css/variables` (2.x), and should wrap components in `<fwc-theme>` to choose the colour scheme.

## 2.5.5

### Patch Changes

- [#2498](https://github.com/equinor/fusion-web-components/pull/2498) [`46958a1`](https://github.com/equinor/fusion-web-components/commit/46958a15623857825fe76c8a42e07c315a4118dd) Thanks [@chdefrene](https://github.com/chdefrene)! - Raise `@equinor/fusion-web-theme` to `^0.1.12`, which temporarily keeps native browser controls in light mode.
  
  Ref: equinor/fusion-core-tasks#2120

## 2.5.4

### Patch Changes

- [#2355](https://github.com/equinor/fusion-web-components/pull/2355) [`6762433`](https://github.com/equinor/fusion-web-components/commit/67624331ec9bb357e7309a3ef7f45d0be320efde) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update TypeScript to 7.0.2

## 2.5.3

### Patch Changes

- [#2273](https://github.com/equinor/fusion-web-components/pull/2273) [`de5b4d8`](https://github.com/equinor/fusion-web-components/commit/de5b4d8b4b4006767d7374204d35fa3603cc8be3) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Security patch to override:

  - `fast-uri` <=3.1.1 to 3.1.2

## 2.5.2

### Patch Changes

- [#2261](https://github.com/equinor/fusion-web-components/pull/2261) [`abd3915`](https://github.com/equinor/fusion-web-components/commit/abd39157a95fd9f2ce7f268a4dcf4512dcf0ee5d) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Security patch to override:

  - picomatch >= 4.0.0, < 4.0.4 to 4.0.4
  - serialize-javascript < 7.0.5 to 7.0.5

## 2.5.1

### Patch Changes

- [#2226](https://github.com/equinor/fusion-web-components/pull/2226) [`0c2033a`](https://github.com/equinor/fusion-web-components/commit/0c2033a983deece5461c141fcde6d71b6061f20f) Thanks [@odinr](https://github.com/odinr)! - Remove source maps from build output. Source maps were included in packages but referenced source files that were excluded from npm, making them broken and adding unnecessary size.

## 2.5.0

### Minor Changes

- [#2215](https://github.com/equinor/fusion-web-components/pull/2215) [`ba38e3c`](https://github.com/equinor/fusion-web-components/commit/ba38e3c22bb508d98281d5976202cf9907fa0165) Thanks [@chdefrene](https://github.com/chdefrene)! - Upgrade from TypeScript 5 to 6

### Patch Changes

- Updated dependencies [[`ba38e3c`](https://github.com/equinor/fusion-web-components/commit/ba38e3c22bb508d98281d5976202cf9907fa0165)]:
  - @equinor/fusion-wc-icon@2.4.0

## 2.4.2

### Patch Changes

- [#1562](https://github.com/equinor/fusion-web-components/pull/1562) [`150cc60`](https://github.com/equinor/fusion-web-components/commit/150cc606abaf489cbc432326b36af68e45052054) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore(deps): bump lit from 3.1.3 to 3.2.0

- Updated dependencies [[`150cc60`](https://github.com/equinor/fusion-web-components/commit/150cc606abaf489cbc432326b36af68e45052054)]:
  - @equinor/fusion-wc-icon@2.3.1

## 2.4.1

### Patch Changes

- [#1461](https://github.com/equinor/fusion-web-components/pull/1461) [`0bc06db`](https://github.com/equinor/fusion-web-components/commit/0bc06dbf003e078bf73bf191a0de429ad443f836) Thanks [@eikeland](https://github.com/eikeland)! - Updates fusion-web-theme

## 2.4.0

### Minor Changes

- [#1072](https://github.com/equinor/fusion-web-components/pull/1072) [`67f5368`](https://github.com/equinor/fusion-web-components/commit/67f5368005022dad3c103cc1673e352d6efd65e0) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update lit from 2.7.0 to 3.0.2

### Patch Changes

- Updated dependencies [[`67f5368`](https://github.com/equinor/fusion-web-components/commit/67f5368005022dad3c103cc1673e352d6efd65e0)]:
  - @equinor/fusion-wc-icon@2.3.0

## 2.3.0

### Minor Changes

- [#976](https://github.com/equinor/fusion-web-components/pull/976) [`f16ad1c`](https://github.com/equinor/fusion-web-components/commit/f16ad1c4a186077433a2d292a62e9d86c2cfe01a) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Add storybook and stories for link-button

- [#1003](https://github.com/equinor/fusion-web-components/pull/1003) [`f230753`](https://github.com/equinor/fusion-web-components/commit/f230753d73abed4bc08364dfef73d8afda1d1e0e) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Add storybook and stories for icon-button-toggle

## 2.2.0

### Minor Changes

- [#961](https://github.com/equinor/fusion-web-components/pull/961) [`9f00da0`](https://github.com/equinor/fusion-web-components/commit/9f00da0e890457f4f832147fbc10e0658c3c891b) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Add storybook and stories for icon-button

### Patch Changes

- Updated dependencies [[`68ecc45`](https://github.com/equinor/fusion-web-components/commit/68ecc45544fbb3de9db701831b50d669dce02133)]:
  - @equinor/fusion-wc-icon@2.2.0

## 2.1.0

### Minor Changes

- [#908](https://github.com/equinor/fusion-web-components/pull/908) [`c786e48`](https://github.com/equinor/fusion-web-components/commit/c786e48e725c06499960193e1a4a7a151f3c722f) Thanks [@odinr](https://github.com/odinr)! - update button components

## 2.0.1

### Patch Changes

- Updated dependencies [[`aeed5b1`](https://github.com/equinor/fusion-web-components/commit/aeed5b1d0bf8f540ec86ad1e28d09b1c2d0348a9)]:
  - @equinor/fusion-wc-icon@2.1.0

## 2.0.0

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

## 1.4.5

### Patch Changes

- [`c9413be`](https://github.com/equinor/fusion-web-components/commit/c9413beb02b168de63c2f978f121e80fe1b68614) Thanks [@odinr](https://github.com/odinr)! - update package.json

## 1.4.4

### Patch Changes

- [#806](https://github.com/equinor/fusion-web-components/pull/806) [`266cefd`](https://github.com/equinor/fusion-web-components/commit/266cefd493f898f440ce93e92e79964bbd33be59) Thanks [@odinr](https://github.com/odinr)! - move from lerna version to changeset

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.4.3](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.4.2...@equinor/fusion-wc-button@1.4.3) (2023-07-10)

### Bug Fixes

- **icon-button:** default values ([f81dba0](https://github.com/equinor/fusion-web-components/commit/f81dba079ccb0aced4b8f784ce63a78292b6a518))
- **icon-button:** types ([162ff27](https://github.com/equinor/fusion-web-components/commit/162ff2772ad4f53cdc3882285bfa7ee99d71b2a9))

# [1.4.0](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.3.2...@equinor/fusion-wc-button@1.4.0) (2023-02-16)

### Features

- :sparkles: link icon button ([70129de](https://github.com/equinor/fusion-web-components/commit/70129de257fc87b6e267fad221ef6d4eaf275f12))

# [1.3.0](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.2.0...@equinor/fusion-wc-button@1.3.0) (2023-02-03)

### Features

- :sparkles: icon button toggle ([4d00232](https://github.com/equinor/fusion-web-components/commit/4d002320abd242a5ba9931f997faaa243fe013a7))

# [1.2.0](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.1.36...@equinor/fusion-wc-button@1.2.0) (2023-02-03)

### Features

- :sparkles: icon button ([a263e16](https://github.com/equinor/fusion-web-components/commit/a263e16867e60db57da05593b1915242a4897a2e))

## [1.1.36](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.1.35...@equinor/fusion-wc-button@1.1.36) (2023-01-12)

### Bug Fixes

- **button:** adding changelog to exports ([50e63d9](https://github.com/equinor/fusion-web-components/commit/50e63d9616ce05727e31f4476b632b2a13c71bf6))

## [1.1.35](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.1.34...@equinor/fusion-wc-button@1.1.35) (2022-12-22)

### Bug Fixes

- **button:** move link button to same package ([bae0bd7](https://github.com/equinor/fusion-web-components/commit/bae0bd7358585d46084413c5cdb82d36cc8e26c3))

## [1.1.28](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.1.27...@equinor/fusion-wc-button@1.1.28) (2022-02-08)

### Bug Fixes

- add npm ignore to packages ([8a9f436](https://github.com/equinor/fusion-web-components/commit/8a9f436f4d38c0fec431d9388ce3098853f8babc))

## [1.1.23](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.1.22...@equinor/fusion-wc-button@1.1.23) (2022-01-03)

### Bug Fixes

- **Button:** replace old variables in button element css ([da4c0bc](https://github.com/equinor/fusion-web-components/commit/da4c0bc80ed63e77aea6f0636840da62d34992ae))

## [1.1.21](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.1.20...@equinor/fusion-wc-button@1.1.21) (2021-10-28)

### Bug Fixes

- updated packages ([b752691](https://github.com/equinor/fusion-web-components/commit/b75269105063dfbb150432bd86426e33d67ba869))

## [1.1.18](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.1.17...@equinor/fusion-wc-button@1.1.18) (2021-09-30)

### Bug Fixes

- **button:** icon namme ([6ba178a](https://github.com/equinor/fusion-web-components/commit/6ba178a394d2e28bd933b1a4878291d0d4fcf08b))

## [1.1.17](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.1.16...@equinor/fusion-wc-button@1.1.17) (2021-09-24)

### Bug Fixes

- **button:** reflect color prop ([4165202](https://github.com/equinor/fusion-web-components/commit/4165202304146631c84b8fffa7025aa06eec3e34))

## [1.1.16](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.1.15...@equinor/fusion-wc-button@1.1.16) (2021-09-23)

### Bug Fixes

- fixed lit imports ([1c15f6b](https://github.com/equinor/fusion-web-components/commit/1c15f6b865b9e43193942610f881ed1bc74a623c))

## [1.1.15](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.1.14...@equinor/fusion-wc-button@1.1.15) (2021-09-23)

### Bug Fixes

- fixed linting ([ca6a86e](https://github.com/equinor/fusion-web-components/commit/ca6a86ebda14f6c85cb58f125778e94847b70b1d))
- upgraded lit-element and lit-html to lit 2.0.0 with other packages ([93cd2f9](https://github.com/equinor/fusion-web-components/commit/93cd2f997d6045fd5ab69fe05ccee5acfa861ad7))

## [1.1.14](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.1.13...@equinor/fusion-wc-button@1.1.14) (2021-09-09)

### Bug Fixes

- **button:** slotted icon ([c0f2b7f](https://github.com/equinor/fusion-web-components/commit/c0f2b7ffd868e41051d344e1f0f6c202e6ee3999))

## [1.1.13](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.1.12...@equinor/fusion-wc-button@1.1.13) (2021-09-08)

### Bug Fixes

- **button:** override default icon style ([61df4cb](https://github.com/equinor/fusion-web-components/commit/61df4cbaee92acfb03cb16cd896d9b3ba0ad5542))

## [1.1.12](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.1.11...@equinor/fusion-wc-button@1.1.12) (2021-09-01)

### Bug Fixes

- preserve Icon component ([a627983](https://github.com/equinor/fusion-web-components/commit/a627983b25fef5c365ec961314d131b4236491c7))

## [1.1.11](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.1.10...@equinor/fusion-wc-button@1.1.11) (2021-08-13)

### Bug Fixes

- fixed dependencies... again... and fixed export of date ([7cefc47](https://github.com/equinor/fusion-web-components/commit/7cefc47b307e67c3a79c41579e07ece70c2e0728))

## [1.1.10](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.1.9...@equinor/fusion-wc-button@1.1.10) (2021-08-13)

### Bug Fixes

- fixed dependencies for all packages ([9a78b73](https://github.com/equinor/fusion-web-components/commit/9a78b73068685cd4d096fdea1e8501464c18a51c))

## [1.1.9](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.1.8...@equinor/fusion-wc-button@1.1.9) (2021-08-13)

### Bug Fixes

- upgraded packages ([edc5862](https://github.com/equinor/fusion-web-components/commit/edc58624c3921ef6c77020dd3a026f40ed1dd5f2))

## [1.1.8](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.1.7...@equinor/fusion-wc-button@1.1.8) (2021-08-12)

### Bug Fixes

- fixed type exports ([e7e19a5](https://github.com/equinor/fusion-web-components/commit/e7e19a59c3db40b20d29f9ea888614a188a2fcc4))
- replaced props interfaces with type ([39cc307](https://github.com/equinor/fusion-web-components/commit/39cc3078b3bb217587f5eb39020a312cb859bb96))

## [1.1.7](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.1.6...@equinor/fusion-wc-button@1.1.7) (2021-07-29)

### Bug Fixes

- fixed type declaration for JSX components ([59e93d7](https://github.com/equinor/fusion-web-components/commit/59e93d729299582edb97debb82ee4891eb8f9eb4))

## [1.1.6](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.1.5...@equinor/fusion-wc-button@1.1.6) (2021-07-29)

### Bug Fixes

- fixed optional types ([e0cb387](https://github.com/equinor/fusion-web-components/commit/e0cb387ca1ea8df57b1914db6abb9eb0fec02f01))

## [1.1.5](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.1.4...@equinor/fusion-wc-button@1.1.5) (2021-07-29)

### Bug Fixes

- fixed changed css import ([780d4de](https://github.com/equinor/fusion-web-components/commit/780d4de1e1c130c19e919a78352745a0f68abb78))
- fixed readme and type definition ([c2bd2b5](https://github.com/equinor/fusion-web-components/commit/c2bd2b5dae7b9f9319a30f9531603543d1d715b0))
- fixed readme and types ([172fe72](https://github.com/equinor/fusion-web-components/commit/172fe7233e952ee3f6eb67fa66644175e4eb9fc5))

## [1.1.4](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.1.3...@equinor/fusion-wc-button@1.1.4) (2021-07-29)

### Bug Fixes

- fixed typedef ([b58ac28](https://github.com/equinor/fusion-web-components/commit/b58ac2811ee43c7f6c5b159a8c05e2272c88d201))

## [1.1.3](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.1.2...@equinor/fusion-wc-button@1.1.3) (2021-07-19)

### Bug Fixes

- fixed release flag ([c31fa73](https://github.com/equinor/fusion-web-components/commit/c31fa73600d545a81d116dfaca8ef7911d793e74))

## [1.1.2](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.1.1...@equinor/fusion-wc-button@1.1.2) (2021-07-19)

### Bug Fixes

- added keywords ([5ea9256](https://github.com/equinor/fusion-web-components/commit/5ea925663a3f4d93c965507a5b3e6e49676569f7))
- fixed readme and storybook url ([161d4f0](https://github.com/equinor/fusion-web-components/commit/161d4f0f2071fda7e65b33cd8bcb33e9f20fbaa3))

# [1.1.0](https://github.com/equinor/fusion-web-components/compare/@equinor/fusion-wc-button@1.0.1...@equinor/fusion-wc-button@1.1.0) (2021-07-15)

### Bug Fixes

- added readme ([0b00e11](https://github.com/equinor/fusion-web-components/commit/0b00e11c094b725e893cad7cb1ea224a24272cf9))
- removed unused method ([eccb089](https://github.com/equinor/fusion-web-components/commit/eccb0892a3b605be284458f1c8014bebcd928cf8))

### Features

- add new button component ([eb5492a](https://github.com/equinor/fusion-web-components/commit/eb5492a473bf277866a8dc44827e280b4918790e))
- rewrote button to use mwc web component ([8d191ee](https://github.com/equinor/fusion-web-components/commit/8d191eeefce4d9e9379be6010003b5cc3c1cb1b9))
