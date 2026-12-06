# @nextnode-solutions/email-manager

Template-first email sending library for NextNode projects built around React Email templates, lazy provider loading, and explicit result-based error handling.

## Installation

```sh
pnpm add @nextnode-solutions/email-manager react @react-email/render resend
```

`@nextnode-solutions/logger` and `resend` are peer dependencies (with `resend` optional when using another provider). See `package.json` for exact peer dependency ranges.

## Usage

```ts
import { createEmailManager } from '@nextnode-solutions/email-manager'

const emailManager = await createEmailManager({
	provider: 'resend',
	providerConfig: { apiKey: process.env.RESEND_API_KEY },
	defaultFrom: 'noreply@example.com',
})

const result = await emailManager.send({
	to: 'user@example.com',
	subject: 'Welcome',
	template: WelcomeEmail,
	props: { name: 'Alex' },
})

if (!result.success) {
	// result.error: { code, message, provider?, originalError? }
	console.error(result.error.code, result.error.message)
}
```

## Contracts

- **Result-based sends and rendering:** `send()` and `renderTemplate()` return `Result<T, EmailError>` (`{ success: true, data }` or `{ success: false, error }`) instead of throwing on delivery or template failures.
- **Fail-fast setup:** `createEmailManager()` and `createProvider()` throw on invalid configuration or missing provider SDKs before any send starts.
- **Lazy provider imports:** optional provider SDKs are loaded only when that provider is instantiated.
- **Opt-in logging:** silent by default unless a `Logger` instance from `@nextnode-solutions/logger` is passed via `config.logger`.
