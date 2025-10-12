// Example usage of the HTTP client from @vivid-pixel/fake-api
// It reads configuration from your package.json under "fake-api-config.http".
// See examples/package.json for the configured endpoints.
import { create } from '@vivid-pixel/fake-api/http';
export const httpClient = () => {
    // Uses the endpoint named "api-server" from the package.json config
    return create('api-server');
};
//# sourceMappingURL=http-client.js.map