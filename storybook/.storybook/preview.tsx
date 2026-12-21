import '@equinor/eds-tokens/css/variables';
import './preview.css';
import '@equinor/fusion-wc-theme';
import './custom_element';

import type { Preview } from '@storybook/web-components-vite';
import { html } from 'lit';

type StorybookColorScheme = 'light' | 'dark' | 'system';

const applyDocumentColorScheme = (scheme: StorybookColorScheme): void => {
  if (scheme === 'light' || scheme === 'dark') {
    document.documentElement.setAttribute('data-color-scheme', scheme);
  } else {
    document.documentElement.removeAttribute('data-color-scheme');
  }
};

// Default to light mode before the first render so the preview does not follow OS dark mode by default.
applyDocumentColorScheme('light');

export const preview: Preview = {
  globalTypes: {
    colorScheme: {
      description: 'EDS colour scheme for stories',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', icon: 'sun', title: 'Light' },
          { value: 'dark', icon: 'moon', title: 'Dark' },
          { value: 'system', icon: 'browser', title: 'System' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    colorScheme: 'light',
  },
  decorators: [
    (story, context) => {
      const scheme = (context.globals.colorScheme as StorybookColorScheme | undefined) ?? 'light';
      applyDocumentColorScheme(scheme);
      return html`<fwc-theme>${story()}</fwc-theme>`;
    },
  ],
};

export default preview;
