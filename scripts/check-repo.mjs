import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'

const ROOT = resolve(import.meta.dirname, '..')
const PACKAGES_DIR = join(ROOT, 'packages')
const IGNORED_DIRS = new Set(['node_modules', 'dist', '.git'])
const SOURCE_FILE_PATTERN = /\.(?:[cm]?js|[cm]?tsx?)$/
const IMPORT_PATTERN =
	/(?:import|export)\s+(?:[^'"]*?\s+from\s+)?['"](?<staticSpec>[^'"]+)['"]|import\(\s*['"](?<dynamicSpec>[^'"]+)['"]\s*\)/g
const MD_LINK_PATTERN = /!?\[[^\]]*\]\((?<target>[^)]+)\)/g
const EXTERNAL_LINK_PREFIXES = ['http://', 'https://', 'mailto:', '#']

const failures = []

const recordFailure = message => {
	failures.push(message)
}

const walkFiles = (dir, predicate) => {
	if (!existsSync(dir)) return []
	const results = []
	for (const entry of readdirSync(dir)) {
		if (IGNORED_DIRS.has(entry)) continue
		const fullPath = join(dir, entry)
		if (statSync(fullPath).isDirectory()) {
			results.push(...walkFiles(fullPath, predicate))
		} else if (predicate(fullPath)) {
			results.push(fullPath)
		}
	}
	return results
}

/** @param {string} entry */
const isBuiltOrGlobEntry = entry =>
	entry === 'dist' || entry.startsWith('dist/') || entry.includes('*')

const checkDeclaredFiles = (pkgDir, pkgRel, manifest) => {
	const declaredFiles = Array.isArray(manifest.files) ? manifest.files : []
	for (const entry of declaredFiles) {
		if (isBuiltOrGlobEntry(entry)) continue
		if (!existsSync(join(pkgDir, entry))) {
			recordFailure(
				`${pkgRel}/package.json: "files" entry "${entry}" does not exist on disk`,
			)
		}
	}
}

const checkSourceImports = (pkgDir, sourceFile) => {
	const content = readFileSync(sourceFile, 'utf8')
	for (const match of content.matchAll(IMPORT_PATTERN)) {
		const specifier = match.groups?.staticSpec ?? match.groups?.dynamicSpec
		if (!specifier?.startsWith('.')) continue
		const target = resolve(dirname(sourceFile), specifier)
		if (relative(pkgDir, target).startsWith('..')) {
			recordFailure(
				`${relative(ROOT, sourceFile)}: relative import "${specifier}" escapes package boundary`,
			)
		}
	}
}

const checkPackage = pkgDir => {
	const pkgRel = relative(ROOT, pkgDir)
	const manifestPath = join(pkgDir, 'package.json')
	if (!existsSync(manifestPath)) {
		recordFailure(`${pkgRel}: missing package.json`)
		return
	}

	const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))

	if ('publishConfig' in manifest) {
		recordFailure(
			`${pkgRel}/package.json: contains forbidden "publishConfig" (use package-local nextnode.toml)`,
		)
	}

	if (manifest.private === true) {
		recordFailure(
			`${pkgRel}/package.json: must not declare "private": true (toolkit holds published npm packages only)`,
		)
	}
	if (!existsSync(join(pkgDir, 'nextnode.toml'))) {
		recordFailure(
			`${pkgRel}: missing nextnode.toml (required for every toolkit package)`,
		)
	}

	checkDeclaredFiles(pkgDir, pkgRel, manifest)

	if (existsSync(join(pkgDir, 'docs', 'swarm'))) {
		recordFailure(
			`${pkgRel}/docs/swarm: ephemeral swarm artifacts must not live in normative docs`,
		)
	}

	const sourceFiles = walkFiles(join(pkgDir, 'src'), file =>
		SOURCE_FILE_PATTERN.test(file),
	)
	for (const sourceFile of sourceFiles) {
		checkSourceImports(pkgDir, sourceFile)
	}
}

const isExternalOrAnchor = rawTarget =>
	EXTERNAL_LINK_PREFIXES.some(prefix => rawTarget.startsWith(prefix))

const checkMarkdownLinks = mdFile => {
	const content = readFileSync(mdFile, 'utf8').replace(/```[\s\S]*?```/g, '')
	for (const match of content.matchAll(MD_LINK_PATTERN)) {
		const rawTarget = match.groups?.target?.trim()
		if (!rawTarget || isExternalOrAnchor(rawTarget)) continue
		const [targetPath] = rawTarget.split('#')
		if (!targetPath) continue
		const resolved = resolve(dirname(mdFile), targetPath)
		if (!existsSync(resolved)) {
			recordFailure(
				`${relative(ROOT, mdFile)}: broken relative link "${rawTarget}"`,
			)
		}
	}
}

const packageDirs = readdirSync(PACKAGES_DIR)
	.map(name => join(PACKAGES_DIR, name))
	.filter(dir => statSync(dir).isDirectory())

for (const pkgDir of packageDirs) {
	checkPackage(pkgDir)
}

const markdownFiles = [
	join(ROOT, 'AGENTS.md'),
	join(ROOT, 'README.md'),
	...walkFiles(join(ROOT, 'docs'), file => file.endsWith('.md')),
	...packageDirs.flatMap(pkgDir =>
		['AGENTS.md', 'README.md']
			.map(name => join(pkgDir, name))
			.filter(file => existsSync(file)),
	),
]

for (const mdFile of markdownFiles) {
	checkMarkdownLinks(mdFile)
}

if (failures.length > 0) {
	process.stderr.write('Repository integrity checks failed:\n\n')
	for (const message of failures) {
		process.stderr.write(`- ${message}\n`)
	}
	process.exit(1)
}

process.stdout.write(
	`Repository integrity checks passed (${packageDirs.length} packages, ${markdownFiles.length} normative docs).\n`,
)
