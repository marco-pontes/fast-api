// Example usage of the HTTP client from @vivid-front/fake-api
// It reads configuration from your package.json under "fake-api-config.http".
// See examples/package.json for the configured endpoints.

import { create, Client } from '@vivid-front/fake-api/http';

export const httpClient: () => Client = () => {
  // Uses the endpoint named "api-server" from the package.json config
  return create('api-server');
};
