import express from 'express';

export interface FakeApiConfig {
    port: number;
    apiDir: string;
    collectionsDir: string;
    wildcardChar: string;
    routeFileExtension?: 'js' | 'ts';
    http?: {
        endpoints: Record<string, Record<string, { baseUrl: string; headers?: Record<string, string> }>>;
    };
}

export interface FakeApi {
  config: FakeApiConfig;
  app: express.Express;
  collections: object;
}

export interface DataCollections {
  [key: string]: any[];
}

export interface RouteHandlers {
  [key: string]: (req: any, res: any) => void;
}

export interface RouteDefinition {
  route: string;
  method: string;
  handler: (req: any, res: any) => void;
}