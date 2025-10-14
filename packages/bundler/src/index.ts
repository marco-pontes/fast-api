import { loadUserConfigFile } from '@vivid-front/commons';

import type { InjectedHttpConfig, FullConfigFileShape } from './types.js';


function buildHttpForEnv(cfg: FullConfigFileShape, envName: string): InjectedHttpConfig {
  const endpoints: Record<string, { baseUrl: string; headers?: Record<string, string> }> = {};
  const http = cfg.http?.endpoints || {};
  const isDev = envName === 'development' || envName === 'dev';
  for (const [name, envs] of Object.entries(http)) {
    if (isDev) {
      endpoints[name] = { baseUrl: `http://localhost:${cfg.port}` };
    } else {
      const envCfg = (envs as any)[envName] || (envs as any).prod || (envs as any).staging;
      if (!envCfg?.baseUrl) {
        throw new Error(`fake-api/bundler: missing baseUrl for endpoint "${name}" in env "${envName}"`);
      }
      endpoints[name] = { baseUrl: envCfg.baseUrl, headers: envCfg.headers };
    }
  }
  return { endpoints };
}

export const setupHttpClientEndpoints = (environment: string) => {
  const cfg = loadUserConfigFile() as FullConfigFileShape;
  const http = buildHttpForEnv(cfg, environment);
  return {
    name: 'vite-plugin-vivid-front-setup-http-endpoints',

    transform(code: string, id: string) {
      if (id.endsWith('src/main.tsx')) {
        const dataAsString = JSON.stringify(http);

        const codeToInject = `window.__FAKE_API_HTTP__ = ${dataAsString};\n`;


        return {
          code: codeToInject + code,
          map: null,
        };
      }

      return null;
    },
  };
};

