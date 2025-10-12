import { DEFAULT_CONFIG, VALID_WILDCARD_CHARS } from './utils/constants.js';
import type { VividFrontConfig } from './types.js';
import { loadVividFrontConfigSync } from './utils/vivid-front-config-file.js';
import path from "path";
import fs from "fs";


export function loadUserConfigFile(): any {
    const DEBUG = !!(process && (process.env.SIMPLE_FAKE_API_DEBUG || process.env.SIMPLE_FAKE_API_BUNDLER_DEBUG));
    const cfg = loadConfigFromFile();
    if (cfg) {
        if (DEBUG) { try { console.log('fake-api/bundler[debug]: loadVividFrontConfigSync returned a config object'); } catch {} }
        return cfg;
    }
    if (DEBUG) { try { console.log('fake-api/bundler[debug]: loadVividFrontConfigSync returned undefined; building tried paths list'); } catch {} }
    const tried = [
        path.join(process.env.INIT_CWD && fs.existsSync(path.join(process.env.INIT_CWD, 'package.json')) ? process.env.INIT_CWD! : process.cwd(), 'vivid-front.config.js'),
        path.join(process.env.INIT_CWD && fs.existsSync(path.join(process.env.INIT_CWD, 'package.json')) ? process.env.INIT_CWD! : process.cwd(), 'vivid-front.config.cjs'),
        path.join(process.env.INIT_CWD && fs.existsSync(path.join(process.env.INIT_CWD, 'package.json')) ? process.env.INIT_CWD! : process.cwd(), 'vivid-front.config.mjs'),
        path.join(process.env.INIT_CWD && fs.existsSync(path.join(process.env.INIT_CWD, 'package.json')) ? process.env.INIT_CWD! : process.cwd(), 'vivid-front.config.ts'),
        path.join(process.env.INIT_CWD && fs.existsSync(path.join(process.env.INIT_CWD, 'package.json')) ? process.env.INIT_CWD! : process.cwd(), 'vivid-front.config.cts'),
    ];
    if (DEBUG) {
        try {
            console.log('fake-api/bundler[debug]: throwing helpful error. Enable SIMPLE_FAKE_API_BUNDLER_DEBUG for these details.');
            console.log(`fake-api/bundler[debug]: tried=\n  - ${tried.join('\n  - ')}`);
        } catch {}
    }
    const msg = [
        'fake-api/bundler: could not load fake-api config file.',
        `Checked paths: ${tried.join(', ') || '(none found)'}.`,
        'Ensure the file exists at your project root. Supported extensions: .js, .cjs, .mjs, .ts, .cts.',
        'Config files are loaded via jiti at runtime; no need to install ts-node for configs. If your project uses ESM ("type":"module"), jiti handles interop (default export recommended).',
    ].join(' ');
    throw new Error(msg);
}

/**
 * Lê e valida as configurações da Simple Fake API a partir do arquivo vivid-front.config.* de forma síncrona.
 * @returns {VividFrontConfig} O objeto de configuração validado.
 * @throws {Error} Se o caractere curinga for inválido, o processo é encerrado.
 */
export const loadConfigFromFile = (): VividFrontConfig => {
  let config: VividFrontConfig = { ...DEFAULT_CONFIG };

  const userConfig = loadVividFrontConfigSync();
  if (userConfig) {
    config = { ...config, ...userConfig } as VividFrontConfig;
  } else {
    console.info('Configuração não encontrada. Usando configurações padrão.');
  }

  const { wildcardChar } = config;

  // A validação agora usa o conjunto de caracteres seguros.
  if (wildcardChar.length !== 1 || !VALID_WILDCARD_CHARS.has(wildcardChar)) {
    console.error(
      `O "wildcardChar" deve ser um único caractere especial válido. Caracteres permitidos: ${Array.from(VALID_WILDCARD_CHARS).join(' ')}`,
    );
    process.exit(1);
  }

  return config;
};
