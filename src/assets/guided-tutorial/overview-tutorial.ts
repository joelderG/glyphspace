import { driver } from 'driver.js';

export const driverObj = driver({
  showProgress: true,
  onDestroyStarted: () => {
    driverObj.destroy();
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
  ],
});
