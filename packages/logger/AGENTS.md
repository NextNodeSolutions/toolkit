# Logger

This scope owns the zero-dependency structured logger shared across Node.js and browser runtimes.

- **Keep zero runtime dependencies and `"sideEffects": false`.** Consumers rely on minimal bundle size and tree-shaking.
- **Preserve Node.js and browser compatibility.** Guard runtime-specific APIs behind runtime detection; never assume Node globals in shared paths.
- **Keep `includeLocation` disabled outside `development` by default.** Stack-trace parsing is expensive on hot production paths unless explicitly enabled.
- **Isolate transport failures and keep `requestId` per instance.** A failing transport must never throw into application code or stop sibling transports from receiving a log entry.
