// Bundler-related types
export interface InjectedHttpConfig {
  endpoints: Record<string, { baseUrl: string; headers?: Record<string, string> }>;
}

export interface FullConfigFileShape {
  port: number;
  apiDir: string;
  collectionsDir: string;
  wildcardChar: string;
  http?: {
    endpoints: Record<string, Record<string, { baseUrl: string; headers?: Record<string, string> }>>;
  };
}
