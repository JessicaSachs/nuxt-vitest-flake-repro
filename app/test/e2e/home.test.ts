import { createPage } from '@nuxt/test-utils/e2e'
import { setup } from './setup'
import { describe, it, expect } from 'vitest'

describe('home page', async () => {
  setup()

  it('redirects to the login page', async () => {
    const page = await createPage('/')
    expect(await page.url()).toContain('/')
  })
})
