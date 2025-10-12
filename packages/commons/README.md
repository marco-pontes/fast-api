# @vivid-pixel/commons

Shared utilities and types used across the @vivid-pixel toolchain.

What it is
- A small set of helpers for loading user configuration files and shared type definitions.
- Consumed by @vivid-pixel/fake-api, @vivid-pixel/http and @vivid-pixel/bundler.

Install
- npm: npm install @vivid-pixel/commons
- yarn: yarn add @vivid-pixel/commons
- pnpm: pnpm add @vivid-pixel/commons

Usage
- Load the user config resolved from the current working directory:

```ts
import { loadUserConfigFile, loadConfigFromFile } from '@vivid-pixel/commons';

const rawConfig = loadUserConfigFile();
const config = loadConfigFromFile();
```

Node support
- Node >= 22.18.0

License
MIT