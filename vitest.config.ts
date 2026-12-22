import { fileURLToPath } from 'node:url'

import pyreon from '@pyreon/vite-plugin'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [pyreon()],
  resolve: { alias: { '~': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: { include: ['tests/**/*.test.{ts,tsx}'] },
})
