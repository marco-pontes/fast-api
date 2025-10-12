# @vivid-pixel/bundler

Helpers to inject HTTP client endpoint configuration into builds (Vite/Webpack) so your app can call the Fake API with correct base URLs per environment.

What it is
- Reads your fake-api.config.* file and emits a define map for bundlers.
- Produces a global constant __SIMPLE_FAKE_API_HTTP__ that @vivid-pixel/http clients can read at runtime.

Install
- npm: npm install @vivid-pixel/bundler
- yarn: yarn add @vivid-pixel/bundler
- pnpm: pnpm add @vivid-pixel/bundler

Vite usage
- vite.config.ts:

```ts
import { defineConfig } from 'vite';
import { setupHttpClientEndpoints } from '@vivid-pixel/bundler';

export default defineConfig(({ mode }) => ({
  define: {
    ...setupHttpClientEndpoints(mode),
  },
}));
```

Webpack usage
```js
const { setupHttpClientEndpoints } = require('@vivid-pixel/bundler');

module.exports = (env) => ({
  plugins: [
    new webpack.DefinePlugin(setupHttpClientEndpoints(env.NODE_ENV || 'production')),
  ],
});
```

Configuration
- Requires a fake-api.config.(js|cjs|mjs|ts|cts) in your project root with an http.endpoints map.
- In development, baseUrl defaults to http://localhost:<port>.

Node support
- Node >= 22.18.0

License
MIT