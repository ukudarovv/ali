module.exports = {
  testDir: './tests',
  timeout: 60000,
  use: {
    headless: true,
    viewport: { width: 1280, height: 720 },
  },
  webServer: [
    {
      command: 'node scripts/dev-memory.js',
      cwd: './backend',
      port: 5000,
      reuseExistingServer: true,
      timeout: 120000,
    },
    {
      command: 'npx serve . -l 3000',
      cwd: './frontend',
      port: 3000,
      reuseExistingServer: true,
      timeout: 60000,
    },
  ],
};
