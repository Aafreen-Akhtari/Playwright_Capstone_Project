

import { defineConfig, devices } from '@playwright/test';
import { ENV } from './config/env';

export default defineConfig({

  testDir: './tests',

  
  outputDir: './reports/test-results',

  // Max time ONE test may run (60 seconds)
  timeout: 30_000,

  // Max time an "expect(...)" waits before failing (10 seconds)
  expect: { timeout: 30_000 },

  fullyParallel: true,

  
  retries: process.env.CI ? 1 : 0,

  
  reporter: [
    ['list'],                                                          
    ['html', { outputFolder: 'reports/html-report', open: 'never' }],  
    ['json', { outputFile: 'reports/results.json' }],                
  ],

  use: {
    baseURL: ENV.baseUrl,          
    testIdAttribute: 'data-qa',    
    trace: 'retain-on-failure',    
    screenshot: 'only-on-failure', 
    video: 'retain-on-failure',    
    actionTimeout: 30_000,         
    navigationTimeout: 60_000,     
  },


  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
