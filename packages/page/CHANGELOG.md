# Change Log

## 1.0.1

### Patch Changes

- [#2594](https://github.com/equinor/fusion-web-components/pull/2594) [`ed40901`](https://github.com/equinor/fusion-web-components/commit/ed40901c2720a8126f69e384998242c58ac85d52) Thanks [@fusion-greenkeeper](https://github.com/apps/fusion-greenkeeper)! - Update Fusion web theme dependency to 0.2.0.

## 1.0.0

### Major Changes

- [#2551](https://github.com/equinor/fusion-web-components/pull/2551) [`729d22d`](https://github.com/equinor/fusion-web-components/commit/729d22d856837b0b645ece6c171f112584f03a8c) Thanks [@chdefrene](https://github.com/chdefrene)! - Use EDS 2.x CSS colour variables so components follow light and dark colour schemes.
  
  Component colours now use `var(--eds-color-…)` semantic variables from `@equinor/eds-tokens` 2.x instead of static `@equinor/fusion-web-theme` colour values and hard-coded colours. No colour literals remain: default values of `--fwc-*` colour custom properties change accordingly, the focus colour follows the EDS 2.x focus token, and shadows use `--eds-elevation-low` and `--eds-elevation-high`.
  
  - Person type avatar colours, the failed-person avatar and markdown code syntax colours now use EDS semantic colours. `<fwc-person-avatar>` renders the failed-person avatar inline, so it follows colour scheme changes; the `resolveFailedAvatarUrl` image for other consumers resolves the colours from the document when it is generated. Failed avatars generated with a custom colour keep that colour. The new `isFailedAvatarUrl` helper identifies the default images.
  - `--fwc-avatar-shadow-color` is removed; override `--fwc-avatar-elevation` instead.
  - The ripple `--mdc-ripple-color` documentation now names the `<fwc-theme>` default.
  
  **Breaking:** components no longer include fallback colours. The host page must load `@equinor/eds-tokens/css/variables` (2.x), and should wrap components in `<fwc-theme>` to choose the colour scheme.

## 0.2.1

### Patch Changes

- [#2498](https://github.com/equinor/fusion-web-components/pull/2498) [`46958a1`](https://github.com/equinor/fusion-web-components/commit/46958a15623857825fe76c8a42e07c315a4118dd) Thanks [@chdefrene](https://github.com/chdefrene)! - Raise `@equinor/fusion-web-theme` to `^0.1.12`, which temporarily keeps native browser controls in light mode.
  
  Ref: equinor/fusion-core-tasks#2120

## 0.2.0

### Minor Changes

- [#2430](https://github.com/equinor/fusion-web-components/pull/2430) [`e8c54f7`](https://github.com/equinor/fusion-web-components/commit/e8c54f7e7cb3372bb0af7a1d5b13f00d4dee628a) Thanks [@eikeland](https://github.com/eikeland)! - Rename the layout and page custom element tags to `fwc-app-layout` and `fwc-app-page`.

## 0.1.2

### Patch Changes

- [#2428](https://github.com/equinor/fusion-web-components/pull/2428) [`d7358d5`](https://github.com/equinor/fusion-web-components/commit/d7358d5804ef030bc46de372a72a70185b03deb2) Thanks [@eikeland](https://github.com/eikeland)! - Fix height containment so layout and page content fill available space while overflowing page content scrolls inside the main region.

## 0.1.1

### Patch Changes

- [#2355](https://github.com/equinor/fusion-web-components/pull/2355) [`6762433`](https://github.com/equinor/fusion-web-components/commit/67624331ec9bb357e7309a3ef7f45d0be320efde) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update TypeScript to 7.0.2

## 0.1.0

### Minor Changes

- [#2343](https://github.com/equinor/fusion-web-components/pull/2343) [`12b5019`](https://github.com/equinor/fusion-web-components/commit/12b5019c94e651c124aca6c6a1c5909176c97150) Thanks [@eikeland](https://github.com/eikeland)! - Add layout and page web component packages.
