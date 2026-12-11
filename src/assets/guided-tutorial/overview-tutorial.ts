import { driver } from 'driver.js';

export const driverOverviewTutorial = driver({
  showProgress: true,
  onDestroyStarted: () => {
    driverOverviewTutorial.destroy();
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
  ],
});
