# Change Log

## 3.0.1

### Patch Changes

- [#2623](https://github.com/equinor/fusion-web-components/pull/2623) [`6282fe7`](https://github.com/equinor/fusion-web-components/commit/6282fe76e4cc9eb745fa11c2226a87ce4052db60) Thanks [@eikeland](https://github.com/eikeland)! - Keep `td.name` in people table views as a native table cell so person names and row borders align vertically with sibling cells.

- [#2594](https://github.com/equinor/fusion-web-components/pull/2594) [`ed40901`](https://github.com/equinor/fusion-web-components/commit/ed40901c2720a8126f69e384998242c58ac85d52) Thanks [@fusion-greenkeeper](https://github.com/apps/fusion-greenkeeper)! - Update Fusion web theme dependency to 0.2.0.

## 3.0.0

### Major Changes

- [#2551](https://github.com/equinor/fusion-web-components/pull/2551) [`729d22d`](https://github.com/equinor/fusion-web-components/commit/729d22d856837b0b645ece6c171f112584f03a8c) Thanks [@chdefrene](https://github.com/chdefrene)! - Use EDS 2.x CSS colour variables so components follow light and dark colour schemes.
  
  Component colours now use `var(--eds-color-…)` semantic variables from `@equinor/eds-tokens` 2.x instead of static `@equinor/fusion-web-theme` colour values and hard-coded colours. No colour literals remain: default values of `--fwc-*` colour custom properties change accordingly, the focus colour follows the EDS 2.x focus token, and shadows use `--eds-elevation-low` and `--eds-elevation-high`.
  
  - Person type avatar colours, the failed-person avatar and markdown code syntax colours now use EDS semantic colours. `<fwc-person-avatar>` renders the failed-person avatar inline, so it follows colour scheme changes; the `resolveFailedAvatarUrl` image for other consumers resolves the colours from the document when it is generated. Failed avatars generated with a custom colour keep that colour. The new `isFailedAvatarUrl` helper identifies the default images.
  - `--fwc-avatar-shadow-color` is removed; override `--fwc-avatar-elevation` instead.
  - The ripple `--mdc-ripple-color` documentation now names the `<fwc-theme>` default.
  
  **Breaking:** components no longer include fallback colours. The host page must load `@equinor/eds-tokens/css/variables` (2.x), and should wrap components in `<fwc-theme>` to choose the colour scheme.

### Patch Changes

- [#2569](https://github.com/equinor/fusion-web-components/pull/2569) [`8ea3bab`](https://github.com/equinor/fusion-web-components/commit/8ea3bab9a5ce525dd0c5bd79173966da228f69d0) Thanks [@odinr](https://github.com/odinr)! - Keep the people search result count and System accounts control in a footer below the scrollable results,
  so person and service principal names remain unobstructed.
- Updated dependencies [[`729d22d`](https://github.com/equinor/fusion-web-components/commit/729d22d856837b0b645ece6c171f112584f03a8c)]:
  - @equinor/fusion-wc-button@3.0.0
  - @equinor/fusion-wc-checkbox@2.0.0
  - @equinor/fusion-wc-chip@2.0.0
  - @equinor/fusion-wc-person@4.0.0
  - @equinor/fusion-wc-progress-indicator@2.0.0
  - @equinor/fusion-wc-skeleton@3.0.0

## 2.2.6

### Patch Changes

- [#2498](https://github.com/equinor/fusion-web-components/pull/2498) [`46958a1`](https://github.com/equinor/fusion-web-components/commit/46958a15623857825fe76c8a42e07c315a4118dd) Thanks [@chdefrene](https://github.com/chdefrene)! - Raise `@equinor/fusion-web-theme` to `^0.1.12`, which temporarily keeps native browser controls in light mode.
  
  Ref: equinor/fusion-core-tasks#2120

## 2.2.5

### Patch Changes

- [#2355](https://github.com/equinor/fusion-web-components/pull/2355) [`6762433`](https://github.com/equinor/fusion-web-components/commit/67624331ec9bb357e7309a3ef7f45d0be320efde) Thanks [@dependabot](https://github.com/apps/dependabot)! - Update TypeScript to 7.0.2

## 2.2.4

### Patch Changes

- [#2334](https://github.com/equinor/fusion-web-components/pull/2334) [`2093ac9`](https://github.com/equinor/fusion-web-components/commit/2093ac9788e6bf53a550df6a134fb87d4907cf78) Thanks [@eikeland](https://github.com/eikeland)! - Fix `resolveids` on people picker so resolved people are added to the existing selection instead of replacing it. This makes `resolveids` trigger the expected change events, with `selection-changed` reflecting the merged set of people.

## 2.2.3

### Patch Changes

- [#2332](https://github.com/equinor/fusion-web-components/pull/2332) [`a5c4ba5`](https://github.com/equinor/fusion-web-components/commit/a5c4ba52296b9a7c87d0e7a6857556d54da31f9f) Thanks [@eikeland](https://github.com/eikeland)! - Add table view story for people picker component and refine table cell styling.

  - Added new `tableView` story demonstrating the people picker with table display mode
  - Adjusted CSS selectors for table rows to target `tbody` specifically
  - Updated avatar column width from 60px to 66px for better visual alignment

## 2.2.2

### Patch Changes

- [#2273](https://github.com/equinor/fusion-web-components/pull/2273) [`de5b4d8`](https://github.com/equinor/fusion-web-components/commit/de5b4d8b4b4006767d7374204d35fa3603cc8be3) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Security patch to override:

  - `fast-uri` <=3.1.1 to 3.1.2

## 2.2.1

### Patch Changes

- [#2270](https://github.com/equinor/fusion-web-components/pull/2270) [`fe5f37e`](https://github.com/equinor/fusion-web-components/commit/fe5f37ecbf1889700404e05b110e8a1e4af22a72) Thanks [@eikeland](https://github.com/eikeland)! - Simplified resolved-people synchronization by replacing incremental add/remove updates with a full selected-people sync when resolved IDs change.

## 2.2.0

### Minor Changes

- [#2264](https://github.com/equinor/fusion-web-components/pull/2264) [`4e85d47`](https://github.com/equinor/fusion-web-components/commit/4e85d472be1336b416d18723b1c3c7441b562171) Thanks [@eikeland](https://github.com/eikeland)! - Enhance controlled component behavior and improve selection and resolution management in the people package.

## 2.1.2

### Patch Changes

- [#2261](https://github.com/equinor/fusion-web-components/pull/2261) [`abd3915`](https://github.com/equinor/fusion-web-components/commit/abd39157a95fd9f2ce7f268a4dcf4512dcf0ee5d) Thanks [@asbjornhaland](https://github.com/asbjornhaland)! - Security patch to override:

  - picomatch >= 4.0.0, < 4.0.4 to 4.0.4
  - serialize-javascript < 7.0.5 to 7.0.5

## 2.1.1

### Patch Changes

- [#2226](https://github.com/equinor/fusion-web-components/pull/2226) [`0c2033a`](https://github.com/equinor/fusion-web-components/commit/0c2033a983deece5461c141fcde6d71b6061f20f) Thanks [@odinr](https://github.com/odinr)! - Remove source maps from build output. Source maps were included in packages but referenced source files that were excluded from npm, making them broken and adding unnecessary size.

## 2.1.0

### Minor Changes

- [#2215](https://github.com/equinor/fusion-web-components/pull/2215) [`ba38e3c`](https://github.com/equinor/fusion-web-components/commit/ba38e3c22bb508d98281d5976202cf9907fa0165) Thanks [@chdefrene](https://github.com/chdefrene)! - Upgrade from TypeScript 5 to 6

### Patch Changes

- Updated dependencies [[`ba38e3c`](https://github.com/equinor/fusion-web-components/commit/ba38e3c22bb508d98281d5976202cf9907fa0165)]:
  - @equinor/fusion-wc-progress-indicator@1.2.0
  - @equinor/fusion-wc-formfield@1.2.0
  - @equinor/fusion-wc-checkbox@1.2.0
  - @equinor/fusion-wc-skeleton@2.2.0
  - @equinor/fusion-wc-button@2.5.0
  - @equinor/fusion-wc-person@3.5.0
  - @equinor/fusion-wc-chip@1.3.0
  - @equinor/fusion-wc-icon@2.4.0

## 2.0.1

### Patch Changes

- [#2183](https://github.com/equinor/fusion-web-components/pull/2183) [`fbff2c5`](https://github.com/equinor/fusion-web-components/commit/fbff2c5b80560f85ec3ad9d90953419026f1f14f) Thanks [@eikeland](https://github.com/eikeland)! - Show expired account status in the people table and fix singular versus plural viewing text.

## 2.0.0

### Major Changes

- [#2155](https://github.com/equinor/fusion-web-components/pull/2155) [`6081b7e`](https://github.com/equinor/fusion-web-components/commit/6081b7ecf8cab5fe0a91bfd1cf5457c245bf29dd) Thanks [@eikeland](https://github.com/eikeland)! - **Breaking change**
  Rename public display props in people components for consistency:

  - `viewMode` is replaced by `display`
  - `showViewMode` is replaced by `displayToggle`

  **Refactored**
  Also refines picker/viewer behavior and selected-people state handling.

### Patch Changes

- Updated dependencies [[`6081b7e`](https://github.com/equinor/fusion-web-components/commit/6081b7ecf8cab5fe0a91bfd1cf5457c245bf29dd)]:
  - @equinor/fusion-wc-person@3.4.0

## 1.0.2

### Patch Changes

- [#2143](https://github.com/equinor/fusion-web-components/pull/2143) [`056e538`](https://github.com/equinor/fusion-web-components/commit/056e53841599edd1462e7f6ab6912ccd695b7c55) Thanks [@eikeland](https://github.com/eikeland)! - Fix escape-key handling to close or refocus picker elements without unintended clicks.

  Removes unnecessary padding on top of people components.

## 1.0.1

### Patch Changes

- [`3661fb7`](https://github.com/equinor/fusion-web-components/commit/3661fb72eb938db542f67bd448f21644b6108232) Thanks [@odinr](https://github.com/odinr)! - Validation changeset to test OIDC trusted publishing for newly added packages and confirm the OIDC release workflow works as expected.
  - `@equinor/fusion-wc-people`: validation bump for OIDC workflow verification
  - `@equinor/fusion-web-components`: validation bump for OIDC workflow verification

## 1.0.0

### Major Changes

- [#2069](https://github.com/equinor/fusion-web-components/pull/2069) [`1a72d5a`](https://github.com/equinor/fusion-web-components/commit/1a72d5a1045610347cb55353a362d88167ecbfc8) Thanks [@eikeland](https://github.com/eikeland)! - Added new @equinor/fusion-wc-people package with comprehensive web component library for selecting and viewing people. Includes fwc-people-picker component for person selection with advanced search functionality, debounced search, keyboard navigation, and support for preselected people. Includes fwc-people-viewer component for displaying people in list or table format with responsive design. Features avatar customization with colors, service principal support, copyable names, and application badges.

### Patch Changes

- Updated dependencies [[`1a72d5a`](https://github.com/equinor/fusion-web-components/commit/1a72d5a1045610347cb55353a362d88167ecbfc8), [`1a72d5a`](https://github.com/equinor/fusion-web-components/commit/1a72d5a1045610347cb55353a362d88167ecbfc8), [`1a72d5a`](https://github.com/equinor/fusion-web-components/commit/1a72d5a1045610347cb55353a362d88167ecbfc8), [`1a72d5a`](https://github.com/equinor/fusion-web-components/commit/1a72d5a1045610347cb55353a362d88167ecbfc8)]:
  - @equinor/fusion-wc-person@3.3.0
