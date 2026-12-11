import { configDefaults, defineConfig } from 'vitest/config'

export default defineConfig({
	test: {
		// Environment Configuration
		globals: true,
		environment: 'node',
		env: {
			NODE_ENV: 'test',
		},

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
			reporter: ['text', 'json', 'html'],
			exclude: [
				'node_modules/**',
				'dist/**',
				'**/*.d.ts',
				'**/*.test.ts',
				'**/*.spec.ts',
				'**/*.config.ts',
				'**/types.ts',
			],
		},
	},
})
