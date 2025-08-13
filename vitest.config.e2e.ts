import { defineVitestConfig } from '@nuxt/test-utils/config'

export default defineVitestConfig({
  test: {
    // You would think that you'd need to put app/ here, but it doesn't work.
    // It resolves to app/app/test :)
    // Cool, huh?
    globalSetup: 'test/e2e/setup.global.ts',

    include: ['app/test/e2e/**/*.test.{ts,js}'],
  },
})
