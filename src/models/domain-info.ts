import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { engineTypeSchema, type EngineType } from "./engine-type.js";

export type DomainInfo = {
  /** Name of the domain. */
  domainName?: string;
  /**
   * The type of search engine that the domain is running.OpenSearch for an OpenSearch engine, or
   * Elasticsearch for a legacy Elasticsearch OSS engine.
   */
  engineType?: EngineType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainInfoSchema: Schema<DomainInfo> = s.object<DomainInfo>(
  {
    domainName: s.optional(s.string()),
    engineType: s.optional(s.lazy(() => engineTypeSchema)),
    _keysMap: {
      domainName: "DomainName",
      engineType: "EngineType",
    },
  },
  { additionalProperties: s.json() },
);
