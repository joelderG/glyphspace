import { driver } from 'driver.js';

export const driverDetailedTutorial = driver({
  showProgress: true,
  onDestroyStarted: () => {
    driverDetailedTutorial.destroy();
  },
  steps: [
    {
      element: '[data-tour="glyph-canvas"]',
      popover: {
        title: 'Where the magic happens',
        description: 'Zoomable 2D-Glyph-Visualization.',
        side: 'top',
      },
    },
    {
      element: '[data-tour="settings-component-overview"]',
      popover: {
        title: 'Settings Component',
        description: 'Where the magic happens 2.0',
        side: 'left',
      },
    },
    {
      element: '[data-tour="settings-component-header"]',
      popover: {
        title: 'Settings Component',
        description: 'Where the magic happens 2.0',
        side: 'left',
      },
    },
    {
      element: '[data-tour="settings-component-tablist"]',
      popover: {
        title: 'Settings Component',
        description: 'Where the magic happens 2.0',
        side: 'left',
      },
    },
    {
      element: '[data-tour="settings-component-tabpanel"]',
      popover: {
        title: 'Settings Component',
        description: 'Where the ma‚gic happens 2.0',
        side: 'left',
      },
    },
  ],
});
