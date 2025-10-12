# @vivid-pixel/fake-api

Create a simple fake API from your filesystem structure. Includes a CLI and runtime to spin up an Express server and map routes from files.

What it is
- A development-time server to mock backend endpoints.
- Reads configuration from fake-api.config.* in your project root.
- Supports collections loading and dynamic route mapping.

Install
- npm: npm install -D @vivid-pixel/fake-api
- yarn: yarn add -D @vivid-pixel/fake-api
- pnpm: pnpm add -D @vivid-pixel/fake-api

CLI
- After installing, use the CLI:

```sh
npx fake-api
```

Basic usage (programmatic)
```ts
import { initialize, start } from '@vivid-pixel/fake-api';

await initialize();
start();
```

Configuration
- fake-api.config.(js|cjs|mjs|ts|cts) exported object includes:
  - port: number
  - apiDir: string
  - collectionsDir: string
  - wildcardChar: string
  - routeFileExtension?: 'js' | 'ts'
  - http?: { endpoints: Record<string, Record<string, { baseUrl: string; headers?: Record<string,string> }>> }

Node support
- Node >= 22.18.0

License
MIT