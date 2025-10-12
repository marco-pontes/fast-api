import { defineConfig } from 'vite';
import { setupHttpClientEndpoints } from '@vivid-pixel/fake-api/bundler';

// Example Vite config for a consumer app using fake-api HTTP client
// It injects __SIMPLE_FAKE_API_HTTP__ from a config object you build here (optionally using env vars).
// Example env used here:
// - SIMPLE_FAKE_API_API_SERVER_BASE_URL=https://api.example.com

let environment = process.env.NODE_ENV || 'development';

// Use the setupHttpClientEndpoints directly and synchronously so env vars are set before Vite proceeds
const apiConfig = setupHttpClientEndpoints(environment);

export default defineConfig({
  define: {
    ...apiConfig,
  },
});
