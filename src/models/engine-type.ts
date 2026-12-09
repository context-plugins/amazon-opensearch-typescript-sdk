import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of search engine that the domain is running.OpenSearch for an OpenSearch engine, or
 * Elasticsearch for a legacy Elasticsearch OSS engine.
 */
export const EngineType = {
  OpenSearch: "OpenSearch",
  Elasticsearch: "Elasticsearch",
} as const;
export type EngineType = (typeof EngineType)[keyof typeof EngineType] | (string & {});

export const engineTypeSchema: EnumSchema<EngineType> = s.enumOf<EngineType>(EngineType);
