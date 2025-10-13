import {loadConfigFromFile, loadUserConfigFile} from "@/config";
import {tryRegisterTsNode, isNodeRuntime} from "@/utils/compatibility";
import type {VividFrontConfig} from "./types";
// Public types for consumers' config authoring in examples
export { type VividFrontConfig, loadConfigFromFile, loadUserConfigFile,tryRegisterTsNode, isNodeRuntime };

