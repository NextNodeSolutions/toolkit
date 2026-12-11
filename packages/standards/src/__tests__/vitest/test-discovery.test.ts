import { mkdir, mkdtemp, realpath, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join, relative, resolve } from 'node:path'

import { afterAll, beforeAll, expect, it } from 'vitest'
import { createVitest } from 'vitest/node'

const PRESETS_DIR = resolve(import.meta.dirname, '../../vitest')

const PRESETS = ['vitest.backend.js', 'vitest.frontend.js', 'vitest.astro.js']

const PROJECT_TEST = 'src/feature.test.js'

/**
 * Test files a consumer's run must never pick up: a dependency's own tests in
 * a node_modules below the root, and an agent's worktree, a full checkout of
 * the project with its own dependencies.
 */
const FOREIGN_TESTS = [
	'packages/app/node_modules/dep/dep.test.js',
	'.claude/worktrees/agent/src/feature.test.js',
	'.claude/worktrees/agent/node_modules/dep/dep.test.js',
]

const TEST_SOURCE = "import { it } from 'vitest'\n\nit('runs', () => {})\n"

let projectRoot: string

beforeAll(async () => {
	projectRoot = await realpath(
		await mkdtemp(join(tmpdir(), 'nextnode-vitest-')),
	)
	const writes = [PROJECT_TEST, ...FOREIGN_TESTS].map(async file => {
		const path = join(projectRoot, file)
		await mkdir(dirname(path), { recursive: true })
		await writeFile(path, TEST_SOURCE, 'utf8')
	})
	await Promise.all(writes)
})

afterAll(async () => {
	await rm(projectRoot, { recursive: true, force: true })
})

const discoveredTests = async (preset: string): Promise<string[]> => {
	const vitest = await createVitest('test', {
		root: projectRoot,
		config: join(PRESETS_DIR, preset),
		watch: false,
	})
	try {
		const specifications = await vitest.globTestSpecifications()
		return specifications
			.map(specification => relative(projectRoot, specification.moduleId))
			.toSorted()
	} finally {
		await vitest.close()
	}
}

it.each(PRESETS)("%s discovers only the project's own tests", async preset => {
	expect(await discoveredTests(preset)).toEqual([PROJECT_TEST])
})
