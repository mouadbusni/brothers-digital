import {defineConfig} from '@playwright/test';

export default defineConfig({
  testDir:'.',
  testMatch:'bda-am-elite.spec.mjs',
  timeout:60000,
  retries:0,
  use:{
    baseURL:'https://brothers-digital.pages.dev',
    browserName:'chromium',
    channel:'chrome',
    screenshot:'only-on-failure',
    trace:'retain-on-failure'
  }
});
