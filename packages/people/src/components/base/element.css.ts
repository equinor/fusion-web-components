import { css, unsafeCSS, type CSSResult } from 'lit';
import { styles as theme } from '@equinor/fusion-web-theme';

export const peopleBaseStyle: CSSResult = css`
  :host {
    display: block;
    --fwc-view-mode-position: 30px;
  }

  #root {
    position: relative;
  }

  fwc-people-table-view-mode {
    position: absolute;
    top: calc(var(--fwc-view-mode-position) * -1);
    right: 0;
  }

  table {
    font-size: 0.75rem;
    table-layout: fixed;
    width: 100%;
    border-collapse: collapse;
    border-spacing: 0;
    border-radius: ${unsafeCSS(theme.spacing.comfortable.small.getVariable('padding'))};
    overflow: hidden;
    box-shadow: var(--eds-elevation-low);
  }

  table th {
    font-weight: 600;
    font-size: 0.75rem;
    color: var(--eds-color-text-neutral-subtle);
    background-color: var(--eds-color-bg-neutral-canvas);
    padding: ${unsafeCSS(theme.spacing.comfortable.medium.getVariable('padding'))}
      ${unsafeCSS(theme.spacing.comfortable.small.getVariable('padding'))};
    text-align: left;
    border-bottom: 2px solid var(--eds-color-border-neutral-subtle);
    position: sticky;
    top: 0;
    z-index: 1;
    position: relative;

    &:hover .column-actions {
      opacity: 1;
    }
  }

  .column-actions {
    position: absolute;
    top: 0;
    right: 0;
    opacity: 0;
    transition: opacity 0.25s ease;
    display: flex;
    flex-flow: row nowrap;
  }

  .table-column-sort {
    position: relative;
    top: 6px;
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  .table-column-delete {
    position: relative;
    top: 14px;
  }

  table td {
    padding: ${unsafeCSS(theme.spacing.comfortable.medium.getVariable('padding'))}
      ${unsafeCSS(theme.spacing.comfortable.small.getVariable('padding'))};
    border-bottom: 1px solid var(--eds-color-border-neutral-subtle);
    vertical-align: middle;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  table tbody tr {
    transition: background-color 0.15s ease;
  }

  table tbody tr:hover {
    background-color: var(--eds-color-bg-neutral-canvas);
  }

  table tbody tr:nth-child(even) {
    background-color: var(--eds-color-bg-neutral-surface);
  }

  table tbody tr:nth-child(even):hover {
    background-color: var(--eds-color-bg-neutral-canvas);
  }

  table tbody tr .name {
    p {
      margin: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    p.expired {
      margin-top: 0.25rem;
      color: var(--eds-color-text-danger-subtle);
    }
  }
  
  table tr .avatar,
  table tr .remove {
    width: 66px;
    text-align: center;
    padding: ${unsafeCSS(theme.spacing.comfortable.small.getVariable('padding'))};
  }

  @media (max-width: 768px) {
    table th,
    table td {
      padding: ${unsafeCSS(theme.spacing.comfortable.small.getVariable('padding'))}
        ${unsafeCSS(theme.spacing.comfortable.x_small.getVariable('padding'))};
    }

    table tr .avatar,
    table tr .remove {
      width: 50px;
    }
  }

  #errors {
    display: flex;
    flex-flow: row wrap;
    gap: 0.25rem;
    margin-top: ${unsafeCSS(theme.spacing.comfortable.small.getVariable('padding'))};
  }
`;
