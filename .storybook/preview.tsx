import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';

import type { Preview } from '@storybook/react-vite';
import { Theme } from '@astryxdesign/core/theme';
import { themes, defaultThemeSlug } from '../src/astryx-themes';

const preview: Preview = {
  decorators: [
    (Story) => (
      <Theme theme={themes[defaultThemeSlug]}>
        <Story />
      </Theme>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;