import { loadConfigFromFile, loadUserConfigFile } from "./config.js";
import { tryRegisterTsNode, isNodeRuntime } from "./utils/compatibility.js";
import type { VividFrontConfig } from "./types";
// Public types for consumers' config authoring in examples
export { type VividFrontConfig, loadConfigFromFile, loadUserConfigFile, tryRegisterTsNode, isNodeRuntime };

