# @nextnode-solutions/logger

Lightweight, zero-dependency TypeScript logger for Node.js and browser runtimes with scope-based child loggers, environment-aware formatting, and pluggable transports.

## Installation

```sh
pnpm add @nextnode-solutions/logger
```

## Exports

| Subpath             | Purpose                                                                                       |
| ------------------- | --------------------------------------------------------------------------------------------- |
| `.`                 | Core `createLogger`, `NextNodeLogger`, formatters, `ConsoleTransport`, type guards, and types |
| `./testing`         | `createSpyLogger`, `createNoopLogger`, and `createMockLogger` test helpers                    |
| `./transports/http` | `HttpTransport` and `createHttpTransport` batched HTTP transport                              |

## Usage

```ts
import { createLogger } from '@nextnode-solutions/logger'

const logger = createLogger({ prefix: '[API]' })
const authLogger = logger.child({ scope: 'Auth' })

authLogger.info('Session validated', { details: { userId: 'u_123' } })

await logger.dispose()
```

### HTTP transport

```ts
import { ConsoleTransport, createLogger } from '@nextnode-solutions/logger'
import { createHttpTransport } from '@nextnode-solutions/logger/transports/http'

const logger = createLogger({
	transports: [
		new ConsoleTransport(),
		createHttpTransport({ endpoint: 'https://logs.example.com/ingest' }),
	],
})
```

### Testing

```ts
import { createSpyLogger } from '@nextnode-solutions/logger/testing'

const spy = createSpyLogger()
spy.info('User created')
spy.wasCalledWith('User created') // true
```

## Runtime guarantees

- **Zero runtime dependencies** and tree-shakeable (`"sideEffects": false`).
- **Transport isolation:** a failing transport logs to `console.error` and never throws into application code or blocks other transports.
- **Location parsing:** enabled by default only in `development` to avoid stack-trace overhead in production.
- **Request tracing:** each logger instance generates a stable `requestId` inherited by `child()` loggers and overridable per config or log call.
