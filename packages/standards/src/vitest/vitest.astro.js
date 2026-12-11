/// <reference types="@nextnode-solutions/standards/vitest/vite-plugin" />
import { getViteConfig } from 'astro/config'

import { configDefaults } from 'vitest/config'

export default getViteConfig({
	test: {
		// Environment Configuration
		environment: 'node',
		globals: true,

		// Test Discovery: Vitest's own exclusions are kept, since they skip every
		// node_modules and not only the root's; build output and agents'
		// worktrees, full checkouts of the project with their own dependencies,
		// are skipped at any depth
		exclude: [
			...configDefaults.exclude,
			'**/dist/**',
			'**/.infra/**',
			'**/.claude/**',
		],

		// Mock Cleanup Configuration
		restoreMocks: true,
		clearMocks: true,
		unstubGlobals: true,
		mockReset: false,

		// Coverage Configuration
		coverage: {
			provider: 'v8',
			reporter: ['json', 'html', 'text'],
			enabled: true,
			exclude: [
				'**/*.test.ts',
				'**/*.test.tsx',
				'**/*.spec.ts',
				'**/*.spec.tsx',
				'**/node_modules/**',
				'**/dist/**',
				'**/.astro/**',
				'**/coverage/**',
				'**/tests/**',
				'**/config/**',
				'**/types/**',
			],
		},
	},
})
