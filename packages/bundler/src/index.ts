// Utilities to help consumers inject HTTP client configuration at build time via bundlers
// The library's http-client will read from a global __SIMPLE_FAKE_API_HTTP__ if defined.
// Use the helper below in Vite or Webpack to create that definition from a config object you construct in your bundler config.

import fs from 'fs';
import path from 'path';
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

// Plugin-style helper to generate define map for bundlers from the user's config file and environment name.
// Vite example:
//   import { defineConfig } from 'vite';
//   import { setupHttpClientEndpoints } from '@vivid-front/fake-api/bundler';
//   export default defineConfig(() => ({
//     define: { ...setupHttpClientEndpoints(process.env.NODE_ENV || 'development') },
//   }));
//
// Webpack example:
//   new webpack.DefinePlugin(setupHttpClientEndpoints(process.env.NODE_ENV || 'production'))
export function setupHttpClientEndpoints(environment: string): Record<string, any> {
  const cfg = loadUserConfigFile() as FullConfigFileShape;
  const http = buildHttpForEnv(cfg, environment);
  // Helpful log to show which config file and env were used
  try {
    const initCwd = process.env.INIT_CWD;
    const baseDir = initCwd && fs.existsSync(path.join(initCwd, 'package.json')) ? initCwd : process.cwd();
    const possible = ['vivid-front.config.js','vivid-front.config.cjs','vivid-front.config.mjs','vivid-front.config.ts','vivid-front.config.cts']
      .map(f => path.join(baseDir, f));
    const picked = possible.find(p => fs.existsSync(p));
    if (picked) {
      console.log(`fake-api/bundler: using ${environment} environment with config file: ${picked}`);
    } else {
      console.log(`fake-api/bundler: using ${environment} environment (no config file found)`);
    }
  } catch {}
  return {
    __SIMPLE_FAKE_API_HTTP__: JSON.stringify(http),
  };
}
