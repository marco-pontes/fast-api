import express from 'express';
import type { VividFrontConfig } from "@vivid-front/commons";

export interface FakeApi {
  config: VividFrontConfig;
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