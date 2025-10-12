export interface VividFrontConfig {
    port: number;
    apiDir: string;
    collectionsDir: string;
    wildcardChar: string;
    routeFileExtension?: 'js' | 'ts';
    http?: {
        endpoints: Record<string, Record<string, { baseUrl: string; headers?: Record<string, string> }>>;
    };
}