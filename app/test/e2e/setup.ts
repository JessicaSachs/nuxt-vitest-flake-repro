import { setup as setupFn } from '@nuxt/test-utils/e2e'
import { devices } from '@playwright/test'

export const setup = async (options: Parameters<typeof setupFn>[0] = {}) => {
  return setupFn({
    host: 'http://[::]:3000',
    setupTimeout: 120000,
    ...options,
    browserOptions: {
      type: 'chromium',
      ...devices['Desktop Chrome'],
      ...options?.browserOptions,
    },
  })
}
