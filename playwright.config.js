// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';
import { on } from 'events';
import { config } from 'process';
 
/**
 * @see https://playwright.dev/docs/test-configuration
 */
 
 
export default defineConfig({
  testDir: './tests/DemoScript',
  timeout: 40*1000,
  expect :{
    timeout: 5000,
  },
 
  reporter:'html',
 
  use: {
 
    browserName:'chromium',
    headless: false,
    screenshot: 'off',
    trace: 'retain-on-failure'
 
  },
 
});
//module.exports=config

